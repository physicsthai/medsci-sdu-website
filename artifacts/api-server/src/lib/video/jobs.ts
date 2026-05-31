import { randomUUID } from "node:crypto";
import type { RenderJob } from "./types";

interface JobEntry {
  job: RenderJob;
  /** Absolute path to the produced artifact on disk, once ready. */
  filePath: string | null;
  createdAt: number;
}

const JOB_TTL_MS = 60 * 60 * 1000; // 1 hour
const jobs = new Map<string, JobEntry>();

export function createJob(): RenderJob {
  const id = randomUUID();
  const job: RenderJob = {
    id,
    status: "queued",
    progress: 0,
    kind: null,
    message: null,
    downloadUrl: null,
    downloadName: null,
  };
  jobs.set(id, { job, filePath: null, createdAt: Date.now() });
  pruneExpired();
  return job;
}

export function updateJob(id: string, patch: Partial<RenderJob>): void {
  const entry = jobs.get(id);
  if (!entry) return;
  entry.job = { ...entry.job, ...patch };
}

export function setJobFile(id: string, filePath: string): void {
  const entry = jobs.get(id);
  if (entry) entry.filePath = filePath;
}

export function getJob(id: string): RenderJob | null {
  return jobs.get(id)?.job ?? null;
}

export function getJobFile(id: string): string | null {
  return jobs.get(id)?.filePath ?? null;
}

function pruneExpired(): void {
  const now = Date.now();
  for (const [id, entry] of jobs) {
    if (now - entry.createdAt > JOB_TTL_MS) jobs.delete(id);
  }
}
