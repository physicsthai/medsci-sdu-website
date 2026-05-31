import { randomUUID } from "node:crypto";
import {
  ContentVariant,
  type IdeateOptions,
  type IdeateResponse,
  type SourceVideo,
} from "./types";
import { z } from "zod";

const ANTHROPIC_API_KEY = process.env["ANTHROPIC_API_KEY"];
const MODEL = process.env["VIDEO_AI_MODEL"] || "claude-sonnet-4-6";
const ANTHROPIC_VERSION = "2023-06-01";

/**
 * The model returns an array of variants matching this shape. We validate it
 * before trusting it, then attach generated ids.
 */
const ModelVariant = ContentVariant.omit({ id: true });
const ModelOutput = z.object({ variants: z.array(ModelVariant).min(1) });

const SYSTEM_PROMPT = `You are a senior short-form video producer for TikTok. You take an EXISTING video's transcript/outline and produce BRAND-NEW, original short-form concepts that follow the same topic and structure but are NOT a copy — they must be more creative, more engaging, and hook viewers harder than the original.

Rules:
- Never reproduce the source wording verbatim. Reframe the idea with a fresh angle, original phrasing, and a stronger hook.
- Optimise for TikTok: a scroll-stopping hook in the first 2 seconds, tight pacing, a clear payoff, and a call to action.
- Respect the requested language, tone, target audience and total duration.
- Split the script into beats with start/end seconds that sum to roughly the target duration. Each beat needs voiceover, punchy on-screen text, and a concrete b-roll/visual suggestion.
- Provide a catchy title, an engaging caption, a CTA, a music mood, and 5-10 relevant hashtags (no leading #, no spaces).
- Output STRICT JSON only, matching the schema. No markdown, no commentary.`;

function buildUserPrompt(
  source: SourceVideo,
  transcript: string | null,
  options: IdeateOptions,
): string {
  const langLabel = options.language === "th" ? "Thai (ภาษาไทย)" : "English";
  return [
    `Source platform: ${source.platform}`,
    `Source title: ${source.title}`,
    source.author ? `Source author: ${source.author}` : null,
    `Original transcript / outline:\n"""${
      transcript?.slice(0, 6000) || "(no transcript available — infer the topic from the title)"
    }"""`,
    ``,
    `Produce ${options.variantCount} distinct concept(s).`,
    `Output language: ${langLabel}.`,
    `Tone: ${options.tone}.`,
    `Target audience: ${options.audience}.`,
    `Total target duration: ${options.durationTargetSec} seconds.`,
    ``,
    `Return JSON of the form:`,
    `{"variants":[{"angle":"...","hook":"...","title":"...","caption":"...","cta":"...","musicMood":"...","hashtags":["..."],"beats":[{"startSec":0,"endSec":3,"voiceover":"...","onScreenText":"...","broll":"..."}]}]}`,
  ]
    .filter(Boolean)
    .join("\n");
}

interface AnthropicResponse {
  content?: Array<{ type: string; text?: string }>;
}

/** Pull the first text block and strip any accidental markdown code fences. */
function extractJson(data: AnthropicResponse): string {
  const text =
    data.content?.find((b) => b.type === "text" && b.text)?.text ?? "";
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  return (fenced?.[1] ?? text).trim();
}

export async function ideate(
  source: SourceVideo,
  transcript: string | null,
  options: IdeateOptions,
): Promise<IdeateResponse> {
  if (!ANTHROPIC_API_KEY) {
    return {
      variants: fallbackVariants(source, transcript, options),
      generatedBy: "fallback",
      notice:
        "ยังไม่ได้ตั้งค่า ANTHROPIC_API_KEY — แสดงตัวอย่างโครงคอนเทนต์จากเทมเพลต ตั้งค่า key เพื่อให้ AI สร้างให้จริง",
    };
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": ANTHROPIC_VERSION,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 4096,
        system: [
          {
            type: "text",
            text: SYSTEM_PROMPT,
            // Cache the static system prompt across requests to cut cost/latency.
            cache_control: { type: "ephemeral" },
          },
        ],
        messages: [
          { role: "user", content: buildUserPrompt(source, transcript, options) },
        ],
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      throw new Error(`Anthropic API ${res.status}: ${detail.slice(0, 300)}`);
    }

    const data = (await res.json()) as AnthropicResponse;
    const parsed = ModelOutput.parse(JSON.parse(extractJson(data)));
    return {
      variants: parsed.variants.map((v) => ({ ...v, id: randomUUID() })),
      generatedBy: "claude",
      notice: null,
    };
  } catch (err) {
    return {
      variants: fallbackVariants(source, transcript, options),
      generatedBy: "fallback",
      notice: `สร้างด้วย AI ไม่สำเร็จ (${
        err instanceof Error ? err.message : "unknown error"
      }) — แสดงโครงจากเทมเพลตแทน`,
    };
  }
}

/**
 * Deterministic template used when no API key is configured or the call fails,
 * so the studio always returns a structured, editable starting point.
 */
function fallbackVariants(
  source: SourceVideo,
  transcript: string | null,
  options: IdeateOptions,
): ContentVariant[] {
  const topic = source.title.replace(/วิดีโอจาก \w+/, "หัวข้อนี้");
  const gist =
    transcript?.slice(0, 140).replace(/\s+/g, " ").trim() || topic;
  const total = options.durationTargetSec;
  const angles =
    options.language === "th"
      ? ["มุมเล่าใหม่: 3 ข้อที่คนมองข้าม", "มุมดราม่า: เริ่มจากความผิดพลาด"]
      : ["Fresh angle: 3 things people miss", "Drama angle: start from the mistake"];

  return angles.slice(0, options.variantCount).map((angle, i) => {
    const seg = Math.max(3, Math.round(total / 4));
    return {
      id: randomUUID(),
      angle,
      hook:
        options.language === "th"
          ? `หยุดเลื่อนก่อน! เรื่อง ${topic} ที่ไม่มีใครบอกคุณ`
          : `Stop scrolling — the truth about ${topic}`,
      title:
        options.language === "th"
          ? `${topic} แบบที่คุณไม่เคยรู้ #${i + 1}`
          : `${topic} like never before #${i + 1}`,
      caption:
        options.language === "th"
          ? `สรุปจาก ${topic} ในเวอร์ชันที่เข้าใจง่ายและสนุกกว่าเดิม 🔥`
          : `A fresher, clearer take on ${topic} 🔥`,
      cta:
        options.language === "th"
          ? "กดติดตามไว้ เดี๋ยวมีต่อ!"
          : "Follow for part 2!",
      musicMood: options.tone === "energetic" ? "upbeat / trending" : "chill / ambient",
      hashtags: ["fyp", "viral", "tiktokuni", source.platform, "contentcreator"],
      beats: [
        {
          startSec: 0,
          endSec: seg,
          voiceover:
            options.language === "th"
              ? `เปิดด้วยคำถามที่กระตุกใจเกี่ยวกับ ${topic}`
              : `Open with a provocative question about ${topic}`,
          onScreenText: options.language === "th" ? "อย่าเพิ่งเลื่อนผ่าน!" : "Wait for it…",
          broll: "Close-up reaction / bold text on screen",
        },
        {
          startSec: seg,
          endSec: seg * 2,
          voiceover: `Point 1 — ${gist}`,
          onScreenText: options.language === "th" ? "ข้อที่ 1" : "Point 1",
          broll: "Supporting clip / kinetic captions",
        },
        {
          startSec: seg * 2,
          endSec: seg * 3,
          voiceover:
            options.language === "th"
              ? "ขยายความด้วยตัวอย่างที่เห็นภาพ"
              : "Expand with a vivid example",
          onScreenText: options.language === "th" ? "ข้อที่ 2" : "Point 2",
          broll: "B-roll montage",
        },
        {
          startSec: seg * 3,
          endSec: total,
          voiceover:
            options.language === "th"
              ? "ปิดท้ายด้วยข้อสรุปและคำเชิญชวนให้ติดตาม"
              : "Close with the payoff and a CTA",
          onScreenText: options.language === "th" ? "กดติดตาม!" : "Follow!",
          broll: "Creator to camera / logo sting",
        },
      ],
    };
  });
}
