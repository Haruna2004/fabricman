# Fabricman plan

Maze chase, embroidered. Mobile-first PWA, light mode only, shares Stitch Four's look (linen, wooden hoop, thread rendering, Lora + Inter, sage/red) but every line is written for this game.

## Decided
- Name Fabricman, domain fabricman.harunafaruk.com, folder `/pacman`
- Vite + TypeScript, no framework (the game is canvas; UI is small DOM)
- Cloudflare Workers static assets, `wrangler deploy`
- Original maze and characters; genre-standard core rules (see README)
- Enemies are moths. Hero is a red satin disc. Pellets are cross-stitches, power pellets are pearl buttons
- Controls: swipe + felt D-pad (touch only, can be hidden), keyboard on desktop
- Analytics: Cloudflare Web Analytics beacon only (page views, no cookies)
- Sound synthesised in Web Audio, haptics via vibrate (Android)

## Ideas for later
- Stats (games, best level), small patch achievements
- Intermission scene between some levels
- More mazes (one per few levels)
- Pick a hoop colour / thread palette
