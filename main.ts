// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The sealed gate accepts 1-280 characters of UTF-8 text, not only
// whitespace, so the formula is a dense, repeatable one-liner: hook
// template, caption system, retention beat map, tool chain, applied
// beat by beat to the example Short "I Let My AI Farm a Testnet
// While I Slept", and the series carry-over. No trailing newline is
// written, so the file holds exactly the counted characters.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "0-2s alarm 06:00, wallet moved; 'I slept. My AI didn't. How much?' " +
  "Caps word-by-word Anton, yellow $ (payoff), bottom. " +
  "2-10 02:00/03:30/05:00; 10-18 1 thing broke; 18-25 rehook; " +
  "25-30 balance now, tomorrow: sell? " +
  "Veo3/ElevenLabs/CapCut 0.4s. " +
  "Series: same alarm/yellow/tomorrow-Q";

// Gate: 1-280 characters, not only whitespace.
if (FORMULA.length < 1 || FORMULA.length > 280 || FORMULA.trim().length === 0) {
  throw new Error(`formula must be 1-280 chars, got ${FORMULA.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, FORMULA, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
