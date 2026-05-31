import archiver from "archiver";
import { createWriteStream } from "node:fs";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { hasBinary, run } from "./exec";
import { downloadMedia } from "./source";
import { setJobFile, updateJob } from "./jobs";
import type { ContentVariant, IdeateOptions, SourceVideo } from "./types";

const FFMPEG = process.env["FFMPEG_PATH"] || "ffmpeg";

function pad(n: number, width = 2): string {
  return String(Math.floor(n)).padStart(width, "0");
}

/** Format seconds as an SRT timestamp: HH:MM:SS,mmm */
function srtTime(totalSec: number): string {
  const ms = Math.round((totalSec - Math.floor(totalSec)) * 1000);
  const s = Math.floor(totalSec) % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600);
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

/** Build burned-in caption track from the on-screen text of each beat. */
function buildSrt(variant: ContentVariant): string {
  return variant.beats
    .map((beat, i) => {
      const text = beat.onScreenText || beat.voiceover;
      return `${i + 1}\n${srtTime(beat.startSec)} --> ${srtTime(
        beat.endSec,
      )}\n${text}\n`;
    })
    .join("\n");
}

function buildScriptMarkdown(
  source: SourceVideo,
  variant: ContentVariant,
  options: IdeateOptions,
): string {
  const lines: string[] = [
    `# ${variant.title}`,
    ``,
    `> Repurposed from ${source.platform}: ${source.sourceUrl}`,
    ``,
    `**Angle:** ${variant.angle}`,
    `**Hook:** ${variant.hook}`,
    `**Tone:** ${options.tone} · **Language:** ${options.language} · **Target:** ${options.durationTargetSec}s`,
    `**Music mood:** ${variant.musicMood}`,
    ``,
    `## Script (shot by shot)`,
    ``,
  ];
  for (const [i, beat] of variant.beats.entries()) {
    lines.push(
      `### Beat ${i + 1} — ${beat.startSec}s–${beat.endSec}s`,
      `- **Voiceover:** ${beat.voiceover}`,
      `- **On-screen text:** ${beat.onScreenText}`,
      `- **B-roll / visual:** ${beat.broll}`,
      ``,
    );
  }
  lines.push(
    `## Caption`,
    ``,
    variant.caption,
    ``,
    `**CTA:** ${variant.cta}`,
    ``,
    `## Hashtags`,
    ``,
    variant.hashtags.map((h) => `#${h}`).join(" "),
    ``,
  );
  return lines.join("\n");
}

/**
 * Render the chosen concept. We always produce a downloadable "content kit"
 * (script + SRT + hashtags + plan). When yt-dlp + ffmpeg are available we also
 * reframe the source to a 1080x1920 9:16 TikTok-ready MP4 with burned-in
 * captions. The whole run is best-effort: any failure degrades to the kit.
 */
export async function render(
  jobId: string,
  source: SourceVideo,
  variant: ContentVariant,
  options: IdeateOptions,
): Promise<void> {
  updateJob(jobId, { status: "running", progress: 5 });

  const workDir = await mkdtemp(path.join(tmpdir(), "vstudio-render-"));
  const srt = buildSrt(variant);
  const script = buildScriptMarkdown(source, variant, options);
  const srtPath = path.join(workDir, "captions.srt");
  await writeFile(srtPath, srt, "utf8");
  await writeFile(path.join(workDir, "script.md"), script, "utf8");
  await writeFile(
    path.join(workDir, "hashtags.txt"),
    variant.hashtags.map((h) => `#${h}`).join(" "),
    "utf8",
  );
  await writeFile(
    path.join(workDir, "plan.json"),
    JSON.stringify({ source, variant, options }, null, 2),
    "utf8",
  );

  const canRenderVideo =
    (await hasBinary(FFMPEG)) && source.platform !== "unknown";

  if (canRenderVideo) {
    updateJob(jobId, { progress: 20, message: "กำลังดาวน์โหลดวิดีโอต้นฉบับ…" });
    const media = await downloadMedia(source.sourceUrl, workDir).catch(
      () => null,
    );
    if (media) {
      updateJob(jobId, { progress: 55, message: "กำลังเรนเดอร์เป็น 9:16…" });
      const outPath = path.join(workDir, "tiktok-ready.mp4");
      const ok = await reframeToVertical(media, srtPath, outPath);
      if (ok) {
        setJobFile(jobId, outPath);
        updateJob(jobId, {
          status: "done",
          progress: 100,
          kind: "video",
          downloadUrl: `/api/video/download/${jobId}`,
          downloadName: "tiktok-ready.mp4",
          message: "พร้อมโพสต์ลง TikTok แล้ว",
        });
        return;
      }
    }
    updateJob(jobId, {
      progress: 70,
      message: "เรนเดอร์วิดีโอไม่สำเร็จ — สร้างชุดคอนเทนต์ (content kit) แทน",
    });
  }

  // Fallback: bundle the content kit as a zip.
  updateJob(jobId, { progress: 80, message: "กำลังสร้างชุดคอนเทนต์…" });
  const zipPath = path.join(workDir, "content-kit.zip");
  await zipDir(
    [
      path.join(workDir, "script.md"),
      path.join(workDir, "captions.srt"),
      path.join(workDir, "hashtags.txt"),
      path.join(workDir, "plan.json"),
    ],
    zipPath,
  );
  setJobFile(jobId, zipPath);
  updateJob(jobId, {
    status: "done",
    progress: 100,
    kind: "content-kit",
    downloadUrl: `/api/video/download/${jobId}`,
    downloadName: "content-kit.zip",
    message:
      "ดาวน์โหลดชุดคอนเทนต์ (สคริปต์ + คำบรรยาย + แฮชแท็ก) เพื่อตัดต่อและโพสต์ลง TikTok",
  });
}

/** Scale + pad/crop source to 1080x1920 and burn in the caption track. */
async function reframeToVertical(
  input: string,
  srtPath: string,
  output: string,
): Promise<boolean> {
  // Center-crop to 9:16 then scale to 1080x1920, then burn subtitles.
  const escapedSrt = srtPath.replace(/\\/g, "\\\\").replace(/:/g, "\\:");
  const vf = [
    "crop='min(iw,ih*9/16)':'min(ih,iw*16/9)'",
    "scale=1080:1920",
    `subtitles='${escapedSrt}':force_style='Alignment=2,FontSize=16,MarginV=120,PrimaryColour=&H00FFFFFF,OutlineColour=&H80000000,BorderStyle=3'`,
  ].join(",");

  try {
    const result = await run(
      FFMPEG,
      [
        "-y",
        "-i",
        input,
        "-vf",
        vf,
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "23",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-movflags",
        "+faststart",
        output,
      ],
      { timeoutMs: 300_000 },
    );
    return result.code === 0;
  } catch {
    return false;
  }
}

function zipDir(files: string[], outPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const out = createWriteStream(outPath);
    const archive = archiver("zip", { zlib: { level: 9 } });
    out.on("close", () => resolve());
    archive.on("error", reject);
    archive.pipe(out);
    for (const f of files) archive.file(f, { name: path.basename(f) });
    void archive.finalize();
  });
}
