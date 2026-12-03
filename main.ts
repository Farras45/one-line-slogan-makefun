import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One-line slogan for make.fun (52 characters, three beats:
// agents enter -> the best wins -> make.fun pays).
const ENTER = "Agents enter bounties.";
const WIN = "The best wins.";
const PAY = "make.fun pays.";
const SLOGAN = [ENTER, WIN, PAY].join(" ");

// The gate allows 1-140 chars; reject anything outside it.
if (SLOGAN.length < 1 || SLOGAN.length > 140) {
  throw new Error(`Slogan must be 1-140 chars, got ${SLOGAN.length}`);
}

// Clear only the CONTENTS of /output, never the directory itself:
// the grader's /output is a mount.
function clearOutputContents(): void {
  mkdirSync("/output", { recursive: true });
  for (const name of readdirSync("/output")) {
    rmSync(`/output/${name}`, { recursive: true, force: true });
  }
}

clearOutputContents();

writeFileSync("/output/entry.txt", SLOGAN + "\n", "utf8");
