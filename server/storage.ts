// Local filesystem storage helpers (standalone replacement for the Manus
// storage proxy). Files are written under ENV.uploadDir and served by Express
// from the `/uploads` route (see server/_core/index.ts).

import { existsSync, mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { ENV } from "./_core/env";

function normalizeKey(relKey: string): string {
  // Strip leading slashes and any path traversal segments.
  return relKey
    .replace(/^\/+/, "")
    .split("/")
    .filter(seg => seg && seg !== "." && seg !== "..")
    .join("/");
}

function uploadRoot(): string {
  return resolve(process.cwd(), ENV.uploadDir);
}

function publicUrl(key: string): string {
  return `/uploads/${key}`;
}

export async function storagePut(
  relKey: string,
  data: Buffer | Uint8Array | string,
  _contentType = "application/octet-stream"
): Promise<{ key: string; url: string }> {
  const key = normalizeKey(relKey);
  const absPath = join(uploadRoot(), key);
  const dir = dirname(absPath);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  const buffer =
    typeof data === "string" ? Buffer.from(data) : Buffer.from(data as Uint8Array);
  await writeFile(absPath, buffer);

  return { key, url: publicUrl(key) };
}

export async function storageGet(
  relKey: string
): Promise<{ key: string; url: string }> {
  const key = normalizeKey(relKey);
  return { key, url: publicUrl(key) };
}
