// The Printer Apology — a deterministic one-line apology from an office printer.
//
// Writes exactly one line (no trailing newline) to <outputDir>/entry.txt.
// No clock, no randomness, no network: the same bytes on every run.
// Default output directory is /output (the grading sandbox); pass a
// directory as the first argument, or set MAKEFUN_OUTPUT_DIR, to override
// it for local verification runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 113 characters, one line. Beat 1 apologises; beat 2 lists the
// printer's concrete grievances (40 sheets of budget paper, one staple,
// 4:59 PM on a Friday); beat 3 twists in the last clause — the printer
// quits, effective yesterday. No metaphor, no simile, every noun concrete.
const ENTRY =
  "Sorry I jammed. You fed me 40 sheets of budget paper, one staple, at 4:59 PM Friday. I quit. Effective yesterday.";

// Resolve where entry.txt goes: explicit argv wins, then the environment,
// then the sandbox default.
function resolveOutputDir(argv: string[]): string {
  const fromArg = argv[2];
  if (fromArg !== undefined && fromArg.length > 0) return fromArg;
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) return fromEnv;
  return "/output";
}

// Write the entry verbatim: exactly ENTRY, no trailing newline, so the
// gate sees one line of 113 characters.
function main(): void {
  const outDir = resolveOutputDir(process.argv);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
