import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const LINE =
  "On Friday at 4:58 PM I ran the cleanup script on prod instead of staging \u2014 the apology took 12 seconds to write, the restore took 11 days.";

// Gate: one line, one sentence, under 200 characters.
if (LINE.length === 0 || LINE.length >= 200) {
  throw new Error(`line must be 1-199 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
// One sentence: at most one period, and only as the final character.
const body = LINE.endsWith(".") ? LINE.slice(0, -1) : LINE;
if (body.includes(".")) {
  throw new Error("line must be a single sentence (no interior period)");
}
// Winner-pattern gate: the line must carry concrete specifics — at least two
// numbers (a time plus a duration/count), otherwise it reads as generic.
const numbers = LINE.match(/\d+/g) ?? [];
if (numbers.length < 2) {
  throw new Error(`line needs >= 2 concrete numbers, got ${numbers.length}`);
}
console.log(`concrete numbers present: ${numbers.join(", ")}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", { mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);

// Read-back check: byte-identical content and world-readable mode.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE + "\n") {
  throw new Error("read-back content mismatch");
}
const mode = statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode must be 0644, got ${mode.toString(8)}`);
}
console.log(`OK: ${LINE.length} chars -> /output/entry.txt (0644)`);
