# Student OS

Student OS is a production-style React application built for the **Building Web Applications with React** end-term project. It solves a real student workflow problem: assignments, study sessions, and learning resources usually live across multiple disconnected apps, which makes planning and revision harder than it should be.

This app brings those workflows into one authenticated dashboard with persistent storage, protected routes, and modular CRUD flows. It is designed to demonstrate strong React fundamentals, clean component architecture, and a backend-ready data layer.

## Video Link - https://www.loom.com/share/b8c5dd3c6cd4480988c9f5832f15e290

## Problem Statement

### Who is the user?
- College students managing deadlines, revision materials, and study consistency across multiple courses.

### What problem does it solve?
- Students often split their workflow between task apps, notes apps, and informal reminders. That fragmentation causes missed deadlines, poor study continuity, and low visibility into progress.

### Why does it matter?
- A single academic operating system is more useful than a generic todo list because it combines planning, execution, and reference management in one place.

## Core Features

- **Authentication**
  - Sign up and sign in flow
  - Protected dashboard route
  - Persistent session in demo mode or Supabase-backed mode

- **Assignments Dashboard**
  - Create assignments with deadline, course, priority, notes, and status
  - Update assignment progress
  - Delete assignments
  - Deadline-oriented overview cards

- **Study Session Planner**
  - Log focused study sessions with topic, date, duration, and energy level
  - Track total minutes logged
  - Remove stale entries

- **Resource Vault**
  - Save notes, references, videos, or tools
  - Add summaries and external links
  - Maintain revision material in one searchable place

- **Weekly Insights**
  - View a compact overview of execution, consistency, and saved learning material

## React Concepts Demonstrated

### Core
- Functional components
- Props and component composition
- `useState`
- `useEffect`
- Conditional rendering
- Lists and keys

### Intermediate
- Controlled components
- Lifting state up
- React Router
- Context API for auth and workspace data

### Advanced
- `useMemo` for derived dashboard stats and grouping
- `useCallback` for stable actions in providers
- `useRef` for form focus in the assignment modal
- `React.lazy` and `Suspense` for route-level lazy loading

## Tech Stack

- **Frontend:** React, Vite, React Router
- **State:** Context API
- **Backend-ready services:** Supabase Auth + Supabase tables
- **Fallback persistence:** localStorage demo mode
- **Styling:** Custom responsive CSS

## Folder Structure

```text
src/
  components/
    common/
    dashboard/
    layout/
  context/
  hooks/
  pages/
  routes/
  services/
  utils/
```

## Data Model

### Tasks
- `title`
- `course`
- `deadline`
- `status`
- `priority`
- `notes`

### Study Sessions
- `topic`
- `duration`
- `energy`
- `date`

### Resources
- `title`
- `type`
- `link`
- `summary`

## Backend Integration

The app supports two modes:

1. **Demo Mode**
   - Works immediately without backend credentials
   - Uses `localStorage` for auth and CRUD persistence

2. **Supabase Mode**
   - Uses Supabase Auth
   - Uses Supabase tables for `tasks`, `study_sessions`, and `resources`

Add these variables in a `.env` file:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Setup

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Make Supabase Fully Live

To make the project fully compliant with the strict backend requirement, do these steps:

1. Create a Supabase project.
2. Open the SQL editor and run [supabase/schema.sql](/Users/adarsh/student-os/supabase/schema.sql).
3. In `Authentication -> Providers`, keep Email auth enabled.
4. Create a local `.env` file using [.env.example](/Users/adarsh/student-os/.env.example).
5. Paste your real project URL and anon key.
6. Restart the app.

Once those env vars are present, the app uses real Supabase auth and database tables instead of demo `localStorage` mode.

## Supabase Tables

If you want to run the real backend version, the included SQL file creates:

- `profiles`
- `tasks`
- `study_sessions`
- `resources`

Each table should include:
- `id`
- `user_id`
- `created_at`

The SQL file also adds:

- row level security policies
- owner-only CRUD access
- indexes for user-scoped queries
- an auth trigger that creates a `profiles` row after sign-up

## Deployment

### Vercel

The repo includes [vercel.json](/Users/adarsh/student-os/vercel.json) so client-side routes like `/dashboard` work after refresh.

Deploy steps:

1. Push the repo to GitHub
2. Import it into Vercel
3. Add these environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy

### Netlify

The repo includes [netlify.toml](/Users/adarsh/student-os/netlify.toml) for SPA route fallback.

Deploy steps:

1. Import the repo into Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add the same two environment variables

## Why This Project Is Stronger Than A Basic Todo App

- It solves a more realistic workflow problem
- It includes multiple coordinated modules instead of a single list
- It uses authentication, routing, protected pages, persistent data, and modular services
- It is structured like a scalable frontend application instead of a tutorial clone

## Suggested Viva Talking Points

- Why Context API was used for auth and workspace data
- Why the service layer supports both localStorage and Supabase
- How lazy loading and memoization were applied
- How protected routing works
- Why Student OS solves a clearer student problem than a generic task app

## Current Completion Status

### Done
- React fundamentals
- Intermediate React requirements
- Advanced React usage
- Auth flow in code
- Protected routes
- Dashboard and 3 core features
- CRUD and persistence
- Responsive UI
- README and scalable folder structure
- Deployment config for Vercel and Netlify
- Supabase SQL schema and policies

### Still manual
- Create a real Supabase project
- Paste real `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Deploy the app live

Without those credentials, the app still runs and demonstrates the full UX in demo mode, but strict evaluation should use the live Supabase-backed version.
