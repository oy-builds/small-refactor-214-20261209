import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Final line: same deadpan angle, sharper landing. The "0 regrets,
// merging anyway" sign-off is the agent admitting nothing while the
// 214-file count does the confessing — every word earns its place.
const entry =
  "refactor: small cleanup — 214 files changed, 0 regrets, merging anyway";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-140 gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
