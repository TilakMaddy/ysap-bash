import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const notes = sqliteTable("notes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  content: text("content").notNull(),
  format: text("format").default("text").notNull(), // "text" or "markdown"
  timestamp: text("timestamp"), // Video timestamp like "01:23:45"
  tags: text("tags"), // JSON array stored as string
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

export const commands = sqliteTable("commands", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  command: text("command").notNull(),
  description: text("description").notNull(),
  format: text("format").default("text").notNull(), // "text" or "markdown"
  category: text("category").notNull(), // files, text, system, network, scripting, other
  example: text("example"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

export const markers = sqliteTable("markers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  timestamp: text("timestamp").notNull(), // Video timestamp
  seconds: integer("seconds").notNull(), // Total seconds for sorting
  label: text("label").notNull(),
  color: text("color").default("#22d3ee"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

export const progress = sqliteTable("progress", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  videoUrl: text("video_url"),
  lastPosition: integer("last_position").default(0), // Seconds
  totalDuration: integer("total_duration").default(0),
  percentComplete: real("percent_complete").default(0),
  streak: integer("streak").default(0),
  lastStudyDate: text("last_study_date"),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .$defaultFn(() => new Date()),
});

export const achievements = sqliteTable("achievements", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(), // first_note, ten_commands, halfway, master
  unlockedAt: integer("unlocked_at", { mode: "timestamp" }),
});

export type Note = typeof notes.$inferSelect;
export type NewNote = typeof notes.$inferInsert;
export type Command = typeof commands.$inferSelect;
export type NewCommand = typeof commands.$inferInsert;
export type Marker = typeof markers.$inferSelect;
export type NewMarker = typeof markers.$inferInsert;
export type Progress = typeof progress.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;
