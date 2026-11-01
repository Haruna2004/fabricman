# Fabricman

A maze chase sewn onto linen. Eat every cross-stitch, sew-on buttons turn the moths timid, snip them while they flutter.

Mobile-first installable PWA. Plays offline after the first visit.

Live at **https://fabricman.harunafaruk.com**

## The game

- 21×22 maze in a wooden embroidery hoop, side tunnel, 4 buttons (power pellets)
- 4 moths, each with its own way of hunting:
  - **Indigo** chases you directly, and gets frantic when few stitches remain
  - **Rose** aims a few tiles ahead of you
  - **Teal** flanks, using the indigo moth's position
  - **Ochre** is shy: chases from far, backs off when close
- Scatter and chase waves, frightened mode that blinks before it ends, eaten moths fly home as eyes
- Pen release by stitch count plus an idle timer
- Bonus items twice per level (spool, thimble, pincushion, scissors, tape, gold thimble)
- 200 / 400 / 800 / 1600 for moths on one button, extra life at 10,000, faster levels
- Swipe anywhere (a long drag can turn several times) or use the felt D-pad. Arrow keys / WASD on desktop. P or Esc pauses
- Forgiving corners: turns buffer and snap round junctions

## Feel

- Everything is drawn as thread: couched cord walls, cross-stitch pellets, satin hero, moths with satin wings and feathered antennae
- Sound is synthesised (Web Audio), no files: needle ticks, button clacks, scissor snips, a music-box opening tune
- Two difficulties: Relaxed (default, gentle ramp) and Classic (arcade speeds)
- Light linen or walnut-brown dark mode, following the phone or picked in the menu
- Haptics on Android. Screen stays awake while playing. Pauses when the app goes to the background
- Updates install quietly and only swap in between games

## Run

Needs [Bun](https://bun.sh).

```bash
bun install
bun run dev       # http://localhost:5173, also reachable from a phone on the same Wi-Fi
bun run test      # maze checks + game rules
bun run build     # dist/
bun run deploy    # build + wrangler deploy (Cloudflare Workers static assets)
bun run assets    # regenerate linen texture, icons and share image
```

## Layout

```
src/
  game/     maze.ts (layout + helpers), levels.ts (tuning), game.ts (rules, fixed 60 Hz step)
  render/   stitch.ts (thread primitives), board.ts (hoop + maze), sprites.ts, renderer.ts, stitchfont.ts
  ui/       dpad.ts
  lib/      audio.ts, pwa.ts (offline, install, wake lock), settings.ts
  main.ts   app shell: HUD, cards, menu, input, loop
scripts/    gen-assets.ts + art.ts (texture, icons, share image drawn by the game's renderer)
```

Rendering: the hoop and maze are drawn once per resize, pellets live on their own canvas and get erased as eaten, actors are pre-baked sprites drawn each frame.
