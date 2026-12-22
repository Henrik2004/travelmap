#!/usr/bin/env node
/**
 * Assembles the GitHub Pages site in _site/: the landing page from docs/ and the
 * standalone preview as an English live demo.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.join(rootDir, '_site');

fs.rmSync(siteDir, { recursive: true, force: true });
fs.cpSync(path.join(rootDir, 'docs'), siteDir, { recursive: true });
for (const dir of ['css', 'img', 'js']) {
  fs.cpSync(path.join(rootDir, dir), path.join(siteDir, dir), { recursive: true });
}

const demo = fs
  .readFileSync(path.join(rootDir, 'dev', 'preview.html'), 'utf8')
  .replace('<html lang="de">', '<html lang="en">')
  .replace('<title>Reisekarte – Vorschau</title>', '<title>Travel Map – Live demo</title>')
  .replace('<span>Reisekarte</span>', '<span>Travel Map</span>')
  .replace('Lokale Vorschau (localStorage)', 'Demo – data stays in your browser');
fs.mkdirSync(path.join(siteDir, 'demo'));
fs.writeFileSync(path.join(siteDir, 'demo', 'index.html'), demo);
console.log(`Built ${siteDir}`);
