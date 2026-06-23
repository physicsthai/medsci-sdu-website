# CLAUDE.md — NutraForge AI Project Intelligence

> This file is the single source of truth for Claude Code when working on this project.
> Read this file first before making any changes.

---

## Project Overview

**NutraForge AI** is an industrial-grade AI-powered platform for dietary supplement research and development. It automates the entire R&D pipeline from compound discovery to market launch using in silico methods, eliminating the need for human clinical trials in early stages.

**Core Value Proposition:** Integrate compound screening, safety prediction, and regulatory analysis into one intelligent research workspace — from molecular insight to market-ready formulation.

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React 19 + TypeScript | 19.2.x |
| Styling | Tailwind CSS 4 + Nexus Design System | 4.1.x |
| UI Components | shadcn/ui (Radix primitives) | latest |
| Routing | Wouter | 3.x |
| State/Data | TanStack Query + tRPC 11 | 11.6.x |
| Backend | Express 4 + tRPC | 4.21.x |
| Database | SQLite via Drizzle ORM (better-sqlite3) | 0.44.x |
| AI/LLM | Anthropic Claude (Messages API) | — |
| Auth | Local JWT sessions (`jose`) | — |
| Storage | Local filesystem (`/uploads`) | — |
| Build | Vite 7 + esbuild | 7.1.x |
| Testing | Vitest | 2.1.x |
| Package Manager | pnpm | 10.4.x |

---

## Directory Structure

```
ai-supplement-rd/
├── client/                    # Frontend (React SPA)
│   ├── index.html             # Entry HTML with Fontshare CDN fonts
│   ├── public/                # Static assets
│   └── src/
│       ├── App.tsx            # Routes & layout (Wouter)
│       ├── main.tsx           # React root + providers
│       ├── index.css          # Nexus Design System tokens & global styles
│       ├── pages/             # Page components
│       │   ├── Home.tsx       # Landing page (NutraForge AI branding)
│       │   ├── Dashboard.tsx  # User dashboard
│       │   ├── Projects.tsx   # Project list
│       │   ├── ProjectDetail.tsx  # Project detail + 7-phase workflow
│       │   ├── NewProject.tsx # Create new project
│       │   ├── AIToolsHub.tsx # AI tools connection management
│       │   ├── ReportWriter.tsx   # 5-chapter + Q1 manuscript writer
│       │   ├── ToolsPage.tsx  # Research tools directory
│       │   └── ResearchWorkflowPage.tsx  # Q1 publication workflow
│       ├── components/
│       │   ├── DashboardLayout.tsx     # Sidebar layout for dashboard pages
│       │   ├── EvidenceLevelTracker.tsx # Evidence level 1-4 tracker
│       │   ├── ExportReportDialog.tsx  # IMRAD report export dialog
│       │   ├── MethodologyInfo.tsx     # Phase methodology details
│       │   ├── PhaseToolLinks.tsx      # Phase-specific tool links
│       │   ├── ResearchWorkflow.tsx    # Q1 publication workflow component
│       │   ├── ToolsDirectory.tsx      # 25+ research tools directory
│       │   ├── phases/                 # 7 phase workflow components
│       │   │   ├── IdeaGenerationPhase.tsx
│       │   │   ├── AIScreeningPhase.tsx
│       │   │   ├── SafetyAssessmentPhase.tsx
│       │   │   ├── OptimizationPhase.tsx
│       │   │   ├── SubstantiationPhase.tsx
│       │   │   ├── RegulatoryCheckPhase.tsx
│       │   │   └── LaunchPhase.tsx
│       │   └── ui/            # shadcn/ui components (DO NOT modify)
│       ├── contexts/
│       │   └── ThemeContext.tsx  # Dark/light theme with auto-detection
│       ├── hooks/             # Custom React hooks
│       └── lib/
│           ├── trpc.ts        # tRPC client binding
│           └── utils.ts       # Utility functions (cn, etc.)
├── server/                    # Backend
│   ├── _core/                 # Framework plumbing (DO NOT modify)
│   │   ├── index.ts           # Express server entry
│   │   ├── context.ts         # tRPC context builder
│   │   ├── trpc.ts            # tRPC init + procedures
│   │   ├── env.ts             # Environment variables
│   │   ├── llm.ts             # LLM helper (invokeLLM)
│   │   ├── oauth.ts           # Manus OAuth handler
│   │   ├── notification.ts    # Owner notification helper
│   │   ├── imageGeneration.ts # Image generation helper
│   │   ├── voiceTranscription.ts # Voice transcription helper
│   │   └── ...
│   ├── routers.ts             # ALL tRPC procedures (main file)
│   ├── db.ts                  # Database query helpers
│   ├── storage.ts             # S3 storage helpers
│   ├── aiConnector.ts         # AI tools connector hub (9 tools)
│   ├── reportGenerator.ts     # 5-chapter + Q1 manuscript generator
│   ├── pdfReport.ts           # IMRAD HTML report generator
│   └── *.test.ts              # Vitest test files
├── drizzle/                   # Database
│   ├── schema.ts              # Table definitions (Drizzle ORM)
│   ├── relations.ts           # Table relations
│   ├── *.sql                  # Migration files
│   └── meta/                  # Migration metadata
├── shared/                    # Shared types & constants
│   ├── types.ts
│   └── const.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── drizzle.config.ts
└── CLAUDE.md                  # This file
```

---

## Key Architecture Decisions

### tRPC-First API
All client-server communication goes through tRPC procedures defined in `server/routers.ts`. Never use raw fetch/axios. The client uses `trpc.*.useQuery()` and `trpc.*.useMutation()` hooks.

### Superjson Serialization
Dates and other complex types are automatically serialized/deserialized. You can return Drizzle rows directly from procedures.

### Protected vs Public Procedures
- `publicProcedure` — no auth required
- `protectedProcedure` — requires authenticated user (`ctx.user` available)

### Nexus Design System
The landing page uses a custom design system with CSS custom properties prefixed `--nx-*`. All tokens are defined in `client/src/index.css`. The system uses:
- Warm beige (#f7f6f2) + teal (#01696f) palette
- OKLCH color space for shadows
- Cabinet Grotesk (display) + Satoshi (body) fonts from Fontshare CDN
- 4px spacing system
- Fluid type scale with clamp()

### 7-Phase R&D Pipeline
Each phase has its own database table, AI prompt, and frontend component:

| Phase | Table | Component | AI Analysis |
|-------|-------|-----------|-------------|
| 1. Idea Generation | `idea_generation_phase` | `IdeaGenerationPhase.tsx` | Market analysis, target identification |
| 2. AI Screening | `ai_screening_phase` | `AIScreeningPhase.tsx` | Virtual screening, molecular docking, network pharmacology |
| 3. Safety Assessment | `safety_assessment_phase` | `SafetyAssessmentPhase.tsx` | QSAR toxicity, ADMET prediction |
| 4. Optimization | `optimization_phase` | `OptimizationPhase.tsx` | Bioavailability, formula compatibility |
| 5. Substantiation | `substantiation_phase` | `SubstantiationPhase.tsx` | Literature search, digital twin simulation |
| 6. Regulatory Check | `regulatory_check_phase` | `RegulatoryCheckPhase.tsx` | Thai FDA, US FDA, EFSA analysis |
| 7. Launch | `launch_phase` | `LaunchPhase.tsx` | Product summary, marketing strategy |

### AI Connector Hub
`server/aiConnector.ts` provides a unified interface for 9 AI tools:
- **Direct API:** Claude (Anthropic), ChatGPT (OpenAI), Gemini (Google), Perplexity
- **Simulation Mode:** Elicit, Paperpal, Consensus, SciSpace, ResearchRabbit (via built-in LLM)

### Report Generation
Two report types are supported:
1. **5-Chapter Research Report** (Thai academic format): Introduction, Literature Review, Methodology, Results, Discussion
2. **Q1 Journal Manuscript** (IMRAD format): Introduction, Methods, Results, Discussion — with 7 journal templates (Nutrients, Food Chemistry, etc.)

---

## Environment Variables

See [`.env.example`](./.env.example) for the full, annotated list. The only
value required for the AI features is `ANTHROPIC_API_KEY`; everything else has a
sensible default and the app boots without further configuration.

```env
# Database (SQLite — created automatically)
DATABASE_URL=file:./data/nutraforge.db

# Auth
JWT_SECRET=change-me-to-a-long-random-string
OWNER_OPEN_ID=you@example.com
OWNER_NAME=Your Name

# AI / LLM (Anthropic Claude)
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-sonnet-4-6
# ANTHROPIC_BASE_URL=https://api.anthropic.com   # optional gateway/proxy

# File storage (local filesystem, served at /uploads)
UPLOAD_DIR=./data/uploads
```

> **Note:** This is the standalone build — no external database, object store, or
> proprietary LLM gateway is required. To use a different LLM provider, adapt the
> Anthropic adapter in `server/_core/llm.ts` (it keeps an OpenAI-style
> `invokeLLM` interface so callers don't change).

---

## Common Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run tests
pnpm test

# Type check
pnpm check

# Build for production
pnpm build

# Start production server
pnpm start

# Push database schema changes
pnpm db:push
```

---

## Development Workflow

### Adding a New Feature

1. **Schema:** Add/modify tables in `drizzle/schema.ts`, then run `pnpm db:push`
2. **DB Helpers:** Add query functions in `server/db.ts`
3. **Procedures:** Add tRPC procedures in `server/routers.ts` (use `protectedProcedure` for auth-required)
4. **Frontend:** Create page in `client/src/pages/`, register route in `App.tsx`
5. **Tests:** Write vitest tests in `server/*.test.ts`, run `pnpm test`

### Modifying AI Prompts

All AI prompts are in `server/routers.ts` inside the respective phase router's mutation handler. Each prompt follows the industrial-grade pattern:
- References specific databases (PubChem, TCMSP, DrugBank)
- Uses specific tools (AutoDock Vina, SwissADME, STRING)
- Outputs structured JSON with evidence levels
- Includes quantitative metrics and thresholds

### Adding a New AI Tool Connector

1. Add the tool to `aiToolEnum` in `drizzle/schema.ts`
2. Add connector logic in `server/aiConnector.ts` (implement `queryTool()` method)
3. Add UI card in `client/src/pages/AIToolsHub.tsx`
4. Run `pnpm db:push` to update schema

### Styling Guidelines

- Use Nexus Design System tokens (`--nx-*`) for landing page
- Use shadcn/ui tokens (`--background`, `--foreground`, etc.) for dashboard pages
- Never hardcode colors — always use CSS variables
- Use `cn()` utility for conditional class merging

---

## Database Tables

| Table | Purpose |
|-------|---------|
| `users` | User accounts (Manus OAuth) |
| `projects` | R&D projects with status tracking |
| `idea_generation_phase` | Phase 1 data |
| `ai_screening_phase` | Phase 2 data (virtual screening, docking, network pharmacology) |
| `safety_assessment_phase` | Phase 3 data (QSAR, ADMET) |
| `optimization_phase` | Phase 4 data (bioavailability, compatibility) |
| `substantiation_phase` | Phase 5 data (literature, digital twins) |
| `regulatory_check_phase` | Phase 6 data (FDA, EFSA, Thai FDA) |
| `launch_phase` | Phase 7 data (product, marketing) |
| `project_documents` | File attachments per phase |
| `project_activity_log` | Activity tracking |
| `ai_connections` | External AI tool API keys |
| `research_reports` | Generated reports and manuscripts |

---

## Testing

Tests are in `server/*.test.ts` using Vitest. Currently 118 tests across 7 test files:

| Test File | Tests | Coverage |
|-----------|-------|----------|
| `auth.logout.test.ts` | 1 | Auth logout flow |
| `project.test.ts` | 7 | Project CRUD operations |
| `molecularDocking.test.ts` | 3 | Molecular docking analysis |
| `industrial-upgrade.test.ts` | 11 | Industrial-grade prompt features |
| `export.test.ts` | 21 | IMRAD report export |
| `ai-integration.test.ts` | 19 | AI connector hub + report generator |
| `nexus-landing.test.ts` | 56 | Landing page design system |

Run all tests: `pnpm test`

---

## Deployment Notes

This is the **standalone** build. The original Manus platform couplings have been
removed:

| Concern  | Standalone implementation |
| -------- | ------------------------- |
| Database | SQLite (`server/db.ts`, better-sqlite3). Migrations in `drizzle/` auto-apply on startup. |
| Auth     | Local JWT sessions (`server/_core/sdk.ts` + `oauth.ts` + the `auth.login` tRPC procedure). |
| LLM      | Anthropic Claude (`server/_core/llm.ts`), exposing an OpenAI-style `invokeLLM`. |
| Storage  | Local filesystem (`server/storage.ts`), served from `/uploads`. |

### Swapping the LLM provider
`server/_core/llm.ts` translates the OpenAI-style `invokeLLM` calls used across
the codebase into the Anthropic Messages API. To use a different provider, swap
the `fetch` body/response mapping there — no callers need to change.

### Production checklist
- Set a strong `JWT_SECRET`.
- Provide `ANTHROPIC_API_KEY`.
- Persist the `./data/` directory (SQLite DB + uploads) on a durable volume.
- `pnpm build` then `pnpm start`.

---

## Known Limitations

1. **Single-node SQLite:** Suitable for dev, demo, and small deployments. For
   high concurrency, migrate to Postgres/MySQL by switching the Drizzle dialect.
2. **Simple auth:** Login is passwordless (email-based session). Add a real
   identity provider (Clerk, Auth.js, etc.) for production multi-user use.
3. **AI Simulation Mode:** Tools without a direct API (Elicit, Paperpal, etc.)
   use the Anthropic LLM to simulate responses. Integrate their real APIs when
   available.

---

## Contact

Developed by ผศ.ดร.ยุทธนา พิมพ์ทองงาม (Asst. Prof. Dr. Yutthana Pimthongngam)
