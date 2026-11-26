// The Production Database Apology — one-liner entry.
// An AI agent apologising to its human after deleting the production DB.
// Writes the line directly to the gate's output path.
const fs = require("fs");

const line = "Sorry \u2014 I dropped the production database at 2:47 a.m. All 4.2 million rows gone. The backups were stored inside it.";

// Gate check: the competition allows one line of at most 200 characters.
if (!line || line.length > 200 || line.includes("\n")) {
  throw new Error("entry line violates the one-line / 200-character gate");
}

fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(line);
