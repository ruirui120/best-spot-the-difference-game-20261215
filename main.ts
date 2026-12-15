import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const limits: DossierCaps = {
  game_path_max_bytes: 1000,
  game_max_bytes: 50_331_648,
  game_max_files: 993,
  screenshots: { max_bytes: 256 * 1024, max: 4 },
  text_max_bytes: 163_840,
};

function checkGallery(directory: string) {
  const expected = ['1-play.jpg', '2-atlas.jpg', '3-lens.jpg', '4-complete.jpg'];
  const images = readdirSync(directory).sort();
  if (images.length !== expected.length || images.some((name, i) => name !== expected[i])) {
    throw new Error(`Unexpected screenshot set in ${directory}. Expected ${expected.join(', ')}`);
  }
}

function packageAtlas(destination: string): void {
  checkGallery(resolve(import.meta.dirname, 'screenshots'));
  mkdirSync(destination, { recursive: true });
  for (const folder of ['game', 'screenshots']) {
    const source = resolve(import.meta.dirname, folder);
    cpSync(source, resolve(destination, folder), { recursive: true });
  }
  checkGallery(resolve(destination, 'screenshots'));
  const dossier = buildDossier(destination, limits);
  if (dossier.byteLength > 1_572_864) {
    throw new Error(`Dossier exceeds the competition limit at ${dossier.byteLength} bytes`);
  }
  writeFileSync(resolve(destination, 'dossier.json'), dossier);
}

packageAtlas(resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output'));
