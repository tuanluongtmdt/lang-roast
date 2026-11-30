import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Language Roast: a single roast line aimed at Kotlin.
// The line is a constant, so both runs produce byte-identical output.
const LINE =
  "Kotlin is Java after therapy: same trauma, better coping mechanisms.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
