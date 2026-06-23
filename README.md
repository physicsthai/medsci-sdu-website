# NutraForge AI

**An industrial-grade, AI-powered platform for dietary-supplement research & development.**
NutraForge AI automates the entire R&D pipeline — from compound discovery to
market launch — using *in silico* methods, integrating compound screening,
safety prediction, regulatory analysis, and academic report generation into one
intelligent research workspace.

> Developed by ผศ.ดร.ยุทธนา พิมพ์ทองงาม (Asst. Prof. Dr. Yutthana Pimthongngam)

This repository contains the **standalone** build of NutraForge AI: it runs
anywhere with no proprietary platform dependencies, using **SQLite** for storage
and **Anthropic Claude** for the AI features.

---

## Quick start

```bash
# 1. Install dependencies (pnpm 10+, Node 20+)
pnpm install

# 2. Configure environment
cp .env.example .env
#   → set ANTHROPIC_API_KEY (and optionally JWT_SECRET / OWNER_*)

# 3. Start the dev server (auto-creates ./data/nutraforge.db on first run)
pnpm dev
#   → http://localhost:3000

# 4. Log in
#   Visit /login and enter any email, or use the one-click /api/login endpoint.
```

No database server or cloud account is required — the SQLite file and the
`uploads/` directory are created automatically under `./data/`.

---

## Tech stack

| Layer            | Technology                                   |
| ---------------- | -------------------------------------------- |
| Frontend         | React 19 + TypeScript + Vite 7               |
| Styling          | Tailwind CSS 4 + Nexus Design System         |
| UI components    | shadcn/ui (Radix primitives)                 |
| Routing          | Wouter                                       |
| Data/API         | tRPC 11 + TanStack Query (superjson)         |
| Backend          | Express 4 + tRPC                             |
| Database         | **SQLite** via Drizzle ORM (better-sqlite3)  |
| AI / LLM         | **Anthropic Claude** (Messages API)          |
| Auth             | Local JWT sessions (`jose`)                  |
| Storage          | Local filesystem (`/uploads`)                |
| Testing          | Vitest (118 tests)                           |

---

## Scripts

| Command            | Description                                            |
| ------------------ | ------------------------------------------------------ |
| `pnpm dev`         | Start the dev server (Vite + Express via tsx watch)    |
| `pnpm build`       | Typecheck-free production build (Vite client + esbuild server bundle) |
| `pnpm start`       | Run the production build from `dist/`                  |
| `pnpm check`       | TypeScript typecheck (`tsc --noEmit`)                  |
| `pnpm test`        | Run the Vitest suite                                   |
| `pnpm db:generate` | Generate a new Drizzle migration from the schema       |
| `pnpm db:push`     | Push the schema directly to the database (dev)         |
| `pnpm db:migrate`  | Apply pending migrations                               |

> Migrations are also applied automatically on server startup, so a fresh
> checkout works without any manual database step.

---

## Configuration

All configuration is via environment variables — see [`.env.example`](./.env.example).
The only value required for the AI features is `ANTHROPIC_API_KEY`. The app boots
and is browsable without it (AI calls will return a clear configuration error).

| Variable            | Default                      | Purpose                                  |
| ------------------- | ---------------------------- | ---------------------------------------- |
| `DATABASE_URL`      | `file:./data/nutraforge.db`  | SQLite file path (or `:memory:`)         |
| `JWT_SECRET`        | dev fallback                 | Session signing secret (set in prod)     |
| `ANTHROPIC_API_KEY` | —                            | Anthropic Claude API key                 |
| `ANTHROPIC_MODEL`   | `claude-sonnet-4-6`          | Model id                                 |
| `ANTHROPIC_BASE_URL`| Anthropic default            | Optional gateway/proxy base URL          |
| `UPLOAD_DIR`        | `./data/uploads`             | Local file-storage directory             |
| `OWNER_OPEN_ID`     | —                            | Default user for `/api/login`            |

---

## Architecture

```
client/   React SPA (pages, components, Nexus design system)
server/   Express + tRPC API
  _core/  Framework plumbing: server entry, tRPC, auth (sdk/oauth/cookies), llm, storage
  routers.ts        All tRPC procedures (7-phase pipeline, reports, AI hub)
  db.ts             Drizzle (SQLite) query helpers
  aiConnector.ts    AI tools connector hub
  reportGenerator.ts / pdfReport.ts   Report & manuscript generation
drizzle/  Drizzle schema + generated SQLite migrations
shared/   Types & constants shared by client and server
```

The 7-phase R&D pipeline (Idea Generation → AI Screening → Safety Assessment →
Optimization → Substantiation → Regulatory Check → Launch), the AI Tools Hub
(9 connectors), and the report writers (5-chapter Thai reports + Q1 IMRAD
manuscripts) are all driven through tRPC procedures in `server/routers.ts`.

See [`CLAUDE.md`](./CLAUDE.md) for a deeper architecture reference and
[`DEVELOPMENT.md`](./DEVELOPMENT.md) for development notes.
