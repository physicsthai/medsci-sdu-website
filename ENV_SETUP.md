# NutraForge AI — Environment Variables Setup

Copy [`.env.example`](./.env.example) to `.env` and fill in your values. The only
value required for the AI features is `ANTHROPIC_API_KEY`; everything else has a
sensible default, so the app boots and is browsable out of the box.

```env
# --- Database (SQLite) ---
DATABASE_URL=file:./data/nutraforge.db   # or :memory:

# --- Authentication ---
JWT_SECRET=change-me-to-a-long-random-string
OWNER_OPEN_ID=you@example.com            # default user for /api/login
OWNER_NAME=Your Name

# --- AI / LLM (Anthropic Claude) ---
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-sonnet-4-6        # optional
# ANTHROPIC_BASE_URL=https://api.anthropic.com   # optional gateway/proxy

# --- File storage ---
UPLOAD_DIR=./data/uploads

# --- App ---
VITE_APP_ID=nutraforge-ai
# PORT=3000
```

## Notes

- **Database**: SQLite. The file and schema are created automatically on first
  run (migrations in `drizzle/` are applied at startup). No DB server needed.
- **Auth**: Local JWT sessions. Log in at `/login`, or use the one-click
  `GET /api/login?email=...&name=...` endpoint.
- **LLM**: Uses the Anthropic Messages API. To point at a different provider,
  edit the adapter in `server/_core/llm.ts`.
- **Storage**: Uploaded files are written under `UPLOAD_DIR` and served from
  `/uploads`.
