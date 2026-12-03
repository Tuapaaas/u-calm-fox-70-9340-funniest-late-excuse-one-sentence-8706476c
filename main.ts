import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original, funny excuse for arriving late to a meeting.
const sentence =
  "Sorry I'm late to the meeting — my front door refused to open until I apologized for slamming it in 2019, and the negotiation took forty minutes.";

// Self-checks: exactly one sentence, 1-199 chars, no newlines, not blank.
// The em dash keeps it a single sentence while the payoff lands at the end.
if (!sentence.trim()) {
  throw new Error("sentence is blank");
}
if (sentence.length > 199) {
  throw new Error(`sentence is ${sentence.length} chars, over the 199 limit`);
}
if (sentence.includes("\n") || sentence.includes("\r")) {
  throw new Error("sentence must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
console.log(sentence);
