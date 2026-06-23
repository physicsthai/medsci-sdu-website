# NutraForge AI — Development Guide for Claude Code

## Quick Start

```bash
# 1. Clone or extract the project
cd ai-supplement-rd

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your database, LLM, and S3 credentials

# 4. Push database schema
pnpm db:push

# 5. Start development server
pnpm dev

# 6. Run tests
pnpm test
```

---

## Adapting for Standalone Deployment

### Step 1: Remove Manus-Specific Dependencies

Remove these from `vite.config.ts`:
```diff
- import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
- import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";

- const plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime()];
+ const plugins = [react(), tailwindcss()];
```

Remove from `package.json` devDependencies:
```diff
- "@builder.io/vite-plugin-jsx-loc": "...",
- "vite-plugin-manus-runtime": "...",
```

Remove Manus-specific allowed hosts from `vite.config.ts`:
```diff
  server: {
    host: true,
-   allowedHosts: [
-     ".manuspre.computer",
-     ".manus.computer",
-     ...
-   ],
  },
```

### Step 2: Replace Authentication

**Option A: Simple JWT Auth (Recommended for prototyping)**

Create `server/auth.ts`:
```typescript
import { sign, verify } from "jose";
import { ENV } from "./_core/env";

export async function createToken(userId: number) {
  return await new SignJWT({ sub: userId.toString() })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(new TextEncoder().encode(ENV.cookieSecret));
}

export async function verifyToken(token: string) {
  const { payload } = await jwtVerify(
    token,
    new TextEncoder().encode(ENV.cookieSecret)
  );
  return payload;
}
```

**Option B: NextAuth / Clerk / Lucia**

Replace `server/_core/oauth.ts` and update `server/_core/context.ts` to extract user from your auth provider's session.

### Step 3: Replace LLM Provider

Edit `server/_core/llm.ts`:

**For OpenAI:**
```typescript
const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "gpt-4o",
    messages,
    ...options,
  }),
});
```

**For Anthropic Claude:**
```typescript
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
```

**For Local LLM (Ollama):**
```typescript
const response = await fetch("http://localhost:11434/v1/chat/completions", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ model: "llama3", messages }),
});
```

### Step 4: Set Up Database

**Docker MySQL:**
```bash
docker run -d \
  --name nutraforge-db \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=nutraforge \
  -p 3306:3306 \
  mysql:8

# Set DATABASE_URL
export DATABASE_URL="mysql://root:root@localhost:3306/nutraforge"
```

**PlanetScale / TiDB Cloud:**
Use the connection string from your provider dashboard.

### Step 5: Set Up S3 Storage

**AWS S3:**
```env
S3_BUCKET=nutraforge-files
S3_REGION=ap-southeast-1
S3_ACCESS_KEY_ID=your-key
S3_SECRET_ACCESS_KEY=your-secret
```

**Cloudflare R2:**
```env
S3_BUCKET=nutraforge-files
S3_REGION=auto
S3_ACCESS_KEY_ID=your-key
S3_SECRET_ACCESS_KEY=your-secret
S3_ENDPOINT=https://your-account.r2.cloudflarestorage.com
```

**MinIO (Local):**
```bash
docker run -d --name minio -p 9000:9000 -p 9001:9001 \
  -e MINIO_ROOT_USER=minioadmin \
  -e MINIO_ROOT_PASSWORD=minioadmin \
  minio/minio server /data --console-address ":9001"
```

---

## Feature Roadmap (Suggested Next Steps)

### Priority 1: Core Improvements
- [ ] Add real PubChem API integration for compound structure viewer
- [ ] Add real SwissADME API integration for ADMET predictions
- [ ] Implement actual file upload for project documents
- [ ] Add collaborative features (multi-user projects)

### Priority 2: Report Enhancement
- [ ] Add AI-powered citation generator (APA/Vancouver format)
- [ ] Add bibliography management system
- [ ] Add LaTeX export for Q1 manuscripts
- [ ] Add reference cross-validation with DOI lookup

### Priority 3: Platform Features
- [ ] Add Pricing page with subscription tiers
- [ ] Add interactive demo mode (no login required)
- [ ] Add research dashboard analytics (charts, metrics)
- [ ] Add compound structure 2D/3D viewer (PubChem/RDKit)

### Priority 4: External Integrations
- [ ] Replace AI simulation modes with actual API integrations
- [ ] Add PubMed API for literature search
- [ ] Add CrossRef API for DOI resolution
- [ ] Add ORCID integration for author profiles

---

## Architecture Diagrams

### Request Flow
```
Browser → Vite Dev Server → Express → tRPC Router → DB/LLM/S3
                                    ↓
                              protectedProcedure
                                    ↓
                              ctx.user available
```

### 7-Phase Pipeline
```
Phase 1          Phase 2           Phase 3          Phase 4
Idea Generation → AI Screening → Safety Assessment → Optimization
                                                          ↓
Phase 7          Phase 6           Phase 5
Launch        ← Regulatory     ← Substantiation
```

### AI Integration Architecture
```
┌─────────────────────────────────────────┐
│           AI Connector Hub              │
│         (server/aiConnector.ts)         │
├─────────┬──────────┬──────────┬─────────┤
│ Claude  │ ChatGPT  │ Gemini   │Perplexity│  ← Direct API
├─────────┼──────────┼──────────┼─────────┤
│ Elicit  │ Paperpal │Consensus │SciSpace │  ← Simulation Mode
├─────────┴──────────┴──────────┴─────────┤
│         Built-in LLM (Forge API)        │
└─────────────────────────────────────────┘
```

---

## Troubleshooting

### Common Issues

**"Cannot find module" errors:**
```bash
pnpm install
```

**Database connection errors:**
Ensure `DATABASE_URL` is set and the MySQL server is running.

**LLM API errors:**
Check that `BUILT_IN_FORGE_API_URL` and `BUILT_IN_FORGE_API_KEY` are set. For external LLM providers, update `server/_core/llm.ts`.

**Build errors with Manus plugins:**
Remove `vite-plugin-manus-runtime` and `@builder.io/vite-plugin-jsx-loc` from `vite.config.ts` and `package.json`.

**TypeScript path alias errors:**
Ensure `tsconfig.json` paths match `vite.config.ts` aliases:
```json
{
  "paths": {
    "@/*": ["./client/src/*"],
    "@shared/*": ["./shared/*"]
  }
}
```
