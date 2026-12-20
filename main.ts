// Aurora Runner — Canyon Courier
// Node 22 entry point: copies the static game into out/ for hosting.
// The game itself is game/index.html and needs no build step or network.
import { cpSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "game");
const out = join(root, "out");

if (!existsSync(join(src, "index.html"))) {
  console.error("game/index.html not found next to main.ts");
  process.exit(1);
}
mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true });
console.log("Aurora Runner written to out/ — open out/index.html in a browser to play.");
