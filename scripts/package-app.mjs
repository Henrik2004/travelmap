#!/usr/bin/env node
/**
 * Packages the Nextcloud "travelmap" app into dist/travelmap/ and dist/travelmap.tar.gz
 * containing ONLY the files required by Nextcloud (no node_modules, scripts, tests, dev).
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const stageDir = path.join(distDir, 'travelmap');

const INCLUDE_DIRS = ['appinfo', 'css', 'img', 'js', 'l10n', 'lib', 'LICENSES', 'templates'];
const INCLUDE_FILES = ['CHANGELOG.md', 'LICENSE', 'README.md'];

fs.mkdirSync(stageDir, { recursive: true });
for (const entry of fs.readdirSync(stageDir)) {
  fs.rmSync(path.join(stageDir, entry), { recursive: true, force: true });
}

for (const dir of INCLUDE_DIRS) {
  const src = path.join(rootDir, dir);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required Nextcloud app directory: ${dir}`);
  }
  fs.cpSync(src, path.join(stageDir, dir), { recursive: true });
}

for (const file of INCLUDE_FILES) {
  const src = path.join(rootDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(stageDir, file));
  }
}

const archivePath = path.join(distDir, 'travelmap.tar.gz');
execFileSync('tar', ['-czf', archivePath, '-C', distDir, 'travelmap']);

const sizeKb = (fs.statSync(archivePath).size / 1024).toFixed(1);
console.log(`Packaged Nextcloud app: ${archivePath} (${sizeKb} KB)`);
