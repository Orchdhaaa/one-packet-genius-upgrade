// One Packet, One Genius Upgrade — make.fun program/v1 entry.
//
// Writes one vivid sentence (1-180 characters) naming the single best
// real-world upgrade for a packet of instant noodles to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Bloom the flavor sachet in foaming brown butter until it smells of toasted hazelnuts, then simmer the noodles in that nutty, golden broth.";

const MAX_CHARS = 180;

function validateEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  if (/\r|\n/.test(trimmed)) {
    throw new Error("entry must be a single sentence on one line");
  }
  return trimmed;
}

function main(): void {
  const text = validateEntry(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
