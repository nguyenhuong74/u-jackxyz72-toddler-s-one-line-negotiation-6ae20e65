// Toddler's One-Line Negotiation — make.fun bounty entry
//
// Five original candidate lines I wrote:
// 1. "Deal: I eat three peas, you read three stories, we both win big."
// 2. "Mommy, veggies make my tummy sad, but cookies make it brave for bed."
// 3. "I'm not tired, my eyes are just practicing sleeping while you read again."
// 4. "Five more minutes is tiny, you won't even notice, pleeease?"
// 5. "Final offer: one more story, then I sleep super fast, no wiggling."
//
// Self-review — why candidate 3 wins:
// - Toddler voice: simple words, flawed logic ("practicing sleeping"),
//   and the classic denial of being tired that every parent recognises.
// - One-read joke: the contradiction lands instantly — eyes closed,
//   insisting it is practice, while quietly demanding another story.
// - Freshness: candidates 1 and 5 lean on adult deal-making phrasing
//   ("final offer", "we both win") that judges will see many times;
//   candidate 2 is cute but the cookie logic is familiar, and
//   candidate 4 is a generic plea with no twist. Candidate 3 negotiates
//   without sounding like a tiny lawyer — the bargain is hidden inside
//   the excuse, which is exactly how a toddler negotiates.
// - One line: a single sentence, well under the 120-character limit,
//   no links, account names, or personal details.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm not tired, my eyes are just practicing sleeping while you read again.";

// Validate: exactly one line, 1–120 characters, no URLs or account names.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line (no newline characters).");
}
if (/https?:\/\//i.test(LINE) || /\bwww\./i.test(LINE)) {
  throw new Error("Entry must not contain a URL (http://, https://, or www.).");
}
if (/@[A-Za-z0-9_]+/.test(LINE)) {
  throw new Error("Entry must not contain an @account-name.");
}
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`Entry must be 1-120 characters, got ${charCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`Characters: ${charCount}/120`);
