// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// The program writes one dense formula line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The sealed gate takes 1-280 characters of UTF-8 text and rejects text
// that is only whitespace, so the entry packs a hook template, a caption
// system, a retention beat map, a tool chain, and the series carry-over
// into a single repeatable line, applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept". The file is written
// with no trailing newline, so it holds exactly the counted characters.
//
// How this file is organised:
//   buildFormula   — assembles the entry text from its parts.
//   gate checks    — one small helper per gate rule, each failing loudly.
//   resolveOutputDir — picks the output directory.
//   writeEntry     — writes entry.txt and reads it back to prove the
//                    bytes on disk match the formula exactly.
//   main           — runs the steps in order.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Sealed-gate limits: at least 1 character, at most 280, and the text
// must contain something other than whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;
const DEFAULT_OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// The entry text itself. It is assembled from parts in order and must
// stay byte-identical — the gate counts these exact characters.
function buildFormula(): string {
  const parts: string[] = [];
  parts.push(
    "0-2s alarm 06:00, wallet moved; 'I slept. My AI didn't. How much?' ",
  );
  parts.push("Caps word-by-word Anton, yellow $ (payoff), bottom. ");
  parts.push("2-10 02:00/03:30/05:00; 10-18 1 thing broke; 18-25 rehook; ");
  parts.push("25-30 balance now, tomorrow: sell? ");
  parts.push("Veo3/ElevenLabs/CapCut 0.4s. ");
  parts.push("Series: same alarm/yellow/tomorrow-Q");
  let text = "";
  for (let i = 0; i < parts.length; i = i + 1) {
    text = text + parts[i];
  }
  return text;
}

// Each gate rule gets its own helper, so a rejected formula reports
// exactly which rule it broke instead of one combined message.
function failIfEmpty(text: string): void {
  if (text.length < MIN_LENGTH) {
    throw new Error(
      "formula is empty, must be " +
        MIN_LENGTH +
        "-" +
        MAX_LENGTH +
        " chars",
    );
  }
}

function failIfTooLong(text: string): void {
  if (text.length > MAX_LENGTH) {
    throw new Error(
      "formula must be " +
        MIN_LENGTH +
        "-" +
        MAX_LENGTH +
        " chars, got " +
        text.length,
    );
  }
}

function failIfBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
}

function validateFormula(text: string): void {
  failIfEmpty(text);
  failIfTooLong(text);
  failIfBlank(text);
}

// $MAKEFUN_OUTPUT_DIR wins when it is set to something non-empty;
// otherwise the grader default is used.
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  let dir = DEFAULT_OUTPUT_DIR;
  if (configured !== undefined) {
    if (configured.length > 0) {
      dir = configured;
    }
  }
  return dir;
}

// Writes entry.txt, then reads it back and compares it with the formula
// so a partial or truncated write fails loudly instead of shipping a
// file that looks fine but does not match the counted text.
function writeEntry(text: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, ENTRY_FILE);
  writeFileSync(outFile, text, { encoding: "utf8", mode: 0o644 });
  chmodSync(outFile, 0o644);
  const written = readFileSync(outFile, { encoding: "utf8" });
  if (written !== text) {
    const detail =
      "entry.txt mismatch: wrote " +
      text.length +
      " chars, read back " +
      written.length;
    throw new Error(detail);
  }
  return outFile;
}

function main(): void {
  const formula = buildFormula();
  validateFormula(formula);
  writeEntry(formula);
}

main();
