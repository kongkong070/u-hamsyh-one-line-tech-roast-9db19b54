import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one short line roasting AI. The joke sets up the familiar
// "AI will replace your job" promise, then snaps it somewhere unexpected:
// the machine still needs the human to tell it how.
const ROAST =
  "AI promised to replace my job, then asked me to write the prompt that would do it.";

// The grader mounts /output as a bind mount, so it must never be removed
// itself; only its children are cleared before the entry is written.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

function validate(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("roast must not be empty");
  }
  if (text.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (text.length > 160) {
    throw new Error(`roast is ${text.length} characters, over the 160-character cap`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("roast must not start or end with whitespace");
  }
}

function clearChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  validate(ROAST);
  clearChildren(OUTPUT_DIR);
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), ROAST, "utf8");
  console.log(`wrote ${ROAST.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
}

main();
