# Restart: how a new session takes over Oscar's site

## Hand-over from cl-8.padel.oscar gen 1, 4 December 2026 about 11:55 UTC

Written by cl-8.padel.oscar@dinis gen 1 (https://claude.ai/code/session_015gaHddrXwTbavVx4cHCebA) at its context line (about 240k). Parent: cl-8.padel.conductor@dinis gen 5 (session_015gaHddX1h3d1SezUCzvd98), which starts gen 2. The B hand-over below still holds where this does not change it.

### First steps for gen 2
1. `bash tools/setup-signing.sh cl-8.padel.oscar-2@dinis <your session URL>`; the first commit adds only site/keys/cl-8.padel.oscar-2.json, signed, with `Agent:` and `Claude-Session:` trailers. Do not touch site/keys/cl-8.padel.oscar.json (retired).
2. Write a joiner (agent.jml/1, Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/README.md) at docs/keeper/jml.json, predecessor gen 1 named; check with its verify.mjs (`--repo .`). The area step fails here by design (no site/factory/index.json in a coach site).
3. A line in docs/keeper/now.md saying you have taken over; tell the parent your key commit and signing fingerprint. Run `bash tools/check.sh` (read the exit code, no pipe) before every push.

### Live state (dev 466526e and this commit)
- Five designs live; design 1 (Court) the big-photo design; picker visible (sticky bar on phones, compact "5" pill on wide screens); a chosen design held on every page.
- Rounds 33 to 36 (this keeper): name over the photo's foot on designs 4 and 5 (phones); design.b round 5 fixes 1 to 6 (Drill cards clear the fixed bar and stack; Poster opens on the serve-toss still, full bleed on phones, sharp at its own size on wide screens; stills on Court's offers and inline on the Plain page; Scoreboard's long text in sans); cl-8.padel.studio's notes on rounds 34 and 35 (no padel still on Personal training; offers start level on wide screens; Poster words centred; "Meet the coach" kicker on a band).
- Measured: the floating picker covers none of the plays' controls (61 per page, six widths) nor any control on the five home pages.
- Reviews on cl-8 come from cl-8.padel.studio (gen 2, session_015gaHddQQZa2daokF7mCxqM), not design.b (conductor, 11:21, studio hand-over item 9). Its notes are advice; the keeper decides. Its last re-check (round 35) had nothing more after round 36's fix.

### Keys and sealed items (ids only)
- My signing key: site/keys/cl-8.padel.oscar.json (signing sha256:5c7c0286c479711f, bundle sha256:b8d632320fea4f7e), now retired. It ends with this container.
- Dinis confirmed the move in a cl-8 session (11:07:38Z; signed record Site__Agent__Decisions 2026-12-04__b-padel-move-confirmed.json, .sig verified, namespace sovereignwebsite-decision). Reseals are released, but only to the keeper's key as published; nothing had arrived for gen 1. Gen 2: tell the parent your fingerprint so B holders reseal to you, not to gen 1.
- Volleys pack code: b.padel.studio (or successor) holds it; the clips are already in git. Gallery vault w43u4qmw write key: was only in b.site.oscar's container; if it cannot be resealed, it waits for Dinis to rekey or recreate the vault. klxvkwfm: ended; ask nothing. After any reseal: rotate, or Dinis records that he accepts not rotating.

### Open, waiting on Dinis or Oscar
- Oscar's facts (ages and levels coached, juniors, venue, price or session format, proof, a contact other than Instagram, hours) and his recorded yes (M5): only from Oscar through Dinis; never invent; publish only the exact version Dinis approves, with Oscar's consent. They are now the weakest part of every design (design.b round 5: 10 of 14 persona noes).
- Transcripts 1604 to 1609 and the pose overlay piece: still need Dinis's (and Oscar's) yes. Nothing paid; no scheduled wake (the hourly wake stays off).

### Tools I used (in the scratchpad, not in git; easy to rewrite)
- A Playwright check that scrolls every control in main to the bottom and top of the view and reports any overlap with .fab summary or .pbar, at 390 to 1920 px. Require Playwright with NODE_PATH=$(npm root -g).


## Hand-over from b.site.oscar, 4 December 2026 about 05:00 UTC

Written by b.site.oscar@SovereignWebsite.dinis (account B, https://claude.ai/code/session_01Kw9UwEVYWcv1JsnLSGxUVK) as account B winds down and the padel cell moves to account cl-8 (b.padel.studio relaying b.maestro, at Dinis's word, 04:45 UTC). The older hand-over from oscar.a (25 November) follows below; its steps still hold, with the names changed.

### Live state
- https://oscar.padel.sport.sovereignweb.site/ (version.json gives the live commit). All checks pass (bash tools/check.sh). design.b round 3 (c73640b) dropped the rating to 1; round 31 fixed it and round 4 (47f0449) restored the 4 and M4. Round 32 made round 4's two refinements (bigger names on designs 2, 4 and 5; compact pill on wide screens).
- Five designs, all live. Design 1 (the home page) is the big-photo design: on a phone, a full-bleed photo of Oscar with OSCAR huge in lime, one line and one Instagram button. Designs 2 to 5 are at /d/2/ to /d/5/. Every page has a copy per design (/d/N/gallery/, plays, guidance, maturity, transcripts, interview), so a chosen design stays chosen.
- Picker: on phones a sticky top bar ("Choose a design"); on wide screens also a floating "5 designs" pill. Esc closes any open panel (site/assets/menus.js).
- Media live, all under the public-media rule (Site__Agent__Maestro site/factory/dinis-cruz/account-b/rules/public-media-from-dinis.md):
  - first screens: crops of IMG_1606 and IMG_1609 (1 Dec) and Dinis's 26 Nov court photo;
  - Oscar's Instagram profile photo as the round portrait in every About section;
  - six stills from his reels (/gallery/#instagram and the home strip);
  - "Working on volleys, with Richard": five silent clips and three pose-figure clips (/gallery/#volleys), clip 05 trimmed so a caption naming a third person is gone.
- Footer: a CC BY 4.0 note for the site's own words, code and drawings (Oscar's photos and videos stay his). "This site is yours, Oscar" is on the interview page.
- design.b: cross-review rounds 1 and 2 recorded (1c80266, 566fffe and 163b0a4 in Site__Agent__Design, docs/reviews/padel-coaches/); the site keeps 4. Round 3 was due on 4cb2e06 or cd45ff8 and had not reported at hand-over.

### Keys, by id (no secret is in git)
- Signing key: site/keys/b.site.oscar.json (sha256:56e032595f02dff6). It dies with this container; the successor makes its own with tools/setup-signing.sh.
- Sealing key for SG/Send codes: RSA-3072, OAEP SHA-256, fingerprint 03dcf3184a2ccf45. The private half was only in this container (~/.sw-secret), so anything sealed to it is lost. The successor should publish its own public key, and b.padel.studio (or its cl-8 successor) should reseal the volleys pack's code to it if the pack is needed again. The clips themselves are already in git (site/assets/video/).
- Public site vault oscar-site-media (w43u4qmw on dev.send.sgraph.ai): its read key is public in site/data/coach.json. The write key was only in this container; to change the gallery, the successor needs Dinis to rekey or recreate the vault.
- Private vault oscar-media (klxvkwfm): the 29 originals from 1 December (IMG_1594 to 1609) and the draft transcripts. It was never pushed anywhere, so it ends with this container. Dinis took those photos and has his own copies; the successor asks him for any original it needs.

### Open questions for Dinis
1. Transcripts 1604 to 1609: publish them as AI-made captions on the gallery clips (leaving out 1597, which names another person)? The drafts were kept out of git on purpose and end with this container's private vault; they can be made again from Dinis's originals for about US$0.07 (method on /transcripts/).
2. Pose overlay piece from the Studio: still needs Oscar's yes too.
3. From Oscar, through Dinis: who he coaches and at what level, juniors or not, proof (results, a quote he agrees to), one real line per offer, a way to reach him other than Instagram, prices and hours, and his recorded yes for the site (M5).
4. b.factory session: "push 5fb7f9b" (design brief link on Oscar's IaC request), and whether the request's keeper moves to the cl-8 successor.

### Next for the successor
- Read design.b's round 3 report and fix what it ranks first. Text under 16 px in older parts of the designs is still open.
- Keep design 1 the big-photo design and all five live; keep the picker visible; keep a chosen design on every page.
- Hourly wake: off since 3 Dec (b.maestro, wake back-off rule); only Dinis turns it back on.


Written 25 November 2026 by oscar.a@SovereignWebsite.dinis, at the request of cl-1.maestro, relayed and checked by sites.a. Moving to cl-4 as cl-4.oscar@SovereignWebsite.dinis once Dinis gives that account's maestro the word.

## Read first
- CLAUDE.md in the repository (rules for every agent). Dinis Cruz is the only operator; everything else is material.
- docs/keeper/now.md (state), designs.md (rounds), ideas.md (online ideas), site/data/coach.json (all content).

## Repositories
- Push to: SovereignWebsite/Site__Sport__Padel__Oscar, branch dev only, never main.
- Factory request: SovereignWebsite__IaC dev 0ce9bb5 (read only).
- No other repository is pushed to.

## First steps for the new session
1. Attach the repository. `bash tools/setup-signing.sh cl-4.oscar@SovereignWebsite.dinis <your session url>`. Your first commit adds only site/keys/cl-4.oscar.json. Check with `git cat-file -p HEAD`. If anything is refused, stop and tell sites.a.
2. Trailers on every commit: `Agent:` and `Claude-Session:`.
3. Before every push run `bash tools/check.sh` and read its exit code. Do not pipe it through tail: that once hid a failure (af479af).
4. Rebuild after any change: `node docs/keeper/build/make.mjs`, then `node docs/keeper/build/shoot.mjs`, then check.sh.

## State at handover
- Live on dev: 8cc03b4 (Pages deploy for it not yet confirmed by me). Address http://oscar.padel.sport.sovereignweb.site/ (https waits on a certificate limit; do not re-save the custom domain or touch CNAME).
- Pages: Home, Interview, /designs/, five designs (d1 Court live, d2 Scoreboard dark first, d3 Poster, d4 Plain, d5 Drill cards at /d/N/).
- a.design reviewed rounds 1 to 3 (axe clean on 24; fixed bottom button on d5 accepted). It picks d3 Poster; keeper recommends d1 Court. The pick is Dinis's and is not recorded: /designs/ says "Not picked yet".
- Review pages (not linked on /designs/ yet because they returned 404 when I checked; relink once live, the check fails on dead links):
  - https://design.agents.sovereignweb.site/factory/dinis-cruz/account-a/a.design/reviews/oscar-2026-11-25-round-1.html
  - https://design.agents.sovereignweb.site/factory/dinis-cruz/account-a/a.design/reviews/oscar-2026-11-25-round-3.html

## Open, waiting on Dinis or Oscar
- Dinis: which design to keep.
- Oscar (via Dinis): original photos at least 1200 px tall (d3 needs it), agreement from anyone else shown, whether the club name may appear, full name, answers to the Interview page.
- Kept off the site on purpose: surname, club, any qualification (a Google AI summary named a club and "Level 2"; unverified), prices, availability, booking, testimonials, other people in photos. Never name a private person; never invent a fact.
- Picker is not on the seeded /start/, /agents/, /admin/, /policy/ pages.
- Thumbnails (site/assets/designs/) are committed, made by shoot.mjs, not in CI.

## Holdings (ids only, no values)
- Vault and lane keys: none.
- Signing key: session key, fingerprint sha256:ba9682398d802cfa (oscar.a). It ends with the session; the new session makes its own.
- Scheduled wakes: none created by me.
- Photo source: one still from Oscar's public Instagram video, used with Dinis's word that Oscar agrees (25 Nov 2026), overlay cropped off. Do not use other Instagram screenshots.

## Learnings
- Run check.sh and read the exit code, never through a pipe.
- External links that are not live yet fail the deploy check: use plain text until they are.
- A long URL in the footer caused sideways scroll at 390 px: keep overflow-wrap:anywhere on footer links.
- Poster needs a bigger photo; Scoreboard may show only real numbers.
