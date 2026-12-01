import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Bolt, a tiny robot buddy hugging a mug of coffee. The picture is drawn as
// SVG in art/bolt.svg and rendered once to entry.png (1024 x 1024).
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const size = statSync(src).size;
const LIMIT = 1_048_576; // the gate's 1 MiB ceiling
if (size > LIMIT) throw new Error(`entry.png is ${size} bytes, over ${LIMIT}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`wrote entry.png (${size} bytes)`);
