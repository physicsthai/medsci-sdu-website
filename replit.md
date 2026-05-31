# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Medical Science program website for Dusit University (medsci.dusit.ac.th) and shared backend services.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### medsci-website (/)
- **Type**: React + Vite static website
- **Purpose**: Replacement for medsci.dusit.ac.th WordPress site
- **Language**: Thai primary, English secondary
- **Pages**: Home, About, Curriculum, Admissions, News, Faculty, Research, Gallery, Student Services, Documents, Contact, Quality Assurance (AUN-QA)
- **Font**: Sarabun (Google Fonts – Thai + Latin support)
- **Colors**: Navy primary (#19376D), Gold accent (#D4A017)

### api-server (/api)
- **Type**: Express 5 API server
- **Purpose**: Shared backend service

### mockup-sandbox (/__mockup)
- **Type**: Design sandbox
- **Purpose**: UI prototyping

### video-studio (/studio)
- **Type**: React + Vite single-page app ("Content Remix Studio")
- **Purpose**: Ingest a shared TikTok / YouTube / Facebook link and repurpose it
  into fresh, original short-form content (not a copy) ready to post to TikTok
- **Flow**: paste link → analyse source (yt-dlp) → AI regenerates more engaging
  concepts (Claude) → render a 9:16 MP4 with burned-in captions (ffmpeg) or a
  downloadable content kit (script + SRT + hashtags)
- **Backend**: routes live in `artifacts/api-server/src/routes/video.ts` with
  the pipeline in `artifacts/api-server/src/lib/video/*`
- **Runtime deps (deploy-time)**: `yt-dlp` and `ffmpeg` on PATH; the app
  degrades gracefully (returns a content kit) when they are absent
- **Env**: `ANTHROPIC_API_KEY` enables real AI generation (otherwise a template
  fallback is returned); optional `VIDEO_AI_MODEL` (default `claude-sonnet-4-6`),
  `YT_DLP_PATH`, `FFMPEG_PATH`
- **Note**: intended for content you own or are licensed to use; respect each
  platform's Terms of Service and copyright

## Migration Documents

| File | Purpose |
|---|---|
| `migration-plan.md` | Content migration strategy from WordPress |
| `redirect-map.csv` | Old URL → New URL redirect mapping |
| `launch-checklist.md` | Domain cutover and DNS guide |
| `rollback-checklist.md` | Rollback plan if cutover fails |

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/medsci-website run dev` — run website locally

## Curriculum Data Source

All academic data is extracted from the official OBE2 document (มคอ.2 พ.ศ. 2567):
- **Program code**: T20232157105484
- **Total credits**: 126 (24 GE + 96 Specialized + 6 Free Electives)
- **Curriculum status**: New curriculum 2567 (approved 27 Oct 2566)
- **Faculty**: 6 program committee + 7 instructors (all real names/degrees from OBE2)
- **Career paths**: 6 official career paths from OBE2
- **PLOs**: 9 Program-Level Learning Outcomes

## AUN-QA Quality Assurance

Dedicated page at `/quality-assurance` covering all 8 AUN-QA Version 4.0 criteria:
1. Expected Learning Outcomes (PLOs, CLOs, Curriculum Mapping)
2. Programme Structure and Content
3. Teaching and Learning Approach
4. Student Assessment
5. Academic Staff
6. Student Support Services
7. Facilities & Infrastructure
8. Output and Outcomes

Includes: interactive accordion for each criterion with sub-criteria and evidence, PLO-CLO Curriculum Mapping table, PDCA cycle visualization, and references.

## Facebook Integration

Facebook Page Plugin embed for https://www.facebook.com/MedSciSDU/ using `FacebookFeed` component (`src/components/FacebookFeed.tsx`). Displays on:
- Home page (social section with AUN-QA promo card)
- Contact page (below contact form)
- Footer (Facebook icon link)

Social media links added to footer and contact page.

## Content Editing Guide

Non-technical staff can update content by editing the data arrays at the top of each page file:

- **News**: `artifacts/medsci-website/src/pages/NewsPage.tsx` → `newsItems` array
- **Faculty**: `artifacts/medsci-website/src/pages/FacultyPage.tsx` → `programFaculty` and `instructors` arrays
- **Documents**: `artifacts/medsci-website/src/pages/DocumentsPage.tsx` → `documentCategories` array
- **Curriculum**: `artifacts/medsci-website/src/pages/CurriculumPage.tsx` → `years` and `electives` arrays
- **About**: `artifacts/medsci-website/src/pages/AboutPage.tsx` → `objectives`, `plos`, `careers` arrays
- **Admissions**: `artifacts/medsci-website/src/pages/AdmissionsPage.tsx` → `requirements`, `graduationReqs` arrays

## Target Domain

`medsci.dusit.ac.th` — see `launch-checklist.md` for domain cutover steps.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
