// Small Refactor, 214 Files, One Line — make.fun entry.
//
// Writes the funniest one-line commit message an AI agent could write
// after its "small refactor" quietly touched 214 files, to entry.txt.
// Deterministic: a single fixed string, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "refactor: small tidy-up, only 214 files (+12,401 -11,930) \u2014 all tests pass except the ones that don't";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
