// One line, the way she actually says it at the rice pot.
// The middle of the rice is reserved. That is the whole household law,
// and the penalty for breaking it is a story about the hard years
// that runs long enough for dinner to go cold.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Ambil nasinya dari pinggir. Yang tengah itu jatah Bapak. " +
  "Sekali kamu ambil, dia cerita zaman susah sampai nasinya dingin.";

// The gate wants one line of 1-200 characters, not only whitespace.
// Check that here, in the open, before anything is written: a line
// that fails at home should never reach the grader to fail there.
function checkedLine(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    throw new Error("the line is empty");
  }
  if (trimmed.length > 200) {
    throw new Error(
      `the line is ${trimmed.length} characters, over the 200 cap`,
    );
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("the line must stay on one line");
  }
  return trimmed;
}

const entry = checkedLine(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

// Read it back and compare, so a silent short write cannot pass
// as a finished entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry + "\n") {
  throw new Error("entry.txt does not match the line that was written");
}
console.log(entry);
