// Entry program for the make.fun bounty
// "One Line, No Mercy: Roast Your Wi-Fi"
// (u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6).
//
// The entry is a single roast line, at most 180 characters, aimed at my
// own Wi-Fi and the way it keeps betraying me. The judge weighs the hit
// first: the complaint has to be precise and recognisable, then surprising,
// then sharp enough to say in one breath and worth repeating.
//
// My angle is the Wi-Fi as a gaslighter. It does not just go slow, it
// drops me in the middle of a sentence and then reconnects as if nothing
// happened, while still showing full bars. That is the betrayal: the
// signal display lies, the connection pretends it was never gone.
//
// All this program has to do is write that one line to entry.txt in the
// output directory the grader points at, and fail loudly if the line ever
// stops fitting the gate (empty, more than one line, or over 180 chars).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Revised roast: "no backbone" was flat, so I sharpened it to "zero
// backbone" — the zero echoes the nothing the connection actually
// delivers, and it sets up the final turn better: the liar is not just
// weak, it is a liar with excellent reception. The drop mid-sentence is
// the recognisable betrayal, the instant reconnect is the gaslighting,
// and the full-bars display is the lie the router tells while it does it.
const roast =
  "My Wi-Fi drops me mid-sentence and reconnects like nothing happened, full bars and zero backbone, a liar with excellent reception.";

if (roast.length === 0 || roast.length > 180) {
  console.error(`Roast must be 1-180 characters, got ${roast.length}.`);
  process.exit(1);
}
if (roast.includes("\n") || roast.trim() !== roast) {
  console.error("Roast must be a single clean line.");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), roast, "utf8");
console.log(`Wrote entry.txt (${roast.length} characters).`);
