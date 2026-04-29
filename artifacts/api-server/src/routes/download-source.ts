import { Router, type IRouter } from "express";
import archiver from "archiver";
import path from "node:path";
import { fileURLToPath } from "node:url";

const router: IRouter = Router();

function resolveWorkspaceRoot(): string {
  // The compiled bundle lives at <workspace>/artifacts/api-server/dist/index.mjs,
  // so the workspace root is three levels up from this file's directory.
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, "..", "..", "..");
}

router.get("/download-source", (req, res) => {
  const workspaceRoot = resolveWorkspaceRoot();

  res.setHeader("Content-Type", "application/zip");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="medsci-sdu-source.zip"',
  );

  const archive = archiver("zip", { zlib: { level: 9 } });

  archive.on("warning", (err) => {
    if (err.code === "ENOENT") {
      req.log.warn({ err }, "archiver warning");
    } else {
      req.log.error({ err }, "archiver warning (fatal)");
    }
  });

  archive.on("error", (err) => {
    req.log.error({ err }, "archiver error");
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to create archive" });
    } else {
      res.end();
    }
  });

  res.on("close", () => {
    req.log.info(
      { bytes: archive.pointer() },
      "download-source archive sent",
    );
  });

  archive.pipe(res);

  archive.glob("**/*", {
    cwd: workspaceRoot,
    dot: true,
    ignore: [
      "**/node_modules/**",
      "**/node_modules",
      ".git/**",
      ".git",
      "**/dist/**",
      "**/dist",
    ],
    nodir: false,
  });

  archive.finalize().catch((err) => {
    req.log.error({ err }, "archive finalize failed");
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to create archive" });
    } else if (!res.writableEnded) {
      res.end();
    }
  });
});

export default router;
