// One-Shot TypeScript Prompt Formula.
// Writes the reusable prompt formula (a developer pastes it to an AI coding
// agent to ship a clean, zero-bug TypeScript app in one pass) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA: string[] = [
  "You are a senior staff engineer who ships production TypeScript and refuses to merge your own sloppy code.",
  "Build [APP_NAME]: [FEATURE].",
  "Data model: [DATA_MODEL]. Done means: [ACCEPTANCE_CRITERIA].",
  "",
  "Rules, non-negotiable: strict mode on; every function carries an explicit return type; no `any`, no `as unknown as`, no `// @ts-ignore`, no `!`.",
  "Every branch that can fail returns a Result, never throws across a boundary. Every feature ships with a test that fails first, then passes. If a type cannot be named, stop and ask instead of guessing. Never widen a type just to silence the compiler.",
  "Keep every file under 300 lines; split before you sprawl.",
  "",
  "Before you say shipped, run `npm run typecheck`, `npm run lint`, `npm test` and paste the last 5 lines of each.",
  "A green run is the only proof of shipped — no screenshots of code, no \"it should work\".",
  "",
  "Variants: STRICT (the rules above) or PROTOTYPE (same rules, tests may be one happy-path file).",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA.join("\n") + "\n", "utf8");
