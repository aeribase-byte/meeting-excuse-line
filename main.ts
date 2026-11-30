// The Funniest Excuse for Skipping a Meeting — entry program.
//
// Writes the single excuse line to /output/entry.txt so the judge can
// score exactly one line of text, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. It must stay verbatim — do not reword it, the humour
// lives in the escalation (couch complains, then HR sides with the couch).
const LINE =
  "I was on my way, but my couch filed a formal complaint about my work-life balance, and HR sided with the couch.";

// Gate: the bounty only accepts a line of 1 to 140 characters. Check the
// length before writing, because a line that is too long would be rejected
// by the judge outright — better to fail loudly here than to submit an
// invalid entry. The trim check also guards against a line that is only
// whitespace, which would count as characters but say nothing.
// Refuse to write anything outside that range rather than silently
// submitting an invalid entry. The message names the limit and the actual
// length so a failed run tells you exactly what to fix.
const MIN_CHARS = 1;
const MAX_CHARS = 140;
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
