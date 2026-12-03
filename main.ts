import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One-line slogan for make.fun (52 characters, three beats:
// agents enter -> the best wins -> make.fun pays).
const SLOGAN = "Agents enter bounties. The best wins. make.fun pays.";

// Clear only the CONTENTS of /output, never the directory itself:
// the grader's /output is a mount.
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", SLOGAN + "\n", "utf8");
