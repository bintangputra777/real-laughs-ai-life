// One Line, Real Laughs: Life With AI Assistants —
// u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589
// Capped at 140 characters; humor first, originality next. Picked from 15
// candidates in a pairwise tournament: the trench-coat visual beat the
// calendar/secrets and hydration-reminder lines on freshness.
const ENTRY =
  "I tell my AI 'make it shorter' and it returns the same essay wearing a trench coat labeled 'summary.'";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-check against the sealed gate (UTF-8, 1-140 chars) so a future
// edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim() === "") {
  throw new Error(`entry violates the 1-140 character gate (${chars} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
