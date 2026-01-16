# YSAP - You Suck At Programming

A beautiful, cyberpunk-themed learning app for mastering bash scripting from video courses.

### Learn
![Learn](screenshots/screenshot-learn.png)
![Learn - Video Controls](screenshots/screenshot-learn-2.png)

### Notes
![Notes](screenshots/screenshot-notes.png)

### Commands
![Commands](screenshots/screenshot-commands.png)

### Progress
![Progress](screenshots/screenshot-progress.png)

## Features

- **Video Learning** - Embed YouTube videos and track your progress
- **Note Taking** - Capture insights with timestamps and tags
- **Command Vault** - Store and organize bash commands you learn
- **Progress Tracking** - Monitor your learning journey with stats and achievements
- **Timestamp Markers** - Bookmark important moments in the video

## Tech Stack

### Frontend
- React 18 + TypeScript
- TanStack Router & Query
- Tailwind CSS
- Framer Motion

### Backend
- Hono (Express alternative)
- SQLite + Drizzle ORM
- Zod validation

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Installation & Running

```bash
# 1. Install dependencies
pnpm install

# 2. Start development servers (runs both frontend + backend)
pnpm dev

# Frontend: http://localhost:5173
# Backend API: http://localhost:3001
```

### Run Servers Separately

```bash
# Backend only
pnpm dev:api

# Frontend only
pnpm dev:web
```

### Database

SQLite database is auto-created at `apps/api/data/ysap.db` on first run.

```bash
# View database with Drizzle Studio
pnpm db:studio
```

## Project Structure

```
ysap-bash/
├── apps/
│   ├── api/           # Backend (Hono + SQLite)
│   │   └── src/
│   │       ├── db/    # Database schema & connection
│   │       └── routes/# API endpoints
│   └── web/           # Frontend (React + Vite)
│       └── src/
│           ├── components/
│           ├── hooks/
│           ├── lib/
│           └── routes/
└── packages/
    └── shared/        # Shared types
```

## API Endpoints

- `GET/POST /api/notes` - Notes CRUD
- `GET/POST /api/commands` - Commands CRUD
- `GET/POST /api/markers` - Video markers CRUD
- `GET/PUT /api/progress` - Progress tracking

## Design

The UI features a unique cyberpunk aesthetic with:
- Neon glow effects
- Glitch text animations
- Terminal-inspired components
- Floating particle backgrounds
- Gradient orbs and glass effects
