import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const mobileDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoDir = path.resolve(mobileDir, '..');
const webDir = path.join(mobileDir, 'www');

const files = [
  'index.html',
  'app.js',
  'style.css',
  'icon.svg',
  'manifest.webmanifest',
  'sw.js'
];

await mkdir(webDir, { recursive: true });
for (const file of files) {
  await cp(path.join(repoDir, file), path.join(webDir, file));
}

// A native WebView does not need the website's service worker. The app bundle
// already contains its shell; keeping the registration harmlessly disabled
// avoids two competing cache layers inside the native application.
const indexPath = path.join(webDir, 'index.html');
let html = await readFile(indexPath, 'utf8');
html = html.replace(
  '<script src="app.js?v=20261206-58"></script>',
  '<script>window.QASEDAK_NATIVE_APP = true;</script>\n  <script src="app.js?v=20261206-58"></script>'
);
await writeFile(indexPath, html, 'utf8');

console.log(`Prepared ${files.length} Qasedak web assets in mobile/www`);
