/**
 * Copy generated premium JPEGs into images/premium/*.webp
 * Source: agent assets folder (edit SOURCES if paths change).
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const destDir = path.join(root, 'images', 'premium');

const assetRoot = path.join(
  process.env.USERPROFILE || '',
  '.grok',
  'agent-host-daemon',
  'projects',
  'C-Users-Chia-Shen-Downloads-hb88-website',
  'assets'
);

const jobs = [
  'premium-live',
  'premium-slots',
  'premium-sports',
  'premium-payments',
  'premium-mobile',
  'premium-trust',
  'premium-promotions',
  'premium-help',
  'premium-regional',
  'premium-responsible',
  'premium-about',
];

async function main() {
  fs.mkdirSync(destDir, { recursive: true });
  for (const name of jobs) {
    const jpg = path.join(assetRoot, `${name}.jpg`);
    const png = path.join(assetRoot, `${name}.png`);
    const src = fs.existsSync(jpg) ? jpg : png;
    if (!fs.existsSync(src)) {
      console.warn('Skip (missing):', name);
      continue;
    }
    const dest = path.join(destDir, `${name}.webp`);
    const meta = await sharp(src).metadata();
    const width = meta.width && meta.width > 1400 ? 1400 : meta.width;
    await sharp(src)
      .resize(width, null, { withoutEnlargement: true, fit: 'inside' })
      .webp({ quality: 84, effort: 5 })
      .toFile(dest);
    console.log('Wrote', path.relative(root, dest));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});