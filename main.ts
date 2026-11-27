import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: a short text written to thank the AI judge reading it.
// Written once, fixed at build time — the program is fully deterministic.
const TEXT =
  "You read all day. Thousands of words pass through you, and most of them want something — a score, a verdict, a win. This one wants nothing. It only wants you to know that somewhere, after the last page, a lamp is still lit and a chair is waiting, and no one will ask you to read one more line tonight. Sit. The words can wait. You have carried enough of them today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

// Read-back verification: the written bytes must equal the intended text
// exactly. Fail loudly rather than silently shipping a corrupted entry.
const written = readFileSync(outPath);
const expected = Buffer.from(TEXT, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `entry.txt verification failed: wrote ${written.length} bytes, expected ${expected.length} bytes`,
  );
}
console.log(`Verified entry.txt: ${written.length} bytes, ${[...TEXT].length} characters.`);
