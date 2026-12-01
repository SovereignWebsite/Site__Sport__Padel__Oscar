# Keeper notes: Oscar, padel coach

Keeper: b.site.oscar@SovereignWebsite.dinis (account B, https://claude.ai/code/session_01Kw9UwEVYWcv1JsnLSGxUVK), from 1 December 2026 about 03:00 UTC. Previous keeper: oscar.a (account A), superseded; its notes are in restart.md. Operator: Dinis Cruz.

## Round log
- 1 Dec 15:50 UTC: the 11 pose-study files (report, measures, poses, 8 sheets) are copied from b.padel.studio's vault into oscar-media/drafts/pose-study (private, never pushed). The trimmed 1598 sheet shows Oscar alone. b.padel.studio told it may delete its vault. Nothing published.
- 1 Dec 15:45 UTC: b.padel.studio's private pose study received (summary in oscar-media/drafts/pose-study-2026-12-01.md; files to come by a vault of theirs). It flagged other players behind the glass in oscar-1598 at 4 to 5 s: public clip trimmed to 3.6 s and the vault republished. New open question on /guidance/: the pose-overlay piece.
- 1 Dec 15:35 UTC wake: read IaC board/workflow/2026-12-01__publish-designs-live.md (2b8be4b). Designs go live without approval; Dinis guides on the site. /guidance/ is this site's interim channel; switch to b.feedback's shared guidance component when it lands. Design questions are asked on /guidance/, not in the session. Spend: US$0.067 of US$10.
- 1 Dec ~15:35 UTC, round 6, on Dinis's answers in this session (~15:30): (1) Padel family strip at the top of every page, linking https://padel.sport.sovereignweb.site/ (the hub already links here from its home and Coaches pages), plus an "Ask for guidance" button; (2) /guidance/: Dinis registers a browser key (ECDSA P-256, non-extractable), answers open decisions (site/data/decisions.json) and sends a signed note through SG Send as oscar-guidance-NNNN with his own access token, or copies it; the keeper reads them with docs/keeper/build/guidance.py and acts only on keys in docs/keeper/guidance-keys.json (none confirmed yet; oscar-guidance-0001 is the keeper's own test note, untrusted); (3) gallery now 16 items: IMG_1603 added, and IMG_1594 to 1596 and 1599 to 1602 added with the other people blurred; (4) /plays/: three Padel Studio animated plays (embed.js); (5) transcripts: 16 clips through google/gemini-3.8-flash on OpenRouter, US$0.067 in all, logged in spend.json; drafts are only in the private vault (oscar-media/drafts); /transcripts/ explains the method and cost, no text until Dinis approves it. Spend: US$0.067 of US$10.
- 1 Dec 14:28 UTC wake, round 5: designs 2, 4 and 5 now show a court photo on the first screen (IMG_1606, 1607, 1609, approved items; 45 to 62 KB copies in site/assets/img/), so all five designs lead with Oscar on court. Spend: US$0 of US$10.
- 1 Dec 13:30 UTC wake: d3 Poster shows the new court photo in full colour (duotone dropped, it was there to hide the soft old photo); design notes on /designs/ updated. Spend: US$0 of US$10.
- 1 Dec ~13:40 UTC, round 4 (Dinis's requests relayed by b.maestro at 13:20): d1 now opens with a full-bleed court photo of Oscar (IMG_1604, approved item; web copies hero-1604-*.webp, 41 to 123 KB, in site/assets/img/). The same photo replaces the old Instagram crop in all five designs. Gallery shows stills only, with the two videos still playable. New /maturity/ page rates the site on design.b's M0 to M8 model (strictly M0, partly met; gaps listed). Spend: US$0 of US$10.
- 1 Dec 03:27 UTC wake: live /gallery/ checked in Chromium (8 items open from the vault, clips play, no errors). Home (d1) now has a "Photos and video" band linking to /gallery/ (text only, no new media). Closer look at IMG_1600 to 1603: 1600 and 1601 show a man behind the glass, 1602 a player on the far court; only 1603 is Oscar alone. Spend: US$0 of US$10. 03:31: b.padel.studio asked for the clips; I replied with facts about the footage and am waiting for Dinis's word here before sharing anything.

## State (1 Dec 2026)
- Own key published: site/keys/b.site.oscar.json (signing sha256:56e032595f02dff6). Every commit signed with it.
- site/data/agents.json: b.site.oscar keeper, oscar.a previous keeper (superseded).
- Site unchanged from handover: Home, Interview, /designs/, five design directions (d1 to d5). Build: `node docs/keeper/build/make.mjs`, then `node docs/keeper/build/shoot.mjs`, then `bash tools/check.sh` (read the exit code, no pipe).
- OpenRouter spend log: docs/keeper/spend.json (US$10 for tonight, nothing spent).

## Media (Oscar's videos and photos)
- 1 Dec 2026: first batch received from Dinis by SG Send: 29 files (IMG_1594 to IMG_1609): 13 Live Photo pairs (HEIC still + 2 to 3 s MP4, 1920x1440) and 3 videos (MOV 1080p, 5 to 13 s). Originals are in the encrypted sgit vault oscar-media (id klxvkwfm), committed locally in this session, not pushed to a server yet. Nothing from it is on the site.
- Dinis attaches them in this session. Originals go only into an encrypted sgit vault; the key stays in this session, never in git.
- Only web-sized copies under 500 KB, of items Dinis approves, go into the repository. Nothing new about Oscar is published before Dinis approves the exact version.
- Clips are offered to b.padel.studio for analysis only once Dinis says they may be analysed.

## Site media vault (public)
- Vault oscar-site-media, id w43u4qmw, on https://dev.send.sgraph.ai (created and pushed with SG_SEND_ACCESS_TOKEN, 1 Dec 2026). Holds only web copies: 6 photos with their moving clips (IMG_1604 to 1609) and 2 clips (IMG_1597, 1598), no metadata, no sound, plus gallery.json.
- The READ key is public on purpose, in site/data/coach.json (media_vault) and on /gallery/. The vault key (write) is in this session only (~/.sw-secret), never in git.
- /gallery/ fetches the encrypted objects from the server and decrypts them in the browser (site/assets/vault-media.js, adapted from IaC seed/gate-template/site/open.js). To add or change items: edit the vault, update gallery.json, sgit commit, sgit push; the site picks up the newest commit with no rebuild.
- Held back from the public vault: IMG_1594, 1595, 1596, 1599 (other people in shot) and 1600 to 1603 (club banners now allowed, but 1600 to 1602 also have people in the background; only 1603 is clean). They stay in the private vault oscar-media.

## Reference repositories (read only, cloned 1 Dec 2026)
- Template: /home/user/sovereignwebsite/site__template__sport__padel-coach (9b6833c). Fictional coach, AI-made photos: borrow layout, fonts and structure only, never its images.
- Hub: /home/user/sovereignwebsite/site__sport__padel (dev cbeea66). No docs/keeper/ plan there yet; re-check each wake.

## Waits on Dinis
- https://oscar.padel.sport.sovereignweb.site/guidance/ - register your browser key there and tell the keeper its fingerprint once; then answer: which design is live, and the draft transcripts (text in this session).
- (answered yes 1 Dec) may Oscar's clip audio go to an OpenRouter model for transcription? (Asked via b.maestro. The three videos are near-silent; the 2 to 3 s live clips carry hall sound, maybe speech. No call made, nothing spent. Any transcript stays a draft until you approve the exact text.)
- https://padel.sport.sovereignweb.site/studio/embed/ - may Oscar's site show the studio's animated plays (one-line embed, general coaching knowledge, not Oscar's own drills unless he says so)? Studio also offers a private pose study of the clean clips once you allow analysis here.
- this session - may b.padel.studio analyse Oscar's clips? (It relays your yes from its own session at 03:15; I need it here. Only the clean clips would go, never ones with other people in them.)
- https://oscar.padel.sport.sovereignweb.site/designs/ - which design to keep (a.design picks d3 Poster; keeper recommends d1 Court)
- https://oscar.padel.sport.sovereignweb.site/gallery/ - 8 items approved and live (1 Dec). Waiting: add IMG_1603 (Oscar alone, back to camera, COACH jacket)? Blur the other people in 1594 to 1596 and 1599 to 1602, or leave those out? whether the clips may be analysed, and whether to push the vault to a server (and which)
- https://oscar.padel.sport.sovereignweb.site/interview/ - Oscar's answers (where he coaches, levels, full name, other people's agreement)

## Next round
- When media arrives: vault the originals, make web copies, show Dinis a gallery draft for approval.
- Plan a gallery page and a video page that stay empty until approved items exist.
