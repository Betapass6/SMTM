# Sistem Manajemen Tugas Mahasiswa

A full-stack web application starter built with Next.js App Router. The UI lives
in `src/app` and backend endpoints can be added as Route Handlers under
`src/app/api`.

## Getting started

1. Install Node.js (version 20 or newer).
2. Copy `.env.example` to `.env`.
3. Start the local PostgreSQL database (Docker required):

   ```bash
   docker compose up -d db
   ```

4. Install dependencies and generate the Prisma client:

   ```bash
   npm install
   npm run db:generate
   ```

5. Apply the database migration:

   ```bash
   npm run db:deploy
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000). The starter endpoints are
`/api/health` and `/api/tasks`.

## Project structure

```text
prisma/
  migrations/            # Versioned database migrations
  schema.prisma          # PostgreSQL data model
src/
  app/
    api/
      health/
        route.ts         # Backend health-check endpoint
      tasks/
        route.ts         # List and create tasks
        [id]/
          route.ts       # Update and delete a task
    globals.css
    layout.tsx
    page.tsx
  components/
    site-header.tsx
  lib/
    prisma.ts           # Shared Prisma client
```

## Backend and database

The task API supports:

- `GET /api/tasks` — list tasks
- `POST /api/tasks` — create a task with `title` and optional `description`,
  `dueDate`, and `status` (`TODO`, `IN_PROGRESS`, or `DONE`)
- `PATCH /api/tasks/:id` — update task fields
- `DELETE /api/tasks/:id` — delete a task

These are unauthenticated starter endpoints. Add authentication and
authorization before exposing them in production.

Example request body:

```json
{
  "title": "Submit database assignment",
  "description": "Complete the normalization exercises",
  "dueDate": "2026-12-20T23:59:00.000Z",
  "status": "TODO"
}
```

Set `DATABASE_URL` in `.env` to connect to PostgreSQL. The default example
connects to the local Docker database. Use `npm run db:migrate` to create and
apply migrations during development, `npm run db:deploy` to apply committed
migrations in deployment, and `npm run db:studio` to inspect data.

## Available scripts

- `npm run dev` — run the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — check TypeScript types
- `npm run db:generate` — generate the Prisma client
- `npm run db:migrate` — create/apply a development migration
- `npm run db:deploy` — apply migrations in deployment
- `npm run db:studio` — open Prisma Studio
