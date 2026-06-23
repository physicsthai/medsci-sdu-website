import { defineConfig } from "drizzle-kit";

const raw = (process.env.DATABASE_URL ?? "file:./data/nutraforge.db").replace(/^file:/i, "");

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: raw,
  },
});
