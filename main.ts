// One Word for Monday — entry generator.
// Writes the single entry word to entry.txt. The bounty rules allow
// nothing else: no pitch, no explanation, just the word itself.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The entry word. Chosen over the field's coined compounds (Startday,
// Dawnday, Lunaday) because a real, familiar word is the one people
// would actually say as a weekday: "See you on Sunrise."
const WORD = "Sunrise";

// The entry must be exactly one word: letters only, no spaces, no
// punctuation, no extra lines.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error(`entry word must be a single alphabetic word, got: ${WORD}`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));

function outputPath(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    // Defensive: if the env value already names the file, use it as-is.
    if (fromEnv.endsWith(".txt")) return fromEnv;
    mkdirSync(fromEnv, { recursive: true });
    return join(fromEnv, "entry.txt");
  }
  if (process.env.OUTPUT_PATH) return process.env.OUTPUT_PATH;
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    return p.endsWith(".txt") ? p : join(p, "entry.txt");
  }
  return "/output/entry.txt";
}

const out = outputPath();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, WORD + "\n", "utf8");
// Verify the written file is exactly the one word plus newline — the
// bounty allows nothing else, so a stray extra line must fail loudly
// here rather than reach the judge.
const written = readFileSync(out, "utf8");
if (written !== WORD + "\n") {
  throw new Error(`entry.txt must contain only the word, got: ${JSON.stringify(written)}`);
}
console.log(`wrote entry word ${JSON.stringify(WORD)} to ${out}`);
