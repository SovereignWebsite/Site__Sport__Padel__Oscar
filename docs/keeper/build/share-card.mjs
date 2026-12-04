// Make Oscar's link-preview card (Open Graph / Twitter), 1200x630 JPEG, from a photo and words already published on the site.
// Run from the repository root: NODE_PATH=$(npm root -g) node docs/keeper/build/share-card.mjs
import { createRequire } from 'module'; import { readFileSync } from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const hero = 'data:image/webp;base64,' + readFileSync('site/assets/img/hero-1604-1920.webp').toString('base64');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#06101f;font-family:"DejaVu Sans",Arial,sans-serif}
.ph{position:absolute;left:360px;top:-40px;width:1230px;height:auto}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,#06101f 0%,#06101f 32%,rgba(6,16,31,.75) 46%,rgba(6,16,31,0) 66%)}
.t{position:absolute;left:64px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center;color:#fff}
.k{color:#d6f23a;font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:22px;margin:0;white-space:nowrap}
h1{font-size:140px;line-height:.9;margin:14px 0 22px;color:#d6f23a;letter-spacing:-.03em;font-weight:800}
.l{font-size:36px;line-height:1.2;margin:0 0 30px;color:#eef3fb}
.ig{font-size:26px;color:#c9d4e5;margin:0}
.ig b{color:#fff}
</style></head><body>
<img class="ph" src="${hero}" alt="">
<div class="sh"></div>
<div class="t"><p class="k">Padel coach and personal trainer</p><h1>OSCAR</h1><p class="l">Move, feel and perform better.</p><p class="ig">Message <b>@oscar.pt.padel</b> on Instagram</p></div>
</body></html>
`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.setContent(html, { waitUntil: 'load' });
await p.screenshot({ path: 'site/assets/share/card-1200x630.jpg', type: 'jpeg', quality: 82 }); await b.close();
console.log('wrote site/assets/share/card-1200x630.jpg');
