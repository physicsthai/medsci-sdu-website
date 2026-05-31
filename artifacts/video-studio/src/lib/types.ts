// Client-side mirror of the API contract in
// artifacts/api-server/src/lib/video/types.ts

export type Platform = "tiktok" | "youtube" | "facebook" | "unknown";

export interface SourceVideo {
  platform: Platform;
  sourceUrl: string;
  id: string;
  title: string;
  author: string | null;
  durationSec: number | null;
  thumbnail: string | null;
  description: string | null;
}

export interface AnalyzeResponse {
  source: SourceVideo;
  transcript: string | null;
  transcriptSource: "captions" | "description" | "none";
  toolingAvailable: boolean;
  notice: string | null;
}

export type Language = "th" | "en";
export type Tone =
  | "energetic"
  | "educational"
  | "storytelling"
  | "funny"
  | "inspirational";

export interface IdeateOptions {
  language: Language;
  tone: Tone;
  audience: string;
  durationTargetSec: number;
  variantCount: number;
}

export interface ScriptBeat {
  startSec: number;
  endSec: number;
  voiceover: string;
  onScreenText: string;
  broll: string;
}

export interface ContentVariant {
  id: string;
  angle: string;
  hook: string;
  title: string;
  caption: string;
  cta: string;
  hashtags: string[];
  musicMood: string;
  beats: ScriptBeat[];
}

export interface IdeateResponse {
  variants: ContentVariant[];
  generatedBy: "claude" | "fallback";
  notice: string | null;
}

export type JobStatus = "queued" | "running" | "done" | "error";

export interface RenderJob {
  id: string;
  status: JobStatus;
  progress: number;
  kind: "video" | "content-kit" | null;
  message: string | null;
  downloadUrl: string | null;
  downloadName: string | null;
}
