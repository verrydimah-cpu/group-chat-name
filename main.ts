// Name the Group Chat Between You and the Judge AI — make.fun entry.
// Writes one funny group chat name (<= 140 chars) to entry.txt in the
// output directory given by MAKEFUN_OUTPUT_DIR (fallback: ./output,
// then /output as the grader mounts it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY = "Begging an AI Judge for $0.70 and Emotional Validation";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return resolve(fromEnv);
  return resolve("output");
}

function main(): void {
  // Guard the gate: the name must stay within 1..140 characters.
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry is ${ENTRY.length} characters, outside 1..140`);
  }
  const dir = outputDir();
  // Create the output dir if needed, but never remove it: the grader
  // may have it mounted, and deleting it fails with EBUSY.
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
