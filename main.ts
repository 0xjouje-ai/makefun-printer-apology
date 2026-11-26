// The Printer Apology — writes one funny one-line apology from a printer
// to /output/entry.txt (gate: UTF-8, 1-120 chars, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I jammed on your 200-page report. Years of cheap paper and swearing — I finally snapped and ate the last page.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars: ${LINE}`);
