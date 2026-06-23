export const ENV = {
  appId: process.env.VITE_APP_ID ?? "nutraforge-ai",
  cookieSecret:
    process.env.JWT_SECRET ?? "dev-insecure-secret-change-me-in-production",
  databaseUrl: process.env.DATABASE_URL ?? "file:./data/nutraforge.db",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  ownerName: process.env.OWNER_NAME ?? "",
  isProduction: process.env.NODE_ENV === "production",

  // Anthropic (Claude) LLM provider
  anthropicApiKey:
    process.env.ANTHROPIC_API_KEY ?? process.env.BUILT_IN_FORGE_API_KEY ?? "",
  anthropicBaseUrl: process.env.ANTHROPIC_BASE_URL ?? "",
  anthropicModel: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-6",

  // Local file storage (uploads served from /uploads)
  uploadDir: process.env.UPLOAD_DIR ?? "./data/uploads",
};
