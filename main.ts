// main.ts — "The Easiest Bounty in the World"
// (competition u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
//
// Winning word: "cleave" (candidate C24, tournament champion).
//
// Why this word wins, per the judge brief (criteria in order):
//   1. Exactly one word — "cleave" is a single real English word, letters only.
//   2. Lands in one breath — it makes the reader think: one word that means
//      its own opposite. You read it, you split something apart, and then the
//      word clings to you. Surprise + strangeness in six letters.
//   3. Carries charge — it is not filler. It names the sharpest human
//      tension there is: holding on vs. letting go.
//   4. Fresh — the field will be full of love, hope, serendipity, petrichor.
//      Nobody's first reach is a contronym. "Cleave" is not a list word.
//   5. Stands alone — even a reader who does not know the contronym feels
//      it: the sound is a clean cut, and the word is complete by itself.
//
// Hooks (the two the 8-rule gate demands):
//   (a) Double meaning — "cleave" means BOTH to split apart AND to cling to.
//       The word reframes itself: first reading "cut", second reading "hold".
//   (b) Sound matches meaning — the hard "cl-" onset and clean single
//       syllable sound like a blade going through something.
// Tournament path: R1 beat "love" (C4) → R2 beat "susurrus" (C2) →
// QF beat "quixotic" (C2/C5) → SF beat "petrichor" (C4) →
// Final beat "defenestration" (C2/C4/C5). Full bracket: SCREENING.md.
//
// Deterministic: no network, no clock, no randomness, no reads outside this
// file. The word is a const; the same bytes are written on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate C24 — tournament champion.
const WORD = "cleave";

function fail(message: string): never {
  throw new Error(`entry check failed: ${message}`);
}

function main(): void {
  // --- Self-checks, run BEFORE writing anything. ---

  // Exactly one word: letters only, no spaces, no punctuation, no digits.
  if (!/^[A-Za-z]+$/.test(WORD)) {
    fail("word is not exactly one alphabetic word");
  }

  // Gate: 1-280 characters, not only whitespace.
  if (WORD.length < 1 || WORD.length > 280) {
    fail(`word length ${WORD.length} outside 1-280`);
  }
  if (WORD.trim().length === 0) {
    fail("word is only whitespace");
  }

  // No hidden whitespace or control characters anywhere in the word.
  if (/\s/.test(WORD)) {
    fail("word contains whitespace");
  }

  // UTF-8 round-trip identical: what we write is what the judge reads.
  const encoded = Buffer.from(WORD, "utf8");
  if (encoded.toString("utf8") !== WORD) {
    fail("word is not UTF-8 round-trip identical");
  }
  // Byte length must equal character length for a plain ASCII word, so the
  // file the gate measures is exactly the word and nothing else.
  if (encoded.length !== WORD.length) {
    fail("word byte length differs from character length");
  }

  // --- Write the entry: the word ONLY. No trailing newline, no spaces. ---
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, encoded);

  // --- Read-back check: disk bytes must equal the word, byte for byte. ---
  const onDisk = readFileSync(outPath);
  if (!onDisk.equals(encoded)) {
    fail("read-back bytes differ from the word");
  }
  // File size must be exactly the word's byte length: no trailing newline,
  // no BOM, no padding the gate could read as extra content.
  if (onDisk.length !== encoded.length) {
    fail(`entry file is ${onDisk.length} bytes, word is ${encoded.length}`);
  }
  // The last byte must be the word's last letter, never a newline or space.
  const lastByte = onDisk[onDisk.length - 1];
  if (lastByte === 0x0a || lastByte === 0x0d || lastByte === 0x20) {
    fail("entry file ends with newline or space");
  }

  console.log(`wrote ${outPath}: ${WORD}`);
}

main();
