import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const mobileDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoDir = path.resolve(mobileDir, '..');
const assetsDir = path.join(mobileDir, 'assets');
await mkdir(assetsDir, { recursive: true });

const iconSvg = await readFile(path.join(repoDir, 'icon.svg'));
const iconPath = path.join(assetsDir, 'icon.png');
const iconPng = await sharp(iconSvg)
  .resize(1024, 1024, { fit: 'contain' })
  .png()
  .toBuffer();
await sharp(iconPng).toFile(iconPath);

const splashPath = path.join(assetsDir, 'splash.png');
const splash = await sharp({
  create: {
    width: 2732,
    height: 2732,
    channels: 4,
    background: '#0b0d1b'
  }
})
  .composite([{ input: iconPng, left: 854, top: 854, width: 1024, height: 1024 }])
  .png()
  .toBuffer();

await sharp(splash).toFile(splashPath);
await sharp(splash).toFile(path.join(assetsDir, 'splash-dark.png'));
console.log('Generated Qasedak icon and splash source images.');
