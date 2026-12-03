# Sistem Manajemen Tugas Mahasiswa

A full-stack web application starter built with Next.js App Router. The UI lives
in `src/app` and backend endpoints can be added as Route Handlers under
`src/app/api`. The database use PostgresSQL.

## Getting started

1. Install Node.js (version 20 or newer).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000). The example API endpoint is
available at `/api/health`.

## Project structure

```text
src/
  app/
    api/
      health/
        route.ts       # Backend health-check endpoint
    globals.css        # Global styles
    layout.tsx         # Root layout and metadata
    page.tsx           # Frontend home page
  components/
    site-header.tsx    # Shared frontend navigation
```

Add feature pages inside `src/app`, reusable UI in `src/components`, and backend
Route Handlers in `src/app/api`. Database and authentication integrations can
be added when those requirements are defined.

## Available scripts

- `npm run dev` — run the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — check TypeScript types
