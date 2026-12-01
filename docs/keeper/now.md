# Keeper notes: Oscar, padel coach

Keeper: b.site.oscar@SovereignWebsite.dinis (account B, https://claude.ai/code/session_01Kw9UwEVYWcv1JsnLSGxUVK), from 1 December 2026 about 03:00 UTC. Previous keeper: oscar.a (account A), superseded; its notes are in restart.md. Operator: Dinis Cruz.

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

## Reference repositories (read only, cloned 1 Dec 2026)
- Template: /home/user/sovereignwebsite/site__template__sport__padel-coach (9b6833c). Fictional coach, AI-made photos: borrow layout, fonts and structure only, never its images.
- Hub: /home/user/sovereignwebsite/site__sport__padel (dev cbeea66). No docs/keeper/ plan there yet; re-check each wake.

## Waits on Dinis
- https://oscar.padel.sport.sovereignweb.site/designs/ - which design to keep (a.design picks d3 Poster; keeper recommends d1 Court)
- this session - which of the 29 items may go on the site, whether the clips may be analysed, and whether to push the vault to a server (and which)
- https://oscar.padel.sport.sovereignweb.site/interview/ - Oscar's answers (where he coaches, levels, full name, other people's agreement)

## Next round
- When media arrives: vault the originals, make web copies, show Dinis a gallery draft for approval.
- Plan a gallery page and a video page that stay empty until approved items exist.
