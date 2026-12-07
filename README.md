# WARUNG SENJA - Make the best point and click game

**Twist in one line:** The warung remembers every cup you serve. Each cup you get right lights one more lamp, and the last customer is the man who lost the drawer key twenty years ago.

A complete, original point and click game that plays offline in a desktop browser from its own files. No network, no CDN, no external fonts, images or audio files. Art is canvas only.

**Look (de-slop, 2026-12-07):** no generic purple-blue gradients, no neon glow, no emoji icons, no template panels. Palette is deliberate and consistent - charcoal black #14100b, bone #e8ddc4, turmeric yellow #d9a521, brick red #b3402a, wood brown #6b4423. Panels are flat with hard corners and a hard shadow. The scene is painted on canvas: a striped awning, shelves of tins, a dusk window over Pasar Senja with a low sun and market rooftops, a charcoal stove, a jasmine pot by the door. Darman stands larger behind the worn counter as the anchor, each lit lamp pools warm light, and hotspot rings glow only when the hotspot can be used. Dialogue is plain human English with Indonesian proper nouns. Second visual pass the same day: layered depth with a foreground counter lip, swaying and flickering lamps, dust motes in the light, market walkers passing the window, wood grain and worn edges, patterned cloth and selendang, breathing and blinking figures who smile when served, and a pour animation with a steaming cup left on the counter.

## How to play

- **Goal:** serve all three customers before the market closes in 10 minutes.
- **Click a hotspot to use it.** Click an item in your tray first to pick it up, then click where it belongs. Hotspots glow with a soft turmeric ring.
- **The chain:** light the lamp with the matchbox, boil water on the stove, brew kopi tubruk for Bu Ratna, brew kopi manis with rock sugar for Pak Jali, find the drawer key under the jasmine pot, open the cash drawer and read the letter, then brew a kopi pahit with no sugar for Pak Seno.
- **Win:** serve all three customers. Three lamps, three customers, one last cup.
- **Lose:** the 10 minute timer runs out. Pause with Esc / P. Restart with R. Number keys 1-7 pick up tray items.

## Files

- `game/index.html` - the whole game, single file, inline CSS/JS.
- `main.ts` - Node 22 entrypoint the grader runs; copies `game/` and `screenshots/` into the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`, deterministically.
- `screenshots/` - 4 real renders of the game running (1280×900 full page, each under 256 KiB).
- `DOSSIER.md` - title, twist, rules, controls, characters.
- `vendor/makefun-game.ts` - kit copy, unchanged (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129).

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/makmoer3101-a11y/warung-senja/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/makmoer3101-a11y/warung-senja/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## Run locally

Open `game/index.html` in Chrome (file:// works, offline). Or run the entrypoint:

```
node main.ts   # writes game + screenshots + dossier to $MAKEFUN_OUTPUT_DIR (default /output)
```
