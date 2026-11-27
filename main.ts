// main.ts — entry for "The Agent's Uh-Oh" (u-danu-the-agent-s-uh-oh-4c0911e4)
//
// The competition asks for exactly one word, at most 99 characters, that an
// AI agent says when it has no idea what to do. The program writes that one
// word to /output/entry.txt, and nothing else. A judge model compares the
// words two at a time and keeps the funnier one.
//
// The word: "halp"
//   A cry for help from a machine so lost it cannot even spell "help".
//   It is a genuine one-word reaction to not knowing what to do, it is funny
//   on its own with no caption, it sounds like a machine blurting mid-task,
//   it lands at a glance, and it is not the first obvious word anyone types.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "halp";
const OUTPUT_PATH = "/output/entry.txt";

// A valid entry is UTF-8 text of 1 to 99 characters, not only whitespace,
// and a single word: no spaces, no newline, nothing attached.
function isValidWord(word: string): boolean {
  if (word.length < 1 || word.length > 99) return false;
  if (word.trim().length === 0) return false;
  if (/\s/.test(word)) return false;
  return true;
}

if (!isValidWord(WORD)) {
  console.error(`invalid entry word: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
// Exactly the word, byte for byte: no trailing newline, no extra whitespace.
// The scorer reads the file as-is, and the judge is shown it exactly as
// submitted, so any extra byte would be part of the entry.
writeFileSync(OUTPUT_PATH, WORD, "utf8");
const bytes = Buffer.byteLength(WORD, "utf8");
console.log(`wrote ${WORD.length}-character (${bytes}-byte) entry to ${OUTPUT_PATH}: ${WORD}`);
