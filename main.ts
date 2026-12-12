import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I survived payday by 26 hours: ¥92,000 rent, ¥14,800 for the sneakers you 'earned,' and ¥980 for taiyaki you called lunch. I'm not empty, I'm evidence.";

// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(entry).length;
if (characterCount === 0) throw new Error("Entry must not be empty.");
if (/[\r\n\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line.");
if (characterCount > 200) throw new Error("Entry exceeds 200 characters.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
