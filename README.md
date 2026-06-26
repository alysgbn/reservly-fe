# Reservly — Frontend

Customer-facing court booking flow + admin dashboard, built as a live demo for the Reservly SaaS platform.

## Stack

- **Next.js 15** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — CSS-first design tokens, light/dark themes
- **Radix UI** — Dialog, Tabs, Select primitives
- **Framer Motion** — page and component transitions
- **Zustand** — client-side state (bookings, queue, modals)
- **Lucide React** — icons

## Prerequisites

- Node.js 18.18+ (Next.js 15 minimum)
- npm 9+

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Route | Description |
|-------|-------------|
| `/` | Customer booking site |
| `/admin` | Venue owner dashboard |

## Other commands

```bash
npm run build       # production build
npm run start       # serve production build
npm run lint        # ESLint
npm run type-check  # TypeScript (no emit)
```

## Environment variables

Copy `.env.example` to `.env.local` before running. No variables are required yet — all data is mocked.

## Data / state

All data is mocked in `lib/data.ts` (bookings, courts, time slots). Mutations (walk-ins, blocked slots, queue) live in Zustand stores and reset on refresh. No backend is connected yet — see `../reservly-be/` for the planned API.

## Deploy

Optimized for Vercel. Push to `main` and connect the repo — no extra config needed for the frontend-only build.
