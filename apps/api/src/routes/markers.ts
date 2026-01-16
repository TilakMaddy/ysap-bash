import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { db, schema } from "../db";
import { eq, asc } from "drizzle-orm";

const app = new Hono();

const createMarkerSchema = z.object({
  timestamp: z.string().min(1),
  seconds: z.number().min(0),
  label: z.string().min(1),
  color: z.string().optional(),
});

// Get all markers
app.get("/", (c) => {
  const markers = db
    .select()
    .from(schema.markers)
    .orderBy(asc(schema.markers.seconds))
    .all();

  return c.json(markers);
});

// Create marker
app.post("/", zValidator("json", createMarkerSchema), (c) => {
  const data = c.req.valid("json");

  const result = db.insert(schema.markers).values(data).returning().all();

  return c.json(result[0], 201);
});

// Update marker
app.put("/:id", zValidator("json", createMarkerSchema.partial()), (c) => {
  const id = parseInt(c.req.param("id"));
  const data = c.req.valid("json");

  const result = db
    .update(schema.markers)
    .set(data)
    .where(eq(schema.markers.id, id))
    .returning()
    .all();

  if (result.length === 0) {
    return c.json({ error: "Marker not found" }, 404);
  }

  return c.json(result[0]);
});

// Delete marker
app.delete("/:id", (c) => {
  const id = parseInt(c.req.param("id"));

  db.delete(schema.markers).where(eq(schema.markers.id, id)).run();

  return c.json({ success: true });
});

export default app;
