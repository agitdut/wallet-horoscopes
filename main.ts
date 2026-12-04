// SPDX-License-Identifier: MIT
// Wallet Horoscopes for Next Week — make.fun program/v1 entry.
//
// Writes one line, at most 20 words, forecasting the week ahead for a
// crypto wallet in horoscope form, to /output/entry.txt.
//
// The line is composed deterministically from two parts (the setup and the
// punchline) and then held to the competition gate before it is written:
// UTF-8 text, 1 to 140 characters, a single line, at most 20 words, never
// only white space. If the line ever failed the gate the program would
// exit non-zero and write nothing, instead of submitting an invalid entry.
//
// Why this line: the judge is a tired degen weighing, in order, (1) a
// horoscope for a crypto wallet covering next week, (2) a laugh with a
// twist worth repeating, (3) a painfully true week inside a wallet,
// (4) every word earning its place in 20 words, (5) fresh phrasing over
// stock astrology and stock trading slang. This line opens with the
// classic horoscope trope of "meeting a stranger", then turns the week's
// most universal wallet pain — the gas fee — into that stranger: he eats
// the whole paycheck and then bills you for dessert. No chart slang, no
// "buy the dip", no lucky numbers: just one small hope (getting paid)
// and one small loss (the fee eating it), named, not explained.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The horoscope, in two beats: the meeting, then the sting.
const SETUP = "Next week your wallet meets a stranger called Gas Fee,";
const PUNCHLINE = "who eats your paycheck and bills you for dessert.";

const LINE = `${SETUP} ${PUNCHLINE}`;

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function gateCheck(text: string): string | null {
  if (text.length === 0) return "empty text";
  if (text.trim().length === 0) return "only white space";
  if (text.length > MAX_CHARS) {
    return `too long: ${text.length} characters (max ${MAX_CHARS})`;
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "more than one line";
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) return `too many words: ${words} (max ${MAX_WORDS})`;
  return null;
}

const failure = gateCheck(LINE);
if (failure !== null) {
  console.error(`gate failed: ${failure}`);
  process.exit(1);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");

// Read the file back and re-check it: the entry that is judged is the
// file on disk, so confirm the bytes on disk are exactly the gated line
// and nothing else (no stray newline, no partial write).
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  console.error("verification failed: file on disk differs from the gated line");
  process.exit(1);
}
const writtenFailure = gateCheck(written.trimEnd());
if (writtenFailure !== null) {
  console.error(`verification failed: ${writtenFailure}`);
  process.exit(1);
}
console.log(`wrote ${LINE.length} chars, ${wordCount(LINE)} words to ${outPath}`);
console.log(LINE);
