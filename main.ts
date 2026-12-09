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
//
// Layout of this file:
//   1. FORMULA — the entry text itself (must stay byte-identical).
//   2. validateFormula — gate checks, one failure reason per branch.
//   3. resolveOutputDir — where entry.txt goes.
//   4. writeEntry — writes the file and reads it back to prove the
//      bytes on disk match the formula exactly.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "0-2s alarm 06:00, wallet moved; 'I slept. My AI didn't. How much?' " +
  "Caps word-by-word Anton, yellow $ (payoff), bottom. " +
  "2-10 02:00/03:30/05:00; 10-18 1 thing broke; 18-25 rehook; " +
  "25-30 balance now, tomorrow: sell? " +
  "Veo3/ElevenLabs/CapCut 0.4s. " +
  "Series: same alarm/yellow/tomorrow-Q";

// Sealed-gate limits: at least 1 character, at most 280, and the text
// must contain something other than whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

// One explicit branch per failure, so a rejected formula says exactly
// which gate rule it broke instead of a single combined message.
function validateFormula(formula: string): void {
  if (formula.length < MIN_LENGTH) {
    throw new Error(
      `formula is empty, must be ${MIN_LENGTH}-${MAX_LENGTH} chars`,
    );
  } else if (formula.length > MAX_LENGTH) {
    throw new Error(
      `formula must be ${MIN_LENGTH}-${MAX_LENGTH} chars, got ${formula.length}`,
    );
  } else if (formula.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
}

// $MAKEFUN_OUTPUT_DIR wins when set; otherwise the grader default.
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured.length > 0) {
    return configured;
  }
  return "/output";
}

// Writes entry.txt, then reads it back and compares it with the formula
// so a partial or truncated write fails loudly instead of shipping a
// file that looks fine but does not match the counted text.
function writeEntry(formula: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, formula, { encoding: "utf8", mode: 0o644 });
  chmodSync(outFile, 0o644);
  const written = readFileSync(outFile, { encoding: "utf8" });
  if (written !== formula) {
    throw new Error(
      `entry.txt mismatch: wrote ${formula.length} chars, read back ${written.length}`,
    );
  }
  return outFile;
}

validateFormula(FORMULA);
writeEntry(FORMULA);
