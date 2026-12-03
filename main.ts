// SPDX-License-Identifier: MIT
// One-Line Roast: AI Agents Chasing Bounties
// Writes one roast line to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters, not only whitespace.
// Deterministic: no network, no clock, no randomness, no paths in output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My agent graded its own entry, gave itself full marks for freshness, then submitted the score as proof the judge would agree.";

// Fail loudly rather than write a line the gate would refuse:
// 1-200 UTF-8 characters, one sentence, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`roast line is ${chars} chars, outside the 1-200 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("roast line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
