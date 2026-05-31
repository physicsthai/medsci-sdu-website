import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { detectPlatform, extractVideoId } from "./platform";
import { hasBinary, run } from "./exec";
import type { AnalyzeResponse, SourceVideo } from "./types";

const YT_DLP = process.env["YT_DLP_PATH"] || "yt-dlp";

interface YtDlpInfo {
  id?: string;
  title?: string;
  uploader?: string;
  channel?: string;
  duration?: number;
  thumbnail?: string;
  description?: string;
  webpage_url?: string;
}

/** Strip VTT/SRT cue formatting down to readable transcript text. */
function cleanSubtitles(raw: string): string {
  const lines = raw.split(/\r?\n/);
  const out: string[] = [];
  let prev = "";
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed === "WEBVTT") continue;
    if (/^\d+$/.test(trimmed)) continue; // SRT cue index
    if (trimmed.includes("-->")) continue; // timing line
    if (/^(Kind|Language):/i.test(trimmed)) continue;
    // Drop inline tags like <00:00:01.000> and <c> styling.
    const text = trimmed
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!text || text === prev) continue;
    out.push(text);
    prev = text;
  }
  return out.join(" ");
}

/**
 * Analyse a shared video link: detect the platform, pull metadata, and try to
 * extract a transcript (auto-captions preferred, description as a fallback).
 *
 * Requires `yt-dlp` on PATH at runtime. When it is unavailable we still return
 * a useful response derived from the URL so the studio remains demonstrable.
 */
export async function analyzeSource(url: string): Promise<AnalyzeResponse> {
  const platform = detectPlatform(url);
  const id = extractVideoId(url, platform);

  const toolingAvailable = await hasBinary(YT_DLP);

  if (!toolingAvailable) {
    const source: SourceVideo = {
      platform,
      sourceUrl: url,
      id,
      title: `วิดีโอจาก ${platform}`,
      author: null,
      durationSec: null,
      thumbnail: null,
      description: null,
    };
    return {
      source,
      transcript: null,
      transcriptSource: "none",
      toolingAvailable: false,
      notice:
        "ไม่พบ yt-dlp บนเซิร์ฟเวอร์ จึงดึงข้อมูลต้นฉบับไม่ได้ — กรุณาวางสคริปต์/คำบรรยายเองเพื่อให้ AI สร้างคอนเทนต์ใหม่",
    };
  }

  // 1. Fetch metadata as JSON (no media download).
  const info = await run(YT_DLP, [
    "--dump-single-json",
    "--no-warnings",
    "--no-playlist",
    url,
  ]);

  let parsed: YtDlpInfo = {};
  if (info.code === 0 && info.stdout.trim()) {
    try {
      parsed = JSON.parse(info.stdout) as YtDlpInfo;
    } catch {
      parsed = {};
    }
  }

  const source: SourceVideo = {
    platform,
    sourceUrl: parsed.webpage_url ?? url,
    id: parsed.id ?? id,
    title: parsed.title ?? `วิดีโอจาก ${platform}`,
    author: parsed.uploader ?? parsed.channel ?? null,
    durationSec: typeof parsed.duration === "number" ? parsed.duration : null,
    thumbnail: parsed.thumbnail ?? null,
    description: parsed.description ?? null,
  };

  // 2. Try to grab auto-generated captions for a real transcript.
  const transcript = await fetchTranscript(url);
  if (transcript) {
    return {
      source,
      transcript,
      transcriptSource: "captions",
      toolingAvailable: true,
      notice: null,
    };
  }

  // 3. Fall back to the description text if present.
  if (source.description && source.description.trim().length > 40) {
    return {
      source,
      transcript: source.description,
      transcriptSource: "description",
      toolingAvailable: true,
      notice:
        "ไม่พบคำบรรยาย (captions) จึงใช้คำอธิบายวิดีโอเป็นโครงเนื้อหาแทน",
    };
  }

  return {
    source,
    transcript: null,
    transcriptSource: "none",
    toolingAvailable: true,
    notice:
      "วิดีโอนี้ไม่มีคำบรรยายอัตโนมัติ — คุณสามารถวางสคริปต์เองเพื่อผลลัพธ์ที่ดีขึ้น",
  };
}

async function fetchTranscript(url: string): Promise<string | null> {
  let dir: string | null = null;
  try {
    dir = await mkdtemp(path.join(tmpdir(), "vstudio-subs-"));
    const result = await run(
      YT_DLP,
      [
        "--skip-download",
        "--write-auto-subs",
        "--write-subs",
        "--sub-langs",
        "th,en,en-US,en-orig",
        "--sub-format",
        "vtt",
        "--no-warnings",
        "--no-playlist",
        "-o",
        path.join(dir, "%(id)s.%(ext)s"),
        url,
      ],
      { timeoutMs: 90_000 },
    );
    if (result.code !== 0) return null;

    const files = await readdir(dir);
    const subFile = files.find((f) => f.endsWith(".vtt") || f.endsWith(".srt"));
    if (!subFile) return null;

    const raw = await readFile(path.join(dir, subFile), "utf8");
    const cleaned = cleanSubtitles(raw);
    return cleaned.length > 0 ? cleaned : null;
  } catch {
    return null;
  } finally {
    if (dir) await rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

/**
 * Download the source media to a file, returning its path. Used by the
 * renderer when ffmpeg-based reframing is available. Caller owns cleanup.
 */
export async function downloadMedia(
  url: string,
  destDir: string,
): Promise<string | null> {
  if (!(await hasBinary(YT_DLP))) return null;
  const out = path.join(destDir, "source.%(ext)s");
  const result = await run(
    YT_DLP,
    [
      "-f",
      "mp4/best",
      "--no-warnings",
      "--no-playlist",
      "-o",
      out,
      url,
    ],
    { timeoutMs: 300_000 },
  );
  if (result.code !== 0) return null;
  const files = await readdir(destDir);
  const media = files.find((f) => f.startsWith("source."));
  return media ? path.join(destDir, media) : null;
}
