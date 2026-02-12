# replit.md

## Overview

PetaBytz Technologies corporate website — a single-page marketing site for an IT cloud services and digital transformation company. The site features a hero section, services showcase, and a contact form that persists submissions to a PostgreSQL database. The project follows a full-stack TypeScript monorepo pattern with a React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Monorepo Structure
The project is organized into three top-level directories:
- **`client/`** — React SPA (Single Page Application)
- **`server/`** — Express API server
- **`shared/`** — Code shared between client and server (schema, route definitions)

### Frontend (`client/src/`)
- **Framework:** React with TypeScript, bundled by Vite
- **Routing:** Wouter (lightweight React router) — currently only has Home and 404 pages
- **Styling:** Tailwind CSS with CSS variables for theming (orange/gold primary color scheme)
- **UI Components:** shadcn/ui (new-york style) with Radix UI primitives — full component library installed in `client/src/components/ui/`
- **Animations:** Framer Motion for scroll reveals and hero animations
- **Forms:** React Hook Form with Zod validation via `@hookform/resolvers`
- **Data Fetching:** TanStack React Query for server state management
- **Path Aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend (`server/`)
- **Framework:** Express 5 on Node.js, wrapped in a plain `http.Server`
- **Dev Server:** Vite dev server middleware is attached for HMR during development (`server/vite.ts`)
- **Production:** Static files served from `dist/public/` with SPA fallback (`server/static.ts`)
- **API Pattern:** Routes defined in `server/routes.ts`, with shared route contracts in `shared/routes.ts` that include method, path, input schema (Zod), and response schemas
- **Build:** Custom build script (`script/build.ts`) uses Vite for client and esbuild for server, outputting to `dist/`

### Shared Layer (`shared/`)
- **`schema.ts`** — Drizzle ORM table definitions and Zod insert schemas (generated via `drizzle-zod`)
- **`routes.ts`** — API route contracts (path, method, input/output schemas) used by both client and server for type safety

### Database
- **ORM:** Drizzle ORM with PostgreSQL dialect
- **Driver:** `pg` (node-postgres) with connection pooling
- **Schema Management:** `drizzle-kit push` for schema migrations (config in `drizzle.config.ts`, migrations output to `./migrations`)
- **Connection:** Requires `DATABASE_URL` environment variable
- **Current Tables:**
  - `contact_submissions` — id (serial), name (text), email (text), company (text, nullable), message (text), created_at (timestamp)

### Storage Pattern
- `server/storage.ts` defines an `IStorage` interface and a `DatabaseStorage` implementation
- The exported `storage` singleton is used by route handlers
- This pattern allows swapping storage implementations if needed

### API Endpoints
- `POST /api/contact` — Creates a contact form submission. Validates input with Zod, returns 201 with the created record or 400 with validation errors.

### Key Scripts
- `npm run dev` — Starts development server with Vite HMR
- `npm run build` — Builds client (Vite) and server (esbuild) to `dist/`
- `npm start` — Runs production build
- `npm run db:push` — Pushes Drizzle schema to the database
- `npm run check` — TypeScript type checking

## External Dependencies

### Database
- **PostgreSQL** — Required. Connection string provided via `DATABASE_URL` environment variable. Used with `pg` driver and Drizzle ORM.

### Key npm Packages
- **Express 5** — HTTP server
- **Drizzle ORM + drizzle-zod** — Database ORM with Zod schema generation
- **Vite** — Frontend build tool and dev server
- **React 18** — UI framework
- **TanStack React Query** — Async state management
- **shadcn/ui + Radix UI** — Component library
- **Framer Motion** — Animation library
- **Zod** — Schema validation (shared between client and server)
- **Wouter** — Client-side routing
- **Tailwind CSS** — Utility-first CSS framework

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` — Error overlay in development
- `@replit/vite-plugin-cartographer` — Dev tooling (dev only)
- `@replit/vite-plugin-dev-banner` — Dev banner (dev only)

### Fonts (External CDN)
- Google Fonts: DM Sans, Geist Mono, Fira Code, Architects Daughter (loaded in `client/index.html`)