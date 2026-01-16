const API_BASE = "/api";

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Notes API
export const notesApi = {
  getAll: (search?: string, tag?: string) => {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (tag) params.append("tag", tag);
    return fetchApi<Note[]>(`/notes?${params}`);
  },
  getById: (id: number) => fetchApi<Note>(`/notes/${id}`),
  create: (data: CreateNoteInput) =>
    fetchApi<Note>("/notes", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: number, data: Partial<CreateNoteInput>) =>
    fetchApi<Note>(`/notes/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    fetchApi<{ success: boolean }>(`/notes/${id}`, { method: "DELETE" }),
};

// Commands API
export const commandsApi = {
  getAll: (category?: string) => {
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    return fetchApi<Command[]>(`/commands?${params}`);
  },
  create: (data: CreateCommandInput) =>
    fetchApi<Command>("/commands", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: number, data: Partial<CreateCommandInput>) =>
    fetchApi<Command>(`/commands/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    fetchApi<{ success: boolean }>(`/commands/${id}`, { method: "DELETE" }),
};

// Markers API
export const markersApi = {
  getAll: () => fetchApi<Marker[]>("/markers"),
  create: (data: CreateMarkerInput) =>
    fetchApi<Marker>("/markers", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    fetchApi<{ success: boolean }>(`/markers/${id}`, { method: "DELETE" }),
};

// Progress API
export const progressApi = {
  get: () => fetchApi<ProgressData>("/progress"),
  update: (data: UpdateProgressInput) =>
    fetchApi<Progress>("/progress", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// Types
export interface Note {
  id: number;
  title: string;
  content: string;
  format: "text" | "markdown";
  timestamp: string | null;
  tags: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface CreateNoteInput {
  title: string;
  content: string;
  format?: "text" | "markdown";
  timestamp?: string;
  tags?: string[];
}

export interface Command {
  id: number;
  command: string;
  description: string;
  format: "text" | "markdown";
  category: string;
  example: string | null;
  createdAt: number;
}

export interface CreateCommandInput {
  command: string;
  description: string;
  format?: "text" | "markdown";
  category: "files" | "text" | "system" | "network" | "scripting" | "other";
  example?: string;
}

export interface Marker {
  id: number;
  timestamp: string;
  seconds: number;
  label: string;
  color: string;
  createdAt: number;
}

export interface CreateMarkerInput {
  timestamp: string;
  seconds: number;
  label: string;
  color?: string;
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
  key: string;
  unlockedAt: number | null;
}

export interface ProgressData {
  progress: Progress;
  stats: {
    notes: number;
    commands: number;
    markers: number;
  };
  achievements: Achievement[];
}

export interface UpdateProgressInput {
  videoUrl?: string;
  lastPosition?: number;
  totalDuration?: number;
}
