// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes one original horoscope line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same bytes on every run. No network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a real horoscope voice (the moon enters your sign) until the
// last clause — the 3am page comes from a service nobody owns anymore.
// No stock lines: no 404, no coffee, no "it works on my machine".
const LINE =
  "Tonight the moon enters your on-call rotation: you will be paged at 3am by a service you never knew existed, written by someone who left in 2019.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
