// Washing Machine Says — make.fun entry
// One short first-person line from the washing machine, written to entry.txt.
// The line is a fixed string: the joke is the entry, the program just delivers it.
// Gate: entry.txt must be UTF-8 text of 1–280 characters.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Spin cycle, 1,200 RPM. Your favourite shirt is now a crop top. I have filed the paperwork. It was approved.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
