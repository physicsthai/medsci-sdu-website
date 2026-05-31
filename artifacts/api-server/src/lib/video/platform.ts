import type { Platform } from "./types";

/**
 * Detect which supported platform a shared link belongs to and normalise it to
 * a canonical URL. We accept the various share/short forms each app produces
 * (e.g. tiktok `vm.tiktok.com`, youtube `youtu.be`, facebook `fb.watch`).
 */
export function detectPlatform(rawUrl: string): Platform {
  let host: string;
  try {
    host = new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "unknown";
  }

  if (host.endsWith("tiktok.com")) return "tiktok";
  if (
    host.endsWith("youtube.com") ||
    host === "youtu.be" ||
    host.endsWith("youtube-nocookie.com")
  ) {
    return "youtube";
  }
  if (
    host.endsWith("facebook.com") ||
    host === "fb.watch" ||
    host.endsWith("fb.com")
  ) {
    return "facebook";
  }
  return "unknown";
}

/** Best-effort extraction of a stable id from a platform URL, for filenames. */
export function extractVideoId(rawUrl: string, platform: Platform): string {
  try {
    const url = new URL(rawUrl);
    if (platform === "youtube") {
      if (url.hostname.includes("youtu.be")) {
        return url.pathname.slice(1) || "video";
      }
      return url.searchParams.get("v") ?? "video";
    }
    if (platform === "tiktok") {
      const match = url.pathname.match(/\/video\/(\d+)/);
      if (match?.[1]) return match[1];
    }
    // Fall back to the last meaningful path segment.
    const segments = url.pathname.split("/").filter(Boolean);
    return segments[segments.length - 1] ?? "video";
  } catch {
    return "video";
  }
}

export function isSupported(platform: Platform): boolean {
  return platform !== "unknown";
}
