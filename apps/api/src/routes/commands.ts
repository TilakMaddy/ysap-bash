import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { db, schema } from "../db";
import { eq, desc } from "drizzle-orm";

const app = new Hono();

const createCommandSchema = z.object({
  command: z.string().min(1),
  description: z.string().min(1),
  format: z.enum(["text", "markdown"]).default("text"),
  category: z.enum(["files", "text", "system", "network", "scripting", "other"]),
  example: z.string().optional(),
});

// Get all commands
app.get("/", (c) => {
  const category = c.req.query("category");

  let allCommands = db
    .select()
    .from(schema.commands)
    .orderBy(desc(schema.commands.createdAt))
    .all();

  if (category && category !== "all") {
    allCommands = allCommands.filter((cmd) => cmd.category === category);
  }

  return c.json(allCommands);
});

// Get single command
app.get("/:id", (c) => {
  const id = parseInt(c.req.param("id"));
  const command = db
    .select()
    .from(schema.commands)
    .where(eq(schema.commands.id, id))
    .get();

  if (!command) {
    return c.json({ error: "Command not found" }, 404);
  }

  return c.json(command);
});

// Create command
app.post("/", zValidator("json", createCommandSchema), (c) => {
  const data = c.req.valid("json");

  const result = db.insert(schema.commands).values({
    command: data.command,
    description: data.description,
    format: data.format || "text",
    category: data.category,
    example: data.example,
  }).returning().all();

  // Check for ten commands achievement
  const commandCount = db.select().from(schema.commands).all();
  if (commandCount.length === 10) {
    db.update(schema.achievements)
      .set({ unlockedAt: new Date() })
      .where(eq(schema.achievements.key, "ten_commands"))
      .run();
  }

  return c.json(result[0], 201);
});

// Update command
app.put("/:id", zValidator("json", createCommandSchema.partial()), (c) => {
  const id = parseInt(c.req.param("id"));
  const data = c.req.valid("json");

  const result = db
    .update(schema.commands)
    .set({
      command: data.command,
      description: data.description,
      format: data.format,
      category: data.category,
      example: data.example,
    })
    .where(eq(schema.commands.id, id))
    .returning()
    .all();

  if (result.length === 0) {
    return c.json({ error: "Command not found" }, 404);
  }

  return c.json(result[0]);
});

// Delete command
app.delete("/:id", (c) => {
  const id = parseInt(c.req.param("id"));

  db.delete(schema.commands).where(eq(schema.commands.id, id)).run();

  return c.json({ success: true });
});

export default app;
