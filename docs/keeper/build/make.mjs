// Builds the pages of the site from site/data/coach.json, for every design.
//   node docs/keeper/build/make.mjs          (run from the repository root)
// Writes: site/index.html, site/interview/index.html (live, design 1),
//         site/d/N/index.html and site/d/N/interview/index.html (previews, N = 2..5), site/designs/index.html.
// The stylesheets in site/assets/ are written by hand. The thumbnails in site/assets/designs/ come from shoot.mjs.
// To reuse for another coach: replace site/data/coach.json and the photo; the rest follows.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname } from 'node:path';

const c = JSON.parse(readFileSync('site/data/coach.json', 'utf8'));
const S = c.site, P = c.coach, IG = P.instagram.url, photo = c.photos[0];
// Face-led first screens (Dinis, 4 Dec: coach sites built around the coach's face). Crops of the approved photos IMG_1606 and IMG_1609.
const FACE = {
  a: { tall: '/assets/img/face-court-portrait.webp', wide: '/assets/img/face-1606-1600.webp', wide_small: '/assets/img/face-1606-960.webp', alt: 'Oscar on court in a blue beanie and jacket, racket out to his side, talking as he coaches.', credit: 'Photos by Dinis Cruz, 26 November and 1 December 2026.' },
  b: { tall: '/assets/img/face-1609-portrait.webp', alt: 'Oscar on court at Rocks Lane Chiswick in a blue beanie and jacket, racket raised, mid-sentence.' },
};
FACE.serve = { tall: '/assets/img/ig-serve-load.webp', w: 800, h: 1000, alt: 'Oscar in white on an indoor court, racket raised behind his head, about to serve.' };
FACE.volley = { tall: '/assets/img/ig-low-volley.webp', w: 640, h: 800, alt: 'Oscar in a light blue shirt at Rocks Lane, crouching low to play a ball off the floor.' };
const faceFig = (f, cls) => `<figure class="lead-photo face ${cls}"><img src="${f.tall}" width="${f.w || 900}" height="${f.h || 1200}" alt="${esc(f.alt)}" fetchpriority="high"></figure>`;
const TAKEN = '25 November 2026';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const DESIGNS = [
  { n: 1, slug: 'court', name: 'Court', idea: 'A full-screen court photo of Oscar with his name and one button over it.', best: 'A strong first screen that says who Oscar is at once.', weak: 'The least surprising of the five.', dark: 'no',
    alt: 'Design 1, Court: a headline, a Message Oscar on Instagram button and the top of Oscar\'s photo.' },
  { n: 2, slug: 'scoreboard', name: 'Scoreboard', idea: 'Dark first (light when the device asks), with big numbers and short lines, like a match scoreboard.', best: 'Standing out, and showing 10+ years at a glance.', weak: 'Photo is small; needs more facts to fill the tiles.', dark: 'yes',
    alt: 'Design 2, Scoreboard: dark screen with tiles for 10+ years, padel coach and personal trainer, and an Instagram button.' },
  { n: 3, slug: 'poster', name: 'Poster', idea: 'One big photo with the name across it and a single button.', best: 'The wow of a first impression on a phone.', weak: 'Little room for text below the first screen.', dark: 'no',
    alt: 'Design 3, Poster: Oscar\'s photo filling the screen, his name in large type and an Instagram button.' },
  { n: 4, slug: 'plain', name: 'Plain page', idea: 'Text first, serif, no decoration: it reads like a short letter and prints cleanly.', best: 'Speed, print, and people on slow phones.', weak: 'Looks like the least energetic of the five for a sports coach.', dark: 'no',
    alt: 'Design 4, Plain page: a serif headline and short text, with a link to message Oscar on Instagram.' },
  { n: 5, slug: 'cards', name: 'Drill cards', idea: 'A drill card for each service, stacked on phones, and a button fixed at the bottom of the screen.', best: 'Phones: the main action is always one thumb away.', weak: 'The fixed button takes a strip of the screen on phones.', dark: 'no',
    alt: 'Design 5, Drill cards: a headline, the first of three service cards, and a bar fixed at the bottom with an Instagram button.' }
];
const THUMB = { w: 117, h: 253 };

const path = (ctx, rest = '') => `${ctx.base}${rest}`;
const shotV = (f) => { try { return createHash('sha1').update(readFileSync(`site${f}`)).digest('hex').slice(0, 8); } catch { return '0'; } };
const shot = (d, dark) => { const f = `/assets/designs/d${d.n}${dark ? '-dark' : ''}.jpg`; return `${f}?v=${shotV(f)}`; };

function head(ctx, { title, desc, url }) {
  const full = `${S.url}${url}`, img = `${S.url}/assets/share/card-1200x630.jpg`;
  const css = ['theme', 'base', 'picker', ctx.n === 'designs' ? 'designs' : `d${ctx.n}`].map((f) => `<link rel="stylesheet" href="/assets/${f}.css">`).join('\n');
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<script src="/assets/menus.js" defer></script>
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://padel.sport.sovereignweb.site; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://padel.sport.sovereignweb.site; media-src 'self' blob: https://padel.sport.sovereignweb.site; connect-src 'self' https://dev.send.sgraph.ai https://padel.sport.sovereignweb.site; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${ctx.live ? '' : '<meta name="robots" content="noindex">\n'}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(S.name)}">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${full}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(S.name)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="canonical" href="${full}">
${css}
</head>`;
}

// The picker sits at the top of every page while the pick is open (a.design's standard).
function bar(ctx) {
  const cards = DESIGNS.map((d) => {
    const cur = d.n === ctx.n;
    const href = (d.n === 1 ? '/' : `/d/${d.n}/`) + (ctx.rest || '');
    return `<li><a class="pcard" href="${href}"${cur ? ' aria-current="page"' : ''}><img src="${shot(d)}" width="${THUMB.w}" height="${THUMB.h}" alt="${esc(d.alt)}" loading="lazy"><span class="pname">${d.n}. ${d.name}${d.n === 1 ? ' (Live)' : ''}</span><span class="pidea">${esc(d.idea)}</span></a></li>`;
  }).join('\n');
  const note = ctx.live || ctx.n === 0 ? '' : `\n  <p class="pnote">Preview: d${ctx.n}, ${DESIGNS[ctx.n - 1].name}. The live site uses d1. <a href="/designs/">All five, side by side</a></p>`;
  return `<aside class="pbar" aria-label="Design picker">
  <details class="picker">
    <summary>Choose a design</summary>
    <div class="ppanel">
      <ul>
${cards}
      </ul>
      <p><a class="pall" href="/designs/">All five, side by side</a></p>
    </div>
  </details>
  <details class="family-credit">
    <summary>Sovereign Website</summary>
    <ul>
      <li><a href="/start/">Start here</a></li>
      <li><a href="/agents/">Use with your AI</a></li>
      <li class="family-gap"><a href="/admin/">How this site was made</a></li>
      <li><a href="https://sovereignwebsite.ai/">Sovereign Website</a></li>
      <li><a href="https://sovereignwebsite.org/">Principles</a></li>
      <li><a href="https://sovereignwebsite.site/">Hosted</a></li>
      <li><a href="https://hub.sovereignweb.site/">Hub</a></li>
      <li><a href="https://agents.sovereignweb.site/">Agents</a></li>
      <li><a href="https://vault.sovereignwebsite.site/">Vault</a></li>
      <li><a href="https://agenticcells.ai/">AgentiCCells</a></li>
      <li><a href="https://riskmandate.ai/">RiskMandate</a></li>
      <li><a href="https://newsroom.sgit.ai/">Newsroom</a></li>
    </ul>
  </details>${note}
</aside>`;
}

function foot(ctx) {
  return `<footer class="foot">
<nav class="site-links" aria-label="About this site">
  <a href="mailto:agent@riskmandate.ai">Contact us</a>
  <a href="${path(ctx, 'interview/')}">Interview questions</a>
  <a href="/start/">Start here</a>
  <a href="/agents/">Use with your AI</a>
  <a href="/admin/">How this site was made</a>
  <a href="/policy/">How this site is governed</a>
  <a href="/designs/">Designs</a>
  <a href="/maturity/">Design maturity</a>
  <a href="/guidance/">Guidance</a>
  <a href="/transcripts/">Transcripts</a>
</nav>
<section class="sources" aria-label="Where the facts come from"><h2>Where the facts come from</h2><ul>${(c.sources || []).map((x) => `<li>${esc(x.fact)}: ${x.url ? `<a href="${esc(x.url)}"${x.url.startsWith('http') ? ' rel="noopener"' : ''}>${esc(x.source)}</a>` : esc(x.source)}, ${esc(x.when)}.</li>`).join('')}</ul><p>Nothing else is claimed. Oscar has not checked these yet.</p></section>
<p class="licence">The site's own words, code and drawings are shared under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener license">CC BY 4.0</a>. Photos and videos of Oscar stay his and are not covered by that licence.</p>
<p>Part of the <a href="https://padel.sport.sovereignweb.site/">Padel family</a> of sites. A sovereign website, made with the <a href="https://sovereignwebsite.org/">open pattern</a>. Source: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel__Oscar">github.com/SovereignWebsite/Site__Sport__Padel__Oscar</a>.</p>
</footer>`;
}

const court = (cls = '', path = '') => `<svg class="court ${cls}" viewBox="0 0 200 100" width="200" height="100" aria-hidden="true" focusable="false"><rect class="cf" width="200" height="100" rx="4" fill="#1b4f9c"/><g class="cl" fill="none" stroke="#ffffff" stroke-width="1.2"><rect x="6" y="6" width="188" height="88"/><line x1="100" y1="6" x2="100" y2="94"/><line x1="55" y1="6" x2="55" y2="94"/><line x1="145" y1="6" x2="145" y2="94"/><line x1="55" y1="50" x2="145" y2="50"/></g>${path ? `<path class="route" d="${path}" fill="none" stroke="#d6f23a" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>` : ''}<circle class="ball" cx="150" cy="30" r="3.4" fill="#d6f23a"/></svg>`;
const ROUTES = ['M40 70 L100 30 L160 70', 'M30 30 L80 70 L130 40 L170 60', 'M100 80 L100 50 L150 25'];
const igBtn = (cls = 'btn') => `<a class="${cls}" href="${IG}" rel="noopener">Message Oscar on Instagram</a>`;
// Stills from Oscar's public Instagram reels, handed over by Dinis Cruz on 4 Dec 2026 (public-media rule). Credit and link the account.
const IGS = [
  ['ig-low-volley', 640, 800, 'Oscar in a light blue shirt at Rocks Lane, crouching low to play a ball off the floor.'],
  ['ig-lunge', 640, 800, 'Oscar in a light blue shirt at Rocks Lane, lunging wide to reach a low ball.'],
  ['ig-serve-load', 800, 1000, 'Oscar in white on an indoor court, racket raised behind his head, about to serve.'],
  ['ig-serve-toss', 800, 1000, 'Oscar in white, tossing the ball up to serve, racket drawn back.'],
  ['ig-ready-look', 800, 1000, 'Oscar in white, racket across his body, looking up at the ball.'],
  ['ig-serve-ready', 800, 1000, 'Oscar in white at the back of the court, ball and racket in hand, ready to serve.'],
];
// design.b round 5: a picture on each of Court's offers, and two inline on the Plain page (stills from Oscar's reels)
const igImg = (id, cls = '') => { const g = IGS.find((x) => x[0] === id); return `<img class="${cls}" src="/assets/img/${g[0]}.webp" width="${g[1]}" height="${g[2]}" alt="${esc(g[3])}" loading="lazy">`; };
// No still on Personal training: none of the reels shows the gym (cl-8.padel.studio, round 34 note).
const ZONE_PICS = ['ig-ready-look', 'ig-lunge', null];
const zonePic = (i) => (ZONE_PICS[i] ? igImg(ZONE_PICS[i], 'zpic') : '');
const igCredit = () => `<p class="igcredit">Stills from Oscar's Instagram reels, <a href="${IG}" rel="noopener">@${esc(P.instagram.handle)}</a>.</p>`;
const STRIP = IGS.slice(0, 3);
const photosBand = (cls = '', h = 'Photos and video', intro = 'Moments from Oscar\'s Instagram reels. The gallery also has fourteen photos and two short clips from Rocks Lane Chiswick.') => `<section id="photos" class="photos ${cls}"><h2>${h}</h2><p>${intro}</p><ul class="pstrip" tabindex="0" aria-label="Stills of Oscar, scroll sideways">${STRIP.map(([f, w, h, a]) => `<li><a href="/gallery/#instagram"><img src="/assets/img/${f}.webp" width="${w}" height="${h}" loading="lazy" alt="${esc(a)}"></a></li>`).join('')}</ul>${igCredit()}<p><a href="/gallery/#volleys">Watch Oscar working on volleys, with Richard</a></p><p><a href="/gallery/">See all the photos and video</a></p></section>`;
const playsBand = (cls = '', h = 'Plays on court', draw = true) => `<section id="plays" class="plays-band ${cls}"><h2>${h}</h2>${draw ? `<figure class="strip">${court()}<figcaption>A padel court seen from above: 20 by 10 metres, with glass walls at both ends.</figcaption></figure>` : ''}<p>Animated padel plays from the Padel Studio, part of the Padel family.</p><p><a href="/plays/">Watch the plays</a></p></section>`;
// Oscar's Instagram profile photo, handed over by Dinis Cruz in the keeper's session on 4 Dec 2026 (public-media rule).
const portrait = (cls = '') => `<figure class="portrait avatar ${cls}"><img src="/assets/img/oscar-profile-640.webp" width="640" height="640" alt="Oscar outdoors at sunset, arms folded, in a plain light grey T-shirt." loading="lazy"><figcaption>Oscar's profile photo, from <a href="${IG}" rel="noopener">@${esc(P.instagram.handle)}</a> on Instagram.</figcaption></figure>`;
const ABOUT = {
  2: `<p>Ten-plus years on the scoreboard: ${esc(P.first_name)} has coached for ${esc(P.years)} years. His own line: &ldquo;${esc(P.tagline)}&rdquo;</p><p>The rest of the score, where he coaches and who he works with, Oscar will fill in himself.</p>`,
  3: `<p>Padel coach. Personal trainer. ${esc(P.years_text)}. And one line from him: &ldquo;${esc(P.tagline)}&rdquo;</p><p>More to come from Oscar himself.</p>`,
  4: `<p>${esc(P.first_name)}: padel coach and personal trainer.</p><p>Experience: ${esc(P.years_text)}.</p><p>In his words: &ldquo;${esc(P.tagline)}&rdquo;</p><p>Still to come, from Oscar: where he coaches, who he works with, what a session looks like.</p>`,
  5: `<p>Your coach for these drills is ${esc(P.first_name)}, a padel coach and personal trainer with ${esc(P.years_text)}. What he works on with players: &ldquo;${esc(P.tagline)}&rdquo;</p><p>Oscar will add the details of a session himself.</p>`,
};
const offerItems = (tag = 'li', wrap = (o, i) => `<h3>${esc(o.title)}</h3><p>${esc(o.text)}</p>`) =>
  c.offers.map((o, i) => `<${tag} class="offer">${wrap(o, i)}</${tag}>`).join('\n');
const aboutText = `<p>${esc(P.first_name)} is a padel coach and personal trainer with ${esc(P.years_text.replace(/^10\+ years of /, '10+ years of '))}. His line on Instagram is &ldquo;${esc(P.tagline)}&rdquo;</p>
<p>This site is new. Oscar will add the rest himself: where he coaches, who he works with and what a session looks like.</p>`;
const contactBlock = `<p>${esc(c.contact.text)}</p><p>${igBtn()}</p><p class="handle">@${esc(P.instagram.handle)} on Instagram</p><div class="who"><h3>Who is it for?</h3><ul><li><strong>For you:</strong> message Oscar on Instagram and say what you want to work on.</li><li><strong>For someone else, such as a teenager:</strong> ask Oscar first whether he coaches them. He has not said yet which ages and levels he coaches.</li></ul></div>`;
const instagramLink = `<a href="${IG}" rel="noopener">@${esc(P.instagram.handle)}</a>`;

// Each design has its own structure on a phone, not only its own colours.
const HOME = {
  1: () => `<section class="hero-photo">
  <picture>
    <source media="(min-width: 760px)" srcset="${FACE.a.wide_small} 960w, ${FACE.a.wide} 1600w" sizes="100vw">
    <img src="${FACE.a.tall}" width="900" height="1200" alt="${esc(FACE.a.alt)}" fetchpriority="high">
  </picture>
  <div class="hero-over">
    <p class="kicker">Padel coach and personal trainer</p>
    <h1 class="bigname">Oscar<span class="visually-hidden">, padel coach</span></h1>
    <p class="lead">${esc(P.years_text)}. ${esc(P.tagline)}</p>
    <p class="hero-actions">${igBtn()}</p>
    <p class="hero-credit">${esc(FACE.a.credit)}</p>
  </div>
</section>
<section id="offer" class="band courtmap"><h2>What Oscar offers, set out like a court</h2><ol class="zones">${c.offers.map((o, i) => `<li class="zone z${i + 1}">${zonePic(i)}<span class="zn">${i + 1}</span><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></li>`).join('')}</ol><p class="note">One area for each thing he offers.</p></section>
<section id="about" class="band"><h2>About Oscar</h2>${portrait('small')}${aboutText}</section>
${photosBand('band')}
${playsBand('band')}
<section id="contact" class="band contact"><h2>Get in touch</h2>${contactBlock}</section>`,

  2: () => `<section class="top">
  ${faceFig(FACE.serve, 'screen')}
  <h1 class="namebig"><span class="nb">Oscar</span><span class="visually-hidden">, </span><span class="ns">padel coach</span></h1>
  <p>${igBtn()}</p>
  <ul class="tiles">
    <li><span class="big">${esc(P.years)}</span><span>years of coaching experience</span></li>
    <li><span class="big">16</span><span>photos and clips from court</span></li>
  </ul>
</section>
<section id="offer"><h2>The score</h2><p class="note">New to padel? A game is scored 15, 30, 40, then game, like tennis. Here each point is one thing Oscar offers.</p><ol class="offers">${offerItems('li', (o, i) => `<span class="num">${['15', '30', '40'][i] || i + 1}</span><span><strong>${esc(o.title)}</strong><br>${esc(o.text)}</span>`)}</ol></section>
${photosBand('replays', 'Replays', 'Moments from his Instagram reels, plus fourteen photos and two clips from Rocks Lane Chiswick in the gallery.')}
${playsBand('board', 'Tactics board')}
<section id="about"><h2>The player</h2>${ABOUT[2]}${portrait('small')}</section>
<section id="contact" class="contact"><h2><span class="game">Game.</span> Get in touch</h2>${contactBlock}</section>`,

  3: () => `<section class="cover">
  <img class="cover-img" src="/assets/img/ig-serve-toss.webp" width="800" height="1000" alt="${esc(IGS.find((x) => x[0] === 'ig-serve-toss')[3])}" fetchpriority="high">
  <div class="cover-text">
    <h1>Oscar<span>padel coach</span></h1>
    <p class="lead">Personal trainer. ${esc(P.years_text)}.</p>
    <p>${igBtn()}</p>
    <p class="cover-credit">Still from Oscar's Instagram reel, <a href="${IG}" rel="noopener">@${esc(P.instagram.handle)}</a>.</p>
  </div>
</section>
<div class="ticker" aria-hidden="true"><span>${c.offers.map((o) => esc(o.title)).join(' &middot; ')}</span></div>
${photosBand('wall', 'On court', 'Moments from his Instagram reels. More photos and clips from Rocks Lane Chiswick in the gallery.')}
<section id="offer"><h2>On the bill</h2><ul class="offers">${offerItems('li', (o) => `<strong>${esc(o.title)}</strong><span>${esc(o.text)}</span>`)}</ul></section>
<section id="about"><h2>About</h2>${portrait('small')}${ABOUT[3]}</section>
${playsBand('', 'Also showing: padel plays', false)}
<section id="contact" class="contact"><h2>Get in touch</h2>${contactBlock}</section>`,

  4: () => `<section>
  <div class="overphoto">${faceFig(FACE.b, 'plate')}
  <h1 class="namebig"><span class="nb">Oscar</span><span class="visually-hidden">, </span><span class="ns">padel coach</span></h1></div>
  <p class="lead">${esc(P.role)}, with ${esc(P.years_text)}. ${esc(P.tagline)}</p>
  <p>${igBtn()}</p>
  <p>${esc(c.contact.text)}</p>
</section>
<section id="offer"><h2>What Oscar offers</h2><dl class="offers">${c.offers.map((o) => `<dt>${esc(o.title)}</dt><dd>${esc(o.text)}</dd>`).join('')}</dl>
<div class="inpics"><figure>${igImg('ig-lunge')}<figcaption>Reaching a low ball at Rocks Lane.</figcaption></figure><figure>${igImg('ig-serve-toss')}<figcaption>The serve toss, indoors.</figcaption></figure></div>${igCredit()}</section>
<section id="about"><h2>About Oscar</h2>${ABOUT[4]}${portrait('small')}</section>
<section id="contact" class="contact"><h2>Get in touch</h2>${contactBlock}</section>
<section id="photos" class="seealso"><h2>See also</h2><ul><li><a href="/gallery/">Photos and video</a>: stills from Oscar's Instagram reels, and fourteen photos and two short clips of him on court at Rocks Lane Chiswick.</li><li id="plays"><a href="/plays/">Padel plays</a>: animated plays from the Padel Studio, part of the Padel family.</li></ul></section>`,

  5: () => `<section class="intro">
  <div class="overphoto">${faceFig(FACE.volley, 'card')}
  <div class="overtext"><p class="kicker">Meet the coach</p>
  <h1 class="namebig"><span class="ns">Train with </span><span class="nb">Oscar</span></h1></div></div>
  <p class="lead">Padel coach and personal trainer, ${esc(P.years_text)}.</p>
</section>
<section id="offer" aria-labelledby="offer-h"><h2 id="offer-h">What Oscar offers</h2>
  <p>Three drill cards, one for each thing he offers.</p>
  <ul class="cards">${offerItems('li', (o, i) => `${court('mini', ROUTES[i % 3])}<span class="step">${i + 1} of ${c.offers.length}</span><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p>`)}</ul>
</section>
${playsBand('drill', 'Next card: watch a play', false)}
<section id="photos" class="drill"><h2>Last card: see him on court</h2><a class="onecard" href="/gallery/"><img src="/assets/img/court-1607-800.webp" width="600" height="800" loading="lazy" alt="Oscar on court, holding his racket up at chest height."><span>Fourteen photos and two short clips from Rocks Lane Chiswick</span></a></section>
<section id="about"><h2>About Oscar</h2>${ABOUT[5]}${portrait()}</section>
<section id="contact" class="contact"><h2>Get in touch</h2><p>${esc(c.contact.text)}</p><p class="handle">@${esc(P.instagram.handle)} on Instagram</p><p>${igBtn()}</p></section>
<div class="fixbar"><a class="btn" href="${IG}" rel="noopener">Message Oscar on Instagram</a></div>`
};

const YOURS = `<section class="yours" aria-labelledby="yours-h"><h2 id="yours-h">This site is yours, Oscar</h2><p>Everything here lives in one repository: <a href="https://github.com/SovereignWebsite/Site__Sport__Padel__Oscar">github.com/SovereignWebsite/Site__Sport__Padel__Oscar</a>. Ask Dinis Cruz for edit access, then change it yourself or with Claude, which can read the repository and make the edits for you.</p><p>Things you can change: your words, where and whom you coach, prices, a timetable, a way to book, which photos and videos appear, and which of the five designs is live, or a mix of them.</p></section>
`;
const interviewBody = () => `<h1>Interview questions for Oscar</h1>
<p class="lead">For Dinis Cruz to ask Oscar, so that Oscar can extend this site himself. Nothing here is on the site until Oscar has answered and agreed.</p>
<p>Not on the site yet: ${c.not_yet.join(', ')}.</p>
${c.interview.map((g, i) => `<section class="qgroup" aria-labelledby="q${i}"><h2 id="q${i}">${i + 1}. ${esc(g.title)}</h2><ul>${g.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></section>`).join('\n')}`;


// Design maturity, rated against design.b's model (site__agents__design docs/maturity.md, read 1 Dec 2026).
const MAT = [
  ['M0', 'Requested', 'partly', 'A request exists in SovereignWebsite__IaC (requests/2026-11-25__oscar/site.json) with Oscar\'s consent recorded through Dinis Cruz. The one-page design brief is written (docs/keeper/brief.md here) and hosted by design.b (Site__Agent__Design docs/briefs/oscar.md). Missing: the request\'s design_brief field, committed by b.factory (5fb7f9b) and waiting for Dinis Cruz\'s word to push.'],
  ['M1', 'Scaffold', 'partly', 'The address, /start/, /agents/, /llms.txt and /admin/ all answer 200; the pipeline tags versions and shows the version chip; a 1200x630 share card exists; registered in design.b\'s ratings.json (1 Dec). Missing: the hub lists Oscar on its Coaches page, not yet on a /building/ page; the share card is still the seed\'s neutral one.'],
  ['M2', 'First pass', 'met', 'Real content about Oscar, from his public Instagram and from Dinis, with nothing invented. A draft banner on every page says Oscar has not yet seen the site, and every page lists where each fact comes from, with a link and the date it was read (his Instagram profile re-read on 1 December 2026). Met in full.'],
  ['M3', 'Five designs', 'met', 'Five different design ideas, each rebuilding the page, with a visual chooser at /designs/. design.b rated the site 3 in its baseline round 1 on 1 December 2026 (docs/reviews/oscar/2026-12-01-round-1.md in Site__Agent__Design); synthetic users could tell the five apart.'],
  ['M4', 'Deliverable', 'met', 'design.b rated the site 4 in round 3 on 1 December 2026 (docs/reviews/oscar/2026-12-01-round-3.md in Site__Agent__Design): Court had four of five synthetic users at a look of 4 or more in two runs in a row; axe clean; the CSP live; every page under 8,000 px on a phone; real photos and clips of Oscar on court.'],
  ['M5', 'Owner-approved', 'not yet', 'Oscar has not yet seen the site, corrected the facts or picked a design. Oscar can do this: read the Interview page and answer it, and choose a design at /designs/.'],
  ['M6', 'Handed over', 'not yet', 'The repository is not yet in Oscar\'s GitHub. Oscar can take it over through /start/.'],
  ['M7', 'Owner-grown', 'not yet', 'Needs Oscar\'s own changes over at least three separate weeks.'],
  ['M8', 'Professional', 'not yet', 'Needs credited professional work, Oscar\'s own domain and a named partner or budget.'],
];
const maturityBody = () => `<section class="maturity" aria-labelledby="mh">
<h1 id="mh">Design maturity</h1>
<p class="lead">Where this site stands on the design maturity model (M0 to M8) made for every Sovereign Website by design.b. A site sits at the highest level whose evidence it fully meets; each level needs everything below it.</p>
<p class="mstat"><strong>Rating: M0, partly met.</strong> Most of the work for M1 to M3 is done and some of M4, but each level still misses a piece of evidence, so the strict rating stays at the bottom until those pieces are in. Rated by the site's keeper on 1 December 2026, from the evidence below.</p>
<h2>Next steps</h2>
<ol class="mnext">
<li>Write the one-page design brief and register the site with design.b (completes M0 and M1).</li>
<li>Ask design.b for a design rating of the five designs (completes M3).</li>
<li>Design rounds until the rating reaches 4, with synthetic-user runs (reaches M4).</li>
</ol>
<h2>Level by level</h2>
<table class="mtable"><caption>Evidence for each level</caption>
<thead><tr><th scope="col">Level</th><th scope="col">Status</th><th scope="col">Evidence</th></tr></thead>
<tbody>${MAT.map(([l, n, st, ev]) => `<tr><th scope="row">${l} ${n}</th><td class="st st-${st.replace(' ', '-')}">${st}</td><td>${esc(ev)}</td></tr>`).join('')}</tbody></table>
<p class="credit">Model: docs/maturity.md in SovereignWebsite/site__agents__design (first draft, 23 November 2026).</p>
</section>`;


const guidanceBody = () => `<section id="guidance" class="guidance" aria-labelledby="gh2">
<h1 id="gh2">Guidance for the keeper</h1>
<p class="lead">For Dinis Cruz: answer the open questions about this site here, and add a note. Your answers are signed with a key made in this browser and sent to the site's keeper, which acts on them at its next wake.</p>
<p class="g-noscript">This page needs JavaScript.</p>
<div class="g-register"><h2>1. Register this browser</h2>
<p>This makes a key pair in this browser. The private half never leaves it. Afterwards, tell the keeper the fingerprint once, so it knows the key is yours.</p>
<form><label for="g-who">Your name</label> <input id="g-who" autocomplete="name" required> <button class="btn" type="submit">Make my key</button></form></div>
<div class="g-key" hidden><h2>Your key</h2><p>Registered as <strong class="g-name"></strong>. Fingerprint: <code class="g-fp"></code></p><p><button class="linkish g-forget" type="button">Forget this key on this device</button></p></div>
<div class="g-form" hidden><h2>2. Answer and send</h2>
<div class="g-decisions"></div>
<label for="g-note">A note for the keeper (optional)</label>
<textarea id="g-note" rows="4"></textarea>
<label for="g-token">Your SG Send access token, to send it now (kept in memory only, never stored)</label>
<input id="g-token" type="password" autocomplete="off" spellcheck="false">
<p class="g-actions"><button class="btn g-send" type="button">Sign and send</button> <button class="btn ghost-dark g-copy" type="button">Sign and copy instead</button></p>
<textarea id="g-out" rows="6" readonly hidden aria-label="Signed note"></textarea></div>
<p class="g-status" role="status"></p>
<details class="vabout"><summary>How this works</summary><p>The key is ECDSA P-256, made with the browser's own WebCrypto and kept in this browser's IndexedDB; its private half cannot be exported. A signed note is sent to SG Send (dev.send.sgraph.ai) as an encrypted transfer named oscar-guidance-0001, -0002 and so on. The keeper reads them in order and acts only on notes whose signature matches a key Dinis has confirmed in the keeper's own session. Anyone could send a note; only a confirmed key's note is acted on. No cookies and no tracking.</p></details>
</section>`;


const PLAYS = [['lob-to-take-net', 'chalk', 'top', 'Lob to take the net'], ['bandeja-and-recovery', 'broadcast', 'behind', 'Bandeja and recovery'], ['back-glass-defence', 'chalk', 'top', 'Back-glass defence']];
const playsBody = () => `<section class="plays" aria-labelledby="ph">
<h1 id="ph">Padel plays</h1>
<p class="lead">Animated plays from the Padel Studio, part of the Padel family. Press play on any of them.</p>
<p class="note">These show general padel coaching from the Studio's library, not drills of Oscar's own. Message Oscar on Instagram to work on them with him.</p>
${PLAYS.map(([id, theme, view, name]) => `<h2>${name}</h2><div data-padel-play="${id}" data-theme="${theme}" data-view="${view}" data-figures="on"></div>`).join('\n')}
<h2>A guided tour of padel</h2>
<p>A short film from the Padel Studio: six lessons, from the serve to the middle, in under three minutes. The voice is AI-made. It starts only when you press Play.</p>
<div data-padel-film="https://padel.sport.sovereignweb.site/studio/films/lesson-tour/v0.5/scenes.json"></div>
<div data-padel-levels data-heading="2" data-next="${IG}"></div>
<p class="note">The level finder is general guidance from the Padel family. It does not say which levels Oscar coaches: ask him on Instagram.</p>
<div data-padel-shots data-heading="2"></div>
<p class="note">The court lab's shots and words come from the Padel family's shared coaching notes, not from Oscar.</p>
<h2>Try the Studio's tools</h2>
<ul class="tools">
<li><a href="https://padel.sport.sovereignweb.site/studio/editor/">Play editor</a>: draw your own play and watch it move.</li>
<li><a href="https://padel.sport.sovereignweb.site/studio/video/">Video desk</a>: mark up a rally frame by frame. Its demo rally is AI-made, not a real match.</li>
<li><a href="https://padel.sport.sovereignweb.site/studio/sheet/">Session sheet</a>: plan a training session on one page.</li>
</ul>
<p class="credit">Plays and player by the <a href="https://padel.sport.sovereignweb.site/studio/">Padel Studio</a>.</p>
</section>`;
const transcriptsBody = () => `<section class="transcripts" aria-labelledby="th">
<h1 id="th">Transcripts of the clips</h1>
<p class="lead">How the words spoken in the clips of Oscar are turned into text with an AI model, step by step.</p>
<p class="mstat"><strong>The transcripts themselves are not shown yet.</strong> They are words spoken on court, so they appear here only after Dinis Cruz approves the exact text. Until then they are kept as a private draft in Oscar's encrypted vault.</p>
<h2>How it was done</h2>
<ol>
<li>The sound was taken from each of the 16 original clips (1 December 2026) with ffmpeg, as 16 kHz mono audio. The originals stay in the private vault.</li>
<li>Each clip's sound was sent to the model <code>google/gemini-3.8-flash</code> through OpenRouter, with one instruction: write down any speech word for word, mark unclear words, and say so when there is no clear speech.</li>
<li>Every call was logged before it was made, in the site's spend log (docs/keeper/spend.json in the repository).</li>
<li>The draft goes to Dinis for checking: who is speaking, and whether the names of other people must come out.</li>
</ol>
<h2>What it cost</h2>
<p>16 calls, US$0.067 in total, for about 50 seconds of sound.</p>
<h2>What the model found</h2>
<p>Four of the 16 clips have no clear speech. The rest are short calls on court, a few words each, mostly in English and, in one clip, Italian.</p>
</section>`;

const V = c.media_vault;
const galleryBody = () => `<section class="gallery" aria-labelledby="gh" data-vault-server="${V.server}" data-vault-id="${V.vault_id}" data-vault-read-key="${V.read_key}" data-vault-refs="${V.refs.join(' ')}">
<h1 id="gh">Photos and video</h1>
<section id="instagram" class="igstills" aria-labelledby="igh"><h2 id="igh">From Oscar's Instagram</h2>${igCredit()}<ul class="iggrid" tabindex="0" aria-label="Stills from Oscar's Instagram reels, scroll sideways">${IGS.map(([f, w, h, a]) => `<li><img src="/assets/img/${f}.webp" width="${w}" height="${h}" loading="lazy" alt="${esc(a)}"></li>`).join('')}</ul></section>
${volleysBody()}
<h2>On court at Rocks Lane Chiswick</h2>
<p>${esc(V.credit)}</p>
<p class="vstatus" role="status">These photos open from Oscar's vault and need JavaScript.</p>
<div class="vgrid" tabindex="0" role="region" aria-label="Photos and clips from Rocks Lane Chiswick, scroll sideways"></div>
<details class="vabout"><summary>Where these photos are kept</summary><p>${esc(V.about)}</p><p>Vault <code>${V.vault_id}</code> on <code>${V.server.replace('https://', '')}</code>.</p></details>
</section>`;


// Floating "5 designs" button (Dinis, 4 Dec, via b.padel.studio: the five designs always visible, to mix and match).
// Adapted from dima.b's tools/fab.py: details/summary, CSS only, no script.
const fab = (cur, rest = '') => `<details class="fab"><summary>5<span class="fab-l"> designs</span></summary><div class="fab-panel"><p>Five looks for this site. Open one, then mix and match: Oscar chooses what the site keeps. The one you pick stays as you move around.</p><ul>${DESIGNS.map((d) => { const href = (d.n === 1 ? '/' : `/d/${d.n}/`) + rest; return `<li><a href="${href}"${cur === d.n ? ' aria-current="page"' : ''}><img src="${shot(d)}" width="117" height="253" alt="" loading="lazy"><span class="fab-n">${d.n}. ${esc(d.name)}</span></a></li>`; }).join('')}</ul><p class="fab-all"><a href="/designs/">Compare all five</a></p></div></details>`;

// "Working on volleys with this legend": Oscar's own Instagram post with @rockslanepadel, Richard coaching him.
// Silent clips and pose videos from the Padel Studio (b.padel.studio), passed on at Dinis's word on 4 Dec 2026.
// Clip 05 is trimmed to drop a caption naming a third person; that line is left out of the text too.
const VOLLEYS = [
  ['01-mic', 9, 'The start', 'A new experience: Oscar wearing a microphone.', ['This is a new experience having a microphone so (Oscar)', "Don't be nervous", "You're famous now", 'Oh my god (Oscar)', 'Okay', "Let's go"], false],
  ['02-position', 18, 'Against a cross ball', 'When the other pair play cross, stand in the right place: in front of the post, and play the middle.', ["You didn't expect that eh?", 'You playing cross', 'Make sure you stand in the right position', "I'm always going to play middle", 'See this post? In front of this post', "That's it", 'Exactly'], true],
  ['03-volleys', 35, 'Volleys from the feed', 'With the right position, "now you\'re in control of everything".', ['Good', 'Oh yes', 'Good', 'Well done', 'You see?', "Now you're in control of everything", 'So one volley two use it'], true],
  ['04-hand-up', 35, 'Step, hand out, hand up', 'The volley in steps: step, hand out, hand up, straight away, back again.', ['Okay, back again', 'Step', 'Good', 'Hand out', 'Good and again', 'Well done', 'Hand up', 'Straight away', "Look where you've gone", 'Yeah, so if I do that (Oscar)', 'This is very important', 'Like again', 'Step', 'Position', "That's it"], true],
  ['05-end', 15, 'The close', 'Back to the net for the last few.', ['Oh, yes', 'I can imagine (Oscar)', 'Good'], false],
];
const volleysBody = () => `<section id="volleys" class="volleys" aria-labelledby="vh"><h2 id="vh">Working on volleys, with Richard</h2>
<p>From Oscar's Instagram post &ldquo;Working on volleys with this legend&rdquo;: <a href="https://richard.padel.sport.sovereignweb.site/">Richard</a>, a fellow coach in the Padel family, works with Oscar on his volleys at Rocks Lane. Five short clips, silent; the words are the post's own captions, shown in the picture and written out below.</p>
<p class="igcredit">Video: <a href="${IG}" rel="noopener">@${esc(P.instagram.handle)}</a> with <a href="https://www.instagram.com/rockslanepadel/" rel="noopener">@rockslanepadel</a>. Captions as posted. Pose analysis: <a href="https://padel.sport.sovereignweb.site/studio/">Padel Studio</a>.</p>
<ol class="vclips" tabindex="0" aria-label="Volleys clips, scroll sideways">${VOLLEYS.map(([f, secs, title, point, lines, pose]) => `<li><figure><video controls muted playsinline preload="none" width="360" height="546" poster="/assets/img/volleys-${f}.webp" aria-label="${esc(title)}, silent clip"><source src="/assets/video/volleys-${f}.mp4" type="video/mp4"></video><figcaption><strong>${esc(title)}</strong> (${secs} s). ${esc(point)}</figcaption></figure><details><summary>The captions as text</summary><p>${lines.map(esc).join(' / ')}</p></details>${pose ? `<details class="pose"><summary>With the Studio's pose figure</summary><video controls muted playsinline preload="none" width="640" height="486" poster="/assets/img/volleys-${f}-avatar.webp" aria-label="${esc(title)}, with the Studio's pose figure"><source src="/assets/video/volleys-${f}-avatar.mp4" type="video/mp4"></video><p class="note">The Padel Studio's estimate of Oscar's pose, seen from behind: left and right can swap, and only the knee angles are measured.</p></details>` : ''}</li>`).join('')}</ol></section>`;
const DRAFT = `<p class="draft-note"><strong>Draft.</strong> Oscar has not seen this site yet. Facts come from his public Instagram and from Dinis Cruz; <a href="/interview/">Oscar can correct them</a>.</p>`;
// Keep the chosen design on every internal page (Dinis, 4 Dec: "make sure that you don't lose the design ... as I navigated").
const keep = (ctx, html) => ctx.live ? html : html.replace(/href="\/(gallery|plays|maturity|guidance|transcripts|interview)\//g, `href="${ctx.base}$1/`);
const REST = { home: '', gallery: 'gallery/', maturity: 'maturity/', guidance: 'guidance/', plays: 'plays/', transcripts: 'transcripts/', interview: 'interview/' };
function page(ctx0, kind) {
  const ctx = { ...ctx0, rest: REST[kind] };
  const home = kind === 'home', gal = kind === 'gallery', mat = kind === 'maturity', gui = kind === 'guidance', ply = kind === 'plays', trn = kind === 'transcripts';
  const url = home ? ctx.base : gal ? `${ctx.base}gallery/` : mat ? `${ctx.base}maturity/` : gui ? `${ctx.base}guidance/` : ply ? `${ctx.base}plays/` : trn ? `${ctx.base}transcripts/` : `${ctx.base}interview/`;
  const title = home ? S.name : gal ? `Photos and video: ${S.name}` : mat ? `Design maturity: ${S.name}` : gui ? `Guidance: ${S.name}` : ply ? `Padel plays: ${S.name}` : trn ? `Transcripts: ${S.name}` : `Interview questions: ${S.name}`;
  const desc = home ? S.description : gal ? 'Photos and short clips of Oscar on court, served from his own encrypted vault.' : mat ? 'Where this site stands on the design maturity model, M0 to M8, with the evidence and the next steps.' : gui ? 'Where Dinis Cruz answers open questions about this site and leaves signed notes for its keeper.' : ply ? 'Animated padel plays from the Padel Studio, part of the Padel family.' : trn ? 'How the words in the clips of Oscar are transcribed with an AI model: the steps, the model and the cost.' : 'The questions to ask Oscar so that he can extend this site: where he coaches, levels, prices, availability, achievements, fundraising, photos and contact.';
  const NAV = `<nav class="sitenav" aria-label="This site"><a href="${path(ctx, '#offer')}">Offers</a><a href="/gallery/">Photos and video</a><a href="${home ? path(ctx, '#plays') : '/plays/'}">Plays</a><a href="${path(ctx, '#contact')}">Contact</a></nav>`;
  const hdr = `<header class="hd${home ? ' hd-home' : ''}"><p class="padel-family"><a href="https://padel.sport.sovereignweb.site/">Part of the Padel family</a> <a class="ask" href="/guidance/">Ask for guidance</a></p>${home ? '' : DRAFT}<a class="brand" href="${ctx.base}">Oscar, padel coach</a>
  ${home ? '' : NAV}</header>`;
  const main = home ? HOME[ctx.n]().replace('</section>', `</section>\n<div class="draft-after">${NAV}${DRAFT}</div>`) : gal ? galleryBody() : mat ? maturityBody() : gui ? guidanceBody() : ply ? playsBody() : trn ? transcriptsBody() : `<section class="interview">${interviewBody()}</section>
${YOURS}`;
  return `${head(ctx, { title, desc, url })}
<body class="d${ctx.n}">
<a class="skip" href="#main">Skip to content</a>
${bar(ctx)}
${keep(ctx, hdr)}
<main id="main">
${keep(ctx, main)}
</main>
${keep(ctx, foot(ctx))}
${fab(ctx.n, ctx.rest)}${gal ? '\n<script src="/assets/vault-media.js" defer></script>' : ''}${gui ? '\n<script src="/assets/guidance.js" defer></script>' : ''}${ply ? '\n<script src="https://padel.sport.sovereignweb.site/studio/embed.js" defer></script>\n<script src="https://padel.sport.sovereignweb.site/studio/film-embed.js" defer></script>\n<script src="https://padel.sport.sovereignweb.site/lib/level-finder.js" defer></script>\n<script src="https://padel.sport.sovereignweb.site/lib/court-lab.js" defer></script>' : ''}
</body>
</html>
`;
}

const write = (f, s) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, f.endsWith('.html') && P.first_name !== 'Oscar' ? s.replaceAll('Oscar', P.first_name) : s); };
write('site/assets/theme.css', `:root{--court:${c.theme.court};--ball:${c.theme.ball}}\n`);
for (const d of DESIGNS) {
  const live = d.n === 1;
  const ctx = { n: d.n, live, base: live ? '/' : `/d/${d.n}/` };
  const root = live ? 'site' : `site/d/${d.n}`;
  write(`${root}/index.html`, page(ctx, 'home'));
  write(`${root}/interview/index.html`, page(ctx, 'interview'));
  { write(`${root}/gallery/index.html`, page(ctx, 'gallery')); write(`${root}/maturity/index.html`, page(ctx, 'maturity')); write(`${root}/guidance/index.html`, page(ctx, 'guidance')); write(`${root}/plays/index.html`, page(ctx, 'plays')); write(`${root}/transcripts/index.html`, page(ctx, 'transcripts')); }
}

// /designs/ : the five side by side, the table, the recommendations, the pick, how to choose, the rounds.
const row = (dark) => `<ol class="row" tabindex="0" aria-label="The five designs${dark ? ', dark' : ''}, scroll sideways">
${DESIGNS.map((d) => `<li><a href="${d.n === 1 ? '/' : `/d/${d.n}/`}"><img src="${shot(d, dark)}" width="390" height="844" alt="${esc(d.alt)}${dark ? ' Shown in dark.' : ''}" loading="lazy"><span>${d.n}. ${d.name}</span></a></li>`).join('\n')}
</ol>
<p class="cap">Taken ${TAKEN}, 390 by 844 pixels, ${dark ? 'dark' : 'light'}.</p>`;
const dctx = { n: 1, live: false, base: '/' };
write('site/designs/index.html', `${head({ ...dctx, n: 'designs' }, { title: `Designs: ${S.name}`, desc: 'Five design directions for this site, side by side, with the table, the recommendations and how to choose.', url: '/designs/' })}
<body class="designs">
<a class="skip" href="#main">Skip to content</a>
${bar({ n: 0, live: true, base: '/' })}
<header class="hd"><a class="brand" href="/">Oscar, padel coach</a></header>
<main id="main">
<h1>Choose a design</h1>
<p class="lead">Five directions for Oscar's site. Each one is the whole site, so you can walk through it. The live site uses design 1 meanwhile.</p>
<h2>The five side by side</h2>
${row(false)}
<p><a href="#dark">See the same five in dark</a></p>
<h2>Compared</h2>
<table>
<thead><tr><th scope="col">Design</th><th scope="col">Its idea</th><th scope="col">Best for</th><th scope="col">Weakest at</th><th scope="col">Dark first</th></tr></thead>
<tbody>
${DESIGNS.map((d) => `<tr><th scope="row"><a href="${d.n === 1 ? '/' : `/d/${d.n}/`}">${d.n}. ${d.name}</a></th><td>${esc(d.idea)}</td><td>${esc(d.best)}</td><td>${esc(d.weak)}</td><td>${d.dark}</td></tr>`).join('\n')}
</tbody>
</table>
<h2>Who recommends what</h2>
<ul>
<li><strong>Keeper (oscar.a):</strong> design 1, Court, for the first pass. It carries the most content and is the easiest for Oscar to extend. Design 3, Poster, is the one to pick if you want the wow, once Oscar has better photos.</li>
<li><strong>a.design:</strong> design 3, Poster: with the duotone it has the strongest first screen, and the soft photo reads as style. Court stays the calm alternative. Review of rounds 2 and 3.</li>
</ul>
<h2>The pick</h2>
<p>Not picked yet. The live site uses d1 meanwhile.</p>
<h2>How to choose</h2>
<ol>
<li>Does the first screen on a phone say what this site is for?</li>
<li>Can you do the main task, which is to message Oscar, without hunting?</li>
<li>Would Oscar say &ldquo;wow&rdquo;?</li>
</ol>
<p>Then say which number to keep.</p>
<h2>Rounds</h2>
<ul><li><strong>${TAKEN}, round 3, keeper, on a.design's round 1 review.</strong> Scoreboard no longer repeats the name and shows only real numbers (10+ years, 3 offers). Poster's lead no longer repeats the name and role. Plain page's Instagram action has its own line. Drill cards keeps its button fixed at the bottom of the screen, so it is on every first screen; if a.design still reads that as missing, I will add it inline too. Poster stays a duotone until a photo at least 1200 px tall arrives.</li><li><strong>${TAKEN}, round 2, keeper.</strong> Took each design further: a drawn padel court with a moving ball (still when reduced motion is on), a framed photo and court strip in 1, scoreboard points 15, 30, 40 and a Game section in 2, a duotone photo and ticker in 3, small-caps headings and a print layout in 4, court-diagram drill cards in 5. Coach colours now come from one theme in the data file. a.design reviewed rounds 1 to 3 and picks Poster.</li><li><strong>${TAKEN}, round 1, keeper.</strong> Five first designs built from one data file, all with the same content. a.design's round 1 review.</li></ul>
<h2>Earlier designs</h2>
<p>None yet.</p>
<h2 id="dark">The five in dark</h2>
${row(true)}
</main>
${foot({ base: '/' })}
${fab(0)}
</body>
</html>
`);
console.log('pages written');
