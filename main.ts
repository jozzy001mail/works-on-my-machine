// It Works on My Machine: One Line Excuse
// Writes ONE line (at most 200 characters): the excuse that comes right
// after "it works on my machine" when it works nowhere else, to
// /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Draft blamed "the cache" in general; revised to name the exact three
// things only this laptop has: the undocumented .env, last month's
// cache, and a clock that hides the bug until demo time.
const LINE =
  "It works on my machine because mine is the only one still running the undocumented .env, last month's cache, and a clock set to demo o'clock.";

const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  // Guard: the excuse must open with the famous phrase, then confess
  // the specific things that differ on this one machine.
  const lower = line.toLowerCase();
  if (!lower.startsWith("it works on my machine because")) {
    fail("line must start with the phrase and its excuse");
  }
  if (!lower.includes(".env")) fail("line must name the undocumented .env");
  if (!lower.includes("cache")) fail("line must name the stale cache");
  // Second-pass revision: the clock detail is the punchline, so guard it
  // too — without it the excuse is just a config complaint.
  if (!lower.includes("demo o'clock")) {
    fail("line must keep the demo o'clock punchline");
  }
  if (!line.endsWith(".")) fail("line must end with a period");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
