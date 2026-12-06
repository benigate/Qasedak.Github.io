import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const mobileDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoDir = path.resolve(mobileDir, '..');
const assetsDir = path.join(mobileDir, 'assets');
await mkdir(assetsDir, { recursive: true });

const iconSvg = await readFile(path.join(repoDir, 'icon.svg'), 'utf8');
await sharp(Buffer.from(iconSvg))
  .resize(1024, 1024, { fit: 'contain' })
  .png()
  .toFile(path.join(assetsDir, 'icon.png'));

const splashSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 2732 2732">
  <rect width="2732" height="2732" fill="#101a16"/>
  <image href="data:image/svg+xml;base64,${Buffer.from(iconSvg).toString('base64')}" x="946" y="946" width="840" height="840"/>
</svg>`;
const splash = await sharp(Buffer.from(splashSvg)).png().toBuffer();
await writeFile(path.join(assetsDir, 'splash.png'), splash);
await writeFile(path.join(assetsDir, 'splash-dark.png'), splash);
console.log('Generated Qasedak icon and splash source images.');
