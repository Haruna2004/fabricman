<div align="center">

# Fabricman

**A maze chase, embroidered.**

Eat every cross-stitch on the linen. Sewn-on buttons turn the moths timid, so snip them while they flutter.
It installs to your home screen and works offline.

### [▶ Play at fabricman.harunafaruk.com](https://fabricman.harunafaruk.com)

<img src="docs/media/hero.jpg" alt="Fabricman: a phone showing an embroidered maze in a wooden hoop, with moths and a red satin hero" width="100%" />

</div>

---

<div align="center">
  <img src="docs/media/play.gif" alt="The red hero munches stitches, eats a pearl button, then snips two frightened moths for 200 and 400" width="380" />
</div>

## Light, walnut and the menu

<table>
  <tr>
    <td width="33%"><img src="docs/media/light.jpg" alt="Light linen theme mid-game" /></td>
    <td width="33%"><img src="docs/media/dark.jpg" alt="Walnut dark theme mid-game" /></td>
    <td width="33%"><img src="docs/media/menu.jpg" alt="Pause menu with difficulty and theme" /></td>
  </tr>
  <tr>
    <td><b>Linen</b><br/>Cream cloth in a wooden hoop, maze walls in couched cord.</td>
    <td><b>Walnut</b><br/>Deep brown linen for the evening. Follows your phone or pick it in the menu.</td>
    <td><b>Menu</b><br/>Relaxed or Classic difficulty, theme, sound, vibration and How to play.</td>
  </tr>
</table>

## The game

- **Four moths, four habits.** Indigo chases you straight and turns frantic near the end of a level. Rose aims ahead of you. Teal flanks using indigo's position. Ochre is shy and backs off when close.
- **The classic rhythm.** Scatter and chase waves, buttons that frighten the moths and blink before they wear off, eaten moths flying home as a pair of eyes, a side tunnel that slows them down.
- **Bonus notions.** A spool, thimble, pincushion, scissors and tape measure appear twice a level.
- **Scoring.** 10 a stitch, 50 a button, 200 / 400 / 800 / 1600 for moths on one button, extra life at 10,000.
- **Tall board.** A 21 × 31 maze that fills a phone screen, with no on-screen buttons in the way.
- **Learn as you go.** A swipe demo on your first run, short tips the first time each thing happens, and a How to play card in the menu.
- **Play a friend.** Two phones share one hoop in real time. Create a room and send the link or 5-letter code. You race for the same stitches, and whoever eats a button can catch the other player as well as the moths. Getting caught costs a life and some points (200, 500 or 1000, picked by whoever makes the room), then you respawn on your side with a moment of safety. The round ends when the hoop is clear or someone runs out of lives, and the room keeps a running score across rematches.
- **Two difficulties.** Relaxed (default) gives you a clear speed edge and ramps slowly. Classic plays at arcade speeds. Best scores are kept for each.

## The details

- **Embroidered look.** Everything is drawn as thread with layered strokes: cast shadow, twist, dark edge and sheen. Walls are cord tacked down with couching stitches, the hero is padded satin, moths have satin wings, feathered antennae and French-knot eyes. Lose a life and the hero unravels into a loose thread.
- **Feel.** Swipe anywhere on the screen (one long drag can turn several corners). Turns are buffered and snap round junctions, so it forgives a slightly early swipe.
- **Sound.** Synthesised live with Web Audio, no files: needle ticks, button clacks, scissor snips and a short music-box tune.
- **Native touches.** Haptics on Android, the screen stays awake while you play, and it pauses itself when you leave the app.
- **Offline first.** An installable PWA. Updates download quietly and only swap in between games.
- **Private.** No accounts, no cookies, no analytics.

## How it's built

| Part | Tech |
|---|---|
| App | [Vite](https://vite.dev) + TypeScript, no framework |
| Game | Fixed 60 Hz simulation, tile movement with corner buffering, per-level tuning tables |
| Rendering | Canvas 2D in three layers: hoop and maze drawn once, pellets erased as eaten, actors from pre-baked sprites |
| Sound | Web Audio synthesis |
| Offline | [vite-plugin-pwa](https://vite-pwa-org.netlify.app) (Workbox) |
| Online | A Cloudflare Durable Object per room runs the real game at 60 steps a second and sends snapshots 20 times a second. Your phone predicts your own hero so swipes feel instant, and draws the other player and the moths smoothly a few frames behind |
| Hosting | Cloudflare Workers (static assets plus the room Worker) |

```
src/
  game/     maze layout, level tuning, rules and moth AI
  render/   thread primitives, hoop + maze, sprites, renderer, cross-stitch digits
  ui/       first-time tips and the swipe hint
  net/      online room messages, prediction and smoothing
  lib/      sound, PWA (offline, install, wake lock), settings
worker/     Cloudflare Worker and the room Durable Object
scripts/    linen texture, icons, share image and README media generators
```

## Run it locally

You'll need [Bun](https://bun.sh).

```bash
bun install
bun run dev       # http://localhost:5173, also reachable from a phone on the same Wi-Fi
bun run test      # maze checks, game rules, difficulty, two-player rules
bun run build     # production build in dist/
```

`bun run dev` is single-player only. To try online rooms locally, run `bun run build` and then `npx wrangler dev`, and open two browser windows. Add `?lag=150` to a window to fake a slow connection.

To deploy to your own Cloudflare account, change `routes` in `wrangler.jsonc` (or remove it to use workers.dev), then run `bun run deploy`.

`bun run assets` redraws the linen, icons and share image. `bun run media` redraws the images in this README (needs ffmpeg).

## Credits

- Fonts: [Lora](https://fonts.google.com/specimen/Lora) and [Inter](https://rsms.me/inter/) (SIL Open Font License), self-hosted.
- Look and feel shared with its sibling, [Stitch Four](https://github.com/haruna2004/stitchfour).

## License

The code is [MIT](LICENSE). Feel free to learn from it, fork it and build on it.

The **Fabricman** name, the app icon, the share image and the images in `docs/media/` are not part of the MIT license and stay all rights reserved. If you publish your own version, please give it a different name and icon. Fonts (SIL OFL) keep their own license.
