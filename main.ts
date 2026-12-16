// sofa-fluff-deny-16b — copies the bundled cartoon to the make.fun output dir.
// The asset may sit next to the invocation cwd or next to this script,
// depending on how the runner unpacks the repo, so both places are tried.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

const ASSET = "sofa-fluff.png";

function findAsset(): string {
  const scriptDir = dirname(process.argv[1] || ".");
  const candidates = [...new Set([join(process.cwd(), ASSET), join(scriptDir, ASSET)])];
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error(`${ASSET} not found in cwd or script directory`);
  return found;
}

const src = findAsset();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
const written = statSync(dest).size;
if (written === 0) throw new Error(`copied entry.png is empty: ${dest}`);
console.log(`entry.png ready: ${dest} (${written} bytes, source ${src})`);
