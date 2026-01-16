import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

import notesRoutes from "./routes/notes";
import commandsRoutes from "./routes/commands";
import markersRoutes from "./routes/markers";
import progressRoutes from "./routes/progress";

const app = new Hono();

// Middleware
app.use("*", logger());
app.use(
  "*",
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
  })
);

// Health check
app.get("/", (c) => {
  return c.json({
    name: "YSAP Bash API",
    version: "1.0.0",
    status: "running",
  });
});

// Routes
app.route("/api/notes", notesRoutes);
app.route("/api/commands", commandsRoutes);
app.route("/api/markers", markersRoutes);
app.route("/api/progress", progressRoutes);

const port = 3001;
console.log(`
╔═══════════════════════════════════════════╗
║     YSAP BASH API SERVER                  ║
║     Running on http://localhost:${port}      ║
╚═══════════════════════════════════════════╝
`);

serve({
  fetch: app.fetch,
  port,
});
