'use strict';

/**
 * Adds a compact in-page crosslink nav to static guides missing hub links near </main>.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const PAGES = [
  'live-casino.html',
  'sports-betting.html',
  'promotions.html',
  'payments.html',
  'licensing.html',
  'help.html',
  'responsible-gambling.html',
  'longfu88-malaysia.html',
  'longfu88-vietnam.html',
  'longfu88-indonesia.html',
  'about.html',
];

const BLOCK = `
        <section class="section section--tight blog-platform-hubs" aria-labelledby="static-crosslinks-heading">
            <div class="container">
                <h2 id="static-crosslinks-heading" class="section__title">More from this guide</h2>
                <ul class="blog-platform-hubs__list">
                    <li><a href="index.html">LongFu88 review</a></li>
                    <li><a href="live-casino.html">Live casino</a></li>
                    <li><a href="sports-betting.html">Sportsbook</a></li>
                    <li><a href="promotions.html">Bonuses</a></li>
                    <li><a href="payments.html">Payments</a></li>
                    <li><a href="licensing.html">Licensing literacy</a></li>
                    <li><a href="blog/">Player guides (29 articles)</a></li>
                    <li><a href="responsible-gambling.html">Responsible gambling</a></li>
                </ul>
                <p class="pre-footer-links__intro" style="margin-top:1rem">Verify regulators independently: <a href="https://www.ecogra.org" target="_blank" rel="nofollow noopener noreferrer">eCOGRA</a>, <a href="https://www.mga.org.mt" target="_blank" rel="nofollow noopener noreferrer">MGA</a>, <a href="https://www.gamblingcommission.gov.uk" target="_blank" rel="nofollow noopener noreferrer">UKGC</a>.</p>
            </div>
        </section>
`;

for (const name of PAGES) {
  const file = path.join(ROOT, name);
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('static-crosslinks-heading')) continue;
  const marker = '    </main>';
  const idx = html.lastIndexOf(marker);
  if (idx === -1) continue;
  html = html.slice(0, idx) + BLOCK + '\n' + html.slice(idx);
  fs.writeFileSync(file, html, 'utf8');
  console.log('crosslinks', name);
}