import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
import { existsSync, mkdirSync } from "fs";
import { dirname } from "path";

const dbPath = "./data/ysap.db";

// Ensure data directory exists
const dir = dirname(dbPath);
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}

const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });

// Initialize tables
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    timestamp TEXT,
    tags TEXT,
    created_at INTEGER DEFAULT (unixepoch()),
    updated_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS commands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    command TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    example TEXT,
    created_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS markers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TEXT NOT NULL,
    seconds INTEGER NOT NULL,
    label TEXT NOT NULL,
    color TEXT DEFAULT '#22d3ee',
    created_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    video_url TEXT,
    last_position INTEGER DEFAULT 0,
    total_duration INTEGER DEFAULT 0,
    percent_complete REAL DEFAULT 0,
    streak INTEGER DEFAULT 0,
    last_study_date TEXT,
    updated_at INTEGER DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT NOT NULL UNIQUE,
    unlocked_at INTEGER
  );

  -- Initialize progress if not exists
  INSERT OR IGNORE INTO progress (id) VALUES (1);

  -- Initialize achievements
  INSERT OR IGNORE INTO achievements (key) VALUES ('first_note');
  INSERT OR IGNORE INTO achievements (key) VALUES ('ten_commands');
  INSERT OR IGNORE INTO achievements (key) VALUES ('halfway');
  INSERT OR IGNORE INTO achievements (key) VALUES ('master');
`);

export { schema };
