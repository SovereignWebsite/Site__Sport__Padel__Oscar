# Site brief: Oscar, padel coach

Written by the keeper, b.site.oscar, on 1 December 2026, from design.b's template (docs/briefs/TEMPLATE.md in SovereignWebsite/Site__Agent__Design); design.b hosts a copy at docs/briefs/oscar.md there (40ad9c0). A draft for design.b and security.b to take over: design.b owns the design parts, security.b signs off the security part. The request is requests/2026-11-25__oscar/site.json in SovereignWebsite__IaC; its design_brief field should link here once design.b registers it. Site: https://oscar.padel.sport.sovereignweb.site/

## Who the site is for
People who want padel coaching or personal training and have seen Oscar on court or on Instagram, deciding whether to message him. The levels he coaches are not yet known.

## The one action
Message Oscar on Instagram (@oscar.pt.padel). It is on the first screen of all five designs. There is no booking, no price and no timetable until Oscar gives them.

## Five ideas from the owner's world
1. d1 Court (live): the page as a padel court seen from above, with Oscar's court photo as the first screen. Draws on his photos on court at Rocks Lane Chiswick.
2. d2 Scoreboard: the page scored like a game, 15, 30, 40, Game, dark first. Draws on the real numbers only: 10+ years coaching, three kinds of session.
3. d3 Poster: a match-night poster, full-colour photo and a ticker. Draws on his tagline "Move, feel and perform better."
4. d4 Plain page: a printable club noticeboard sheet, small-caps headings. Draws on the three offers: coaching, performance, personal training.
5. d5 Drill cards: each section a drill card with a court diagram, the action fixed at the bottom. Draws on his work as coach and personal trainer.

## Words and sources
- First name, role, 10+ years, tagline, Instagram handle: his public Instagram profile.
- Photos and clips: taken by Dinis Cruz with Oscar's permission at Rocks Lane Chiswick, 1 December 2026; other people in shot are blurred or left out.
- The club may be named (Dinis Cruz, 1 Dec), but the site does not yet say Oscar coaches there.
- Not stated until Oscar gives them: full name, where he coaches, qualifications, prices, availability, testimonials. Nothing is invented.
- Named with consent: Oscar (through Dinis Cruz) and Dinis Cruz. No one else is named; transcripts that name another person stay out.

## Checklist (design and security together)
- [x] Static files only; no server, cookies or tracking
- [x] CSP (meta tag on every built page, 1 Dec 2026): scripts from self and padel.sport.sovereignweb.site (Padel Studio plays); connections to self, dev.send.sgraph.ai (media vault, guidance notes) and padel.sport.sovereignweb.site (Studio film scenes, images and sound); images and video also from blob: (decrypted vault files); inline styles allowed because the Studio embed adds a style element; no objects, base and forms self only. The seed pages (/start/, /agents/, /admin/, /policy/) are not built here and have none yet.
- [x] No private person's details without consent
- [x] Share card 1200x630 (still the seed's neutral card); /start/, /agents/, /admin/, llms.txt
- [x] axe clean, light and dark, in all five designs; under 8,000 px on a phone
- [ ] The wayfinder (guidelines 2b): Padel family link at the top of every page; check against 2b by design.b
- [ ] security.b: reviewed (date, commit)

## Cost
Model calls for this site so far: US$0.067 (16 transcription calls, docs/keeper/spend.json). Session costs per round are not yet recorded in ratings.json.
