import { mkdirSync, writeFileSync } from "node:fs";

// Final boss name for "Name the Final Boss"
// (u-shino-name-the-final-boss-bba81f6d).
// Chosen after comparing 4 candidates (see README.md):
// "The Last Silence" — epic when spoken aloud, easy to remember,
// fits the last encounter, and fresh: no familiar fantasy name parts.
const BOSS_NAME = "The Last Silence";

// Self-check against the kit's gate: entry.txt must be UTF-8 text of
// 1 to 60 characters, and the judge wants one to three words.
const wordCount = BOSS_NAME.trim().split(/\s+/).length;
if (BOSS_NAME.length < 1 || BOSS_NAME.length > 60 || wordCount < 1 || wordCount > 3) {
  throw new Error(`Boss name fails the gate: ${BOSS_NAME.length} chars, ${wordCount} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
