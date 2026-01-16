import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { db, schema } from "../db";
import { eq, sql } from "drizzle-orm";

const app = new Hono();

const updateProgressSchema = z.object({
  videoUrl: z.string().optional(),
  lastPosition: z.number().optional(),
  totalDuration: z.number().optional(),
});

// Get progress and stats
app.get("/", (c) => {
  const progress = db.select().from(schema.progress).where(eq(schema.progress.id, 1)).get();
  const noteCount = db.select({ count: sql<number>`count(*)` }).from(schema.notes).get();
  const commandCount = db.select({ count: sql<number>`count(*)` }).from(schema.commands).get();
  const markerCount = db.select({ count: sql<number>`count(*)` }).from(schema.markers).get();
  const achievements = db.select().from(schema.achievements).all();

  return c.json({
    progress,
    stats: {
      notes: noteCount?.count || 0,
      commands: commandCount?.count || 0,
      markers: markerCount?.count || 0,
    },
    achievements,
  });
});

// Update progress
app.put("/", zValidator("json", updateProgressSchema), (c) => {
  const data = c.req.valid("json");

  // Calculate percent complete
  let percentComplete = 0;
  if (data.lastPosition && data.totalDuration && data.totalDuration > 0) {
    percentComplete = (data.lastPosition / data.totalDuration) * 100;
  }

  // Check and update streak
  const today = new Date().toISOString().split("T")[0];
  const currentProgress = db.select().from(schema.progress).where(eq(schema.progress.id, 1)).get();

  let streak = currentProgress?.streak || 0;
  if (currentProgress?.lastStudyDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    if (currentProgress?.lastStudyDate === yesterday) {
      streak += 1;
    } else {
      streak = 1;
    }
  }

  const result = db
    .update(schema.progress)
    .set({
      ...data,
      percentComplete,
      streak,
      lastStudyDate: today,
      updatedAt: new Date(),
    })
    .where(eq(schema.progress.id, 1))
    .returning()
    .all();

  // Check for halfway achievement
  if (percentComplete >= 50) {
    db.update(schema.achievements)
      .set({ unlockedAt: new Date() })
      .where(eq(schema.achievements.key, "halfway"))
      .run();
  }

  // Check for master achievement
  if (percentComplete >= 100) {
    db.update(schema.achievements)
      .set({ unlockedAt: new Date() })
      .where(eq(schema.achievements.key, "master"))
      .run();
  }

  return c.json(result[0]);
});

export default app;
