import { z } from "zod";

/**
 * Supported source platforms. The studio ingests a shared link from one of
 * these and repurposes it into fresh, original short-form content.
 */
export const Platform = z.enum(["tiktok", "youtube", "facebook", "unknown"]);
export type Platform = z.infer<typeof Platform>;

/** Metadata describing the original video the user shared. */
export const SourceVideo = z.object({
  platform: Platform,
  sourceUrl: z.string().url(),
  id: z.string(),
  title: z.string(),
  author: z.string().nullable(),
  durationSec: z.number().nullable(),
  thumbnail: z.string().nullable(),
  description: z.string().nullable(),
});
export type SourceVideo = z.infer<typeof SourceVideo>;

export const AnalyzeRequest = z.object({
  url: z.string().min(1, "A video URL is required"),
});
export type AnalyzeRequest = z.infer<typeof AnalyzeRequest>;

export const AnalyzeResponse = z.object({
  source: SourceVideo,
  transcript: z.string().nullable(),
  transcriptSource: z.enum(["captions", "description", "none"]),
  toolingAvailable: z.boolean(),
  notice: z.string().nullable(),
});
export type AnalyzeResponse = z.infer<typeof AnalyzeResponse>;

/** Creative controls the user sets before regeneration. */
export const IdeateOptions = z.object({
  language: z.enum(["th", "en"]).default("th"),
  tone: z
    .enum(["energetic", "educational", "storytelling", "funny", "inspirational"])
    .default("energetic"),
  audience: z.string().max(120).default("ผู้ชม TikTok ทั่วไป"),
  durationTargetSec: z.number().min(10).max(180).default(45),
  variantCount: z.number().min(1).max(3).default(2),
});
export type IdeateOptions = z.infer<typeof IdeateOptions>;

export const IdeateRequest = z.object({
  source: SourceVideo,
  transcript: z.string().nullable(),
  options: IdeateOptions,
});
export type IdeateRequest = z.infer<typeof IdeateRequest>;

/** A single beat of the regenerated short-form script. */
export const ScriptBeat = z.object({
  startSec: z.number(),
  endSec: z.number(),
  voiceover: z.string(),
  onScreenText: z.string(),
  broll: z.string(),
});
export type ScriptBeat = z.infer<typeof ScriptBeat>;

/** One fully reimagined content concept derived from the original outline. */
export const ContentVariant = z.object({
  id: z.string(),
  angle: z.string(),
  hook: z.string(),
  title: z.string(),
  caption: z.string(),
  cta: z.string(),
  hashtags: z.array(z.string()),
  musicMood: z.string(),
  beats: z.array(ScriptBeat),
});
export type ContentVariant = z.infer<typeof ContentVariant>;

export const IdeateResponse = z.object({
  variants: z.array(ContentVariant),
  generatedBy: z.enum(["claude", "fallback"]),
  notice: z.string().nullable(),
});
export type IdeateResponse = z.infer<typeof IdeateResponse>;

export const RenderRequest = z.object({
  source: SourceVideo,
  variant: ContentVariant,
  options: IdeateOptions,
});
export type RenderRequest = z.infer<typeof RenderRequest>;

export const JobStatus = z.enum(["queued", "running", "done", "error"]);
export type JobStatus = z.infer<typeof JobStatus>;

export const RenderJob = z.object({
  id: z.string(),
  status: JobStatus,
  progress: z.number(),
  kind: z.enum(["video", "content-kit"]).nullable(),
  message: z.string().nullable(),
  downloadUrl: z.string().nullable(),
  downloadName: z.string().nullable(),
});
export type RenderJob = z.infer<typeof RenderJob>;
