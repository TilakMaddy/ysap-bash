// Shared types between frontend and backend

export interface Note {
  id: number;
  title: string;
  content: string;
  timestamp: string | null;
  tags: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface Command {
  id: number;
  command: string;
  description: string;
  category: CommandCategory;
  example: string | null;
  createdAt: number;
}

export type CommandCategory =
  | "files"
  | "text"
  | "system"
  | "network"
  | "scripting"
  | "other";

export interface Marker {
  id: number;
  timestamp: string;
  seconds: number;
  label: string;
  color: string;
  createdAt: number;
}

export interface Progress {
  id: number;
  videoUrl: string | null;
  lastPosition: number;
  totalDuration: number;
  percentComplete: number;
  streak: number;
  lastStudyDate: string | null;
  updatedAt: number;
}

export interface Achievement {
  id: number;
  key: AchievementKey;
  unlockedAt: number | null;
}

export type AchievementKey =
  | "first_note"
  | "ten_commands"
  | "halfway"
  | "master";
