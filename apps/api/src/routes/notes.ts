import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { db, schema } from "../db";
import { eq, desc } from "drizzle-orm";

const app = new Hono();

const createNoteSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  format: z.enum(["text", "markdown"]).default("text"),
  timestamp: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const updateNoteSchema = createNoteSchema.partial();

// Get all notes
app.get("/", (c) => {
  const search = c.req.query("search");
  const tag = c.req.query("tag");

  const allNotes = db.select().from(schema.notes).orderBy(desc(schema.notes.createdAt)).all();

  let filtered = allNotes;

  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(
      (n) =>
        n.title.toLowerCase().includes(searchLower) ||
        n.content.toLowerCase().includes(searchLower)
    );
  }

  if (tag && tag !== "all") {
    filtered = filtered.filter((n) => {
      const tags = n.tags ? JSON.parse(n.tags) : [];
      return tags.includes(tag);
    });
  }

  return c.json(filtered);
});

// Get single note
app.get("/:id", (c) => {
  const id = parseInt(c.req.param("id"));
  const note = db.select().from(schema.notes).where(eq(schema.notes.id, id)).get();

  if (!note) {
    return c.json({ error: "Note not found" }, 404);
  }

  return c.json(note);
});

// Create note
app.post("/", zValidator("json", createNoteSchema), (c) => {
  const data = c.req.valid("json");

  const result = db
    .insert(schema.notes)
    .values({
      title: data.title,
      content: data.content,
      format: data.format || "text",
      timestamp: data.timestamp,
      tags: data.tags ? JSON.stringify(data.tags) : null,
    })
    .returning()
    .all();

  // Check for first note achievement
  const noteCount = db.select().from(schema.notes).all();
  if (noteCount.length === 1) {
    db.update(schema.achievements)
      .set({ unlockedAt: new Date() })
      .where(eq(schema.achievements.key, "first_note"))
      .run();
  }

  return c.json(result[0], 201);
});

// Update note
app.put("/:id", zValidator("json", updateNoteSchema), (c) => {
  const id = parseInt(c.req.param("id"));
  const data = c.req.valid("json");

  const result = db
    .update(schema.notes)
    .set({
      title: data.title,
      content: data.content,
      format: data.format,
      timestamp: data.timestamp,
      tags: data.tags ? JSON.stringify(data.tags) : undefined,
      updatedAt: new Date(),
    })
    .where(eq(schema.notes.id, id))
    .returning()
    .all();

  if (result.length === 0) {
    return c.json({ error: "Note not found" }, 404);
  }

  return c.json(result[0]);
});

// Delete note
app.delete("/:id", (c) => {
  const id = parseInt(c.req.param("id"));

  db.delete(schema.notes).where(eq(schema.notes.id, id)).run();

  return c.json({ success: true });
});

export default app;
