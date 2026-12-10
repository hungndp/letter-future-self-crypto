// Letter to Your Future Self: One Crypto Lesson
// A program that writes one short letter (1-500 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt — a letter from the writer to their own
// future self about a single crypto lesson worth remembering.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 500 characters.
const GATE_MAX_CHARS = 500;

// The memory: what happened, when it happened, and what it cost.
const SETUP = [
  "Dear Future Me,",
  "",
  "On June 3, 2023, at 11:47 p.m., you copied an address from your own history — one a poisoner had planted that morning with a dust transfer — and sent 1.2 ETH, your July rent, to a stranger's wallet. You checked the amount three times and never read past the first four characters.",
].join("\n");

// The handover: the rule to keep, and the person who paid for the lesson.
const TWIST = [
  "Read the whole address out loud before you send. Ana covered your rent that month and never once mentioned it.",
  "",
  "— Past You",
].join("\n");

function resolveOutDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir || dir.trim() === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  const letter = `${SETUP}\n\n${TWIST}`;
  if (letter.length < 1 || letter.length > GATE_MAX_CHARS) {
    throw new Error(
      `letter is ${letter.length} characters, outside the 1-${GATE_MAX_CHARS} gate`,
    );
  }
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
}

main();
