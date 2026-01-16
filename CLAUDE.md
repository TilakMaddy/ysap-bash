# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

YSAP (Your Shell Adventure Path) is a cyberpunk-themed learning app for bash scripting from video courses. It's a pnpm monorepo with a React frontend and Hono backend.

## Commands

```bash
# Development (from root)
pnpm install              # Install all dependencies
pnpm dev                  # Run both API (port 3001) + Web (port 5173)
pnpm dev:api              # Backend only
pnpm dev:web              # Frontend only

# Database
pnpm db:push              # Run Drizzle schema migrations
pnpm db:studio            # Open Drizzle Studio UI

# Build
pnpm build                # Build both apps

# Type checking
cd apps/web && npx tsc --noEmit    # Check web types
cd apps/api && npx tsc --noEmit    # Check api types
```

## Architecture

### Monorepo Structure
- `apps/api/` - Hono server + SQLite (Drizzle ORM) on port 3001
- `apps/web/` - React + Vite + TanStack Router/Query on port 5173
- `packages/shared/` - Shared TypeScript types

### Backend (apps/api)
- **Routes:** `src/routes/` - One file per resource (notes.ts, commands.ts, markers.ts, progress.ts)
- **Schema:** `src/db/schema.ts` - Drizzle table definitions
- **Validation:** Zod schemas in route files validate request bodies
- **Database:** SQLite at `data/ysap.db` (auto-created)

API routes follow pattern: `GET/POST /api/{resource}`, `GET/PUT/DELETE /api/{resource}/:id`

### Frontend (apps/web)
- **Routing:** File-based via TanStack Router (`src/routes/`)
- **Data Fetching:** React Query hooks in `src/hooks/` (useNotes, useCommands, useMarkers, useProgress)
- **API Client:** `src/lib/api.ts` - Centralized fetch wrapper with types
- **Views:** `src/components/views/` - Page components (LearnView, NotesView, CommandsView, ProgressView)
- **UI:** `src/components/ui/` - Reusable components (CyberButton, TerminalCard, GlitchText)

### Data Flow Pattern
1. Components use custom hooks (e.g., `useNotes()`)
2. Hooks wrap React Query with typed API calls from `lib/api.ts`
3. Mutations invalidate related queries via `queryClient.invalidateQueries()`

## Key Patterns

### Path Aliases
Frontend uses `@/*` → `./src/*` (configured in tsconfig.json and vite.config.ts)

### Color Palette (Tailwind)
- `cyber-neon` (#4fffef) - Primary cyan
- `cyber-purple` (#a855f7) - Secondary
- `cyber-accent` (#ff6b8a) - Danger/red
- `cyber-black/darker/dark` - Background gradients

### Achievement System
Routes auto-unlock achievements: `first_note`, `ten_commands`, `halfway` (50% video), `master` (100% video)

### YouTube Integration
LearnView uses YouTube IFrame API to track video position and sync timestamps for markers/notes.
