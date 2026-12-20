// Aurora Runner — Canyon Courier
// Node 22 entry point: hands the game in. Copies game/ and screenshots/ next to this
// file into the output directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere)
// and writes dossier.json there with the vendored make.fun library, so the judge's
// summary matches what the gate rebuilds byte for byte.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(root, "game", "index.html"))) {
  console.error("game/index.html not found next to main.ts");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps: text_max_bytes shapes the dossier bytes; the rest refuse an
// entry the scorer would refuse anyway (screenshot count/size, game tree size).
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`Aurora Runner handed in to ${out} (game/, screenshots/, dossier.json).`);
