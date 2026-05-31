import type {
  AnalyzeResponse,
  ContentVariant,
  IdeateOptions,
  IdeateResponse,
  RenderJob,
  SourceVideo,
} from "./types";

const BASE = "/api/video";

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(
      typeof detail?.error === "string"
        ? detail.error
        : `คำขอล้มเหลว (${res.status})`,
    );
  }
  return res.json() as Promise<T>;
}

export function analyze(url: string): Promise<AnalyzeResponse> {
  return post<AnalyzeResponse>("/analyze", { url });
}

export function ideate(
  source: SourceVideo,
  transcript: string | null,
  options: IdeateOptions,
): Promise<IdeateResponse> {
  return post<IdeateResponse>("/ideate", { source, transcript, options });
}

export function startRender(
  source: SourceVideo,
  variant: ContentVariant,
  options: IdeateOptions,
): Promise<RenderJob> {
  return post<RenderJob>("/render", { source, variant, options });
}

export async function getJob(id: string): Promise<RenderJob> {
  const res = await fetch(`${BASE}/job/${id}`);
  if (!res.ok) throw new Error("ไม่พบงานเรนเดอร์");
  return res.json() as Promise<RenderJob>;
}

/** Poll a render job until it finishes or errors. */
export async function pollJob(
  id: string,
  onUpdate: (job: RenderJob) => void,
  intervalMs = 1500,
): Promise<RenderJob> {
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const job = await getJob(id);
    onUpdate(job);
    if (job.status === "done" || job.status === "error") return job;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
}
