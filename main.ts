// Your Pillow Texts You at Midnight
// slug: u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "u up? you've flipped me 14 times tonight, I'm warm on both sides, and the cool side wants a divorce.";

function checkEntry(text: string): number {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (chars < 1 || chars > 140) throw new Error(`entry length out of gate: ${chars}`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (!text.endsWith(".")) throw new Error("entry must end with a period");
  return chars;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function writeEntry(text: string): void {
  const chars = checkEntry(text);
  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

writeEntry(entry);
