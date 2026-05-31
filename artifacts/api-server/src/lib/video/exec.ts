import { spawn } from "node:child_process";

export interface ExecResult {
  code: number | null;
  stdout: string;
  stderr: string;
}

/**
 * Run an external binary, capturing stdout/stderr. Rejects only when the
 * process cannot be spawned at all (e.g. binary missing) so callers can
 * distinguish "tool not installed" from "tool ran but failed".
 */
export function run(
  command: string,
  args: string[],
  opts: { timeoutMs?: number; cwd?: string } = {},
): Promise<ExecResult> {
  const { timeoutMs = 120_000, cwd } = opts;
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd });
    let stdout = "";
    let stderr = "";
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        child.kill("SIGKILL");
        reject(new Error(`${command} timed out after ${timeoutMs}ms`));
      }
    }, timeoutMs);

    child.stdout.on("data", (d: Buffer) => {
      stdout += d.toString();
    });
    child.stderr.on("data", (d: Buffer) => {
      stderr += d.toString();
    });
    child.on("error", (err) => {
      settled = true;
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      settled = true;
      clearTimeout(timer);
      resolve({ code, stdout, stderr });
    });
  });
}

const availabilityCache = new Map<string, boolean>();

/** Check whether a binary is on PATH (cached for the process lifetime). */
export async function hasBinary(command: string): Promise<boolean> {
  const cached = availabilityCache.get(command);
  if (cached !== undefined) return cached;
  try {
    const result = await run(command, ["--version"], { timeoutMs: 10_000 });
    const ok = result.code === 0 || result.stdout.length > 0;
    availabilityCache.set(command, ok);
    return ok;
  } catch {
    availabilityCache.set(command, false);
    return false;
  }
}
