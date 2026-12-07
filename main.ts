// WARUNG SENJA - make.fun entrypoint (Node 22, standard library only).
// The grader runs: node main.ts  with MAKEFUN_OUTPUT_DIR=/output (empty, writable).
// This program copies the finished game and its screenshots into the output
// directory and writes /output/dossier.json with buildDossier from the kit's
// vendored library, vendor/makefun-game.ts (copied unchanged from the kit).
// Everything is deterministic: sorted file order, fixed modes, no timestamps,
// no random data, no network. It never reads anything outside its own repo.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The scorer's own caps for this bounty (from the kit's gate): only
// text_max_bytes shapes the bytes; the others refuse an entry the scorer
// would refuse (more than 4 screenshots or one over 256 KiB; more than 993
// files in game/ or 48 MiB of game files, or a path under game/ over 1000 bytes).
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function listFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) listFiles(p, out);
    else out.push(p);
  }
  return out;
}

function copyTree(srcDir: string, destDir: string): string[] {
  const copied: string[] = [];
  mkdirSync(destDir, { recursive: true });
  chmodSync(destDir, 0o755);
  for (const f of listFiles(srcDir)) {
    const rel = f.slice(srcDir.length + 1);
    const dest = join(destDir, rel);
    mkdirSync(dirname(dest), { recursive: true });
    chmodSync(dirname(dest), 0o755);
    // Write fresh content (never copyFileSync: a read-only source keeps mode 0444).
    writeFileSync(dest, readFileSync(f));
    chmodSync(dest, 0o644);
    copied.push(rel);
  }
  return copied.sort();
}

mkdirSync(OUT, { recursive: true });
const gameFiles = copyTree(join(HERE, "game"), join(OUT, "game"));
const shotFiles = copyTree(join(HERE, "screenshots"), join(OUT, "screenshots"));

try {
  writeFileSync(join(OUT, "dossier.json"), buildDossier(OUT, CAPS));
  chmodSync(join(OUT, "dossier.json"), 0o644);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: buildDossier refuses this entry: ${err.message}`);
    process.exit(1);
  }
  throw err;
}

console.log(`WARUNG SENJA: copied ${gameFiles.length} game files and ${shotFiles.length} screenshots to ${OUT}, dossier.json written`);
