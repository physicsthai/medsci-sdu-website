import { Router, type IRouter } from "express";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { analyzeSource } from "../lib/video/source";
import { ideate } from "../lib/video/ai";
import { render } from "../lib/video/render";
import {
  createJob,
  getJob,
  getJobFile,
  updateJob,
} from "../lib/video/jobs";
import {
  AnalyzeRequest,
  IdeateRequest,
  RenderRequest,
} from "../lib/video/types";

const router: IRouter = Router();

/** Step 1 — analyse a shared TikTok/YouTube/Facebook link. */
router.post("/video/analyze", async (req, res) => {
  const parsed = AnalyzeRequest.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  try {
    const result = await analyzeSource(parsed.data.url);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "video analyze failed");
    res.status(502).json({ error: "ไม่สามารถวิเคราะห์วิดีโอต้นฉบับได้" });
  }
});

/** Step 2 — regenerate fresh, original content concepts with AI. */
router.post("/video/ideate", async (req, res) => {
  const parsed = IdeateRequest.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  try {
    const result = await ideate(
      parsed.data.source,
      parsed.data.transcript,
      parsed.data.options,
    );
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "video ideate failed");
    res.status(502).json({ error: "สร้างคอนเทนต์ใหม่ไม่สำเร็จ" });
  }
});

/** Step 3 — kick off rendering; returns a job to poll. */
router.post("/video/render", (req, res) => {
  const parsed = RenderRequest.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const job = createJob();
  res.status(202).json(job);

  // Run asynchronously; status is observed via the job endpoint.
  render(job.id, parsed.data.source, parsed.data.variant, parsed.data.options).catch(
    (err) => {
      req.log.error({ err, jobId: job.id }, "render job failed");
      updateJob(job.id, {
        status: "error",
        message: err instanceof Error ? err.message : "render failed",
      });
    },
  );
});

router.get("/video/job/:id", (req, res) => {
  const job = getJob(req.params.id);
  if (!job) {
    res.status(404).json({ error: "ไม่พบงานเรนเดอร์" });
    return;
  }
  res.json(job);
});

router.get("/video/download/:id", async (req, res) => {
  const job = getJob(req.params.id);
  const filePath = getJobFile(req.params.id);
  if (!job || !filePath || job.status !== "done") {
    res.status(404).json({ error: "ยังไม่มีไฟล์ให้ดาวน์โหลด" });
    return;
  }
  try {
    const info = await stat(filePath);
    const name = job.downloadName ?? "output";
    const type = name.endsWith(".mp4") ? "video/mp4" : "application/zip";
    res.setHeader("Content-Type", type);
    res.setHeader("Content-Length", info.size);
    res.setHeader("Content-Disposition", `attachment; filename="${name}"`);
    createReadStream(filePath).pipe(res);
  } catch (err) {
    req.log.error({ err }, "download failed");
    res.status(404).json({ error: "ไฟล์หมดอายุหรือถูกลบแล้ว" });
  }
});

export default router;
