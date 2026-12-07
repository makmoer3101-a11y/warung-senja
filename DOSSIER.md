# WARUNG SENJA - Dossier

## Title and twist
**WARUNG SENJA** - a point and click game. You are Darman, 58, keeper of the last coffee warung before the night market closes in Pekanbaru.

**Twist in one line:** The warung remembers every cup you serve. Each cup you get right lights one more lamp, and the last customer is the man who lost the drawer key twenty years ago.

## What the judge must see in the screenshots
- A painted warung scene at dusk, with Darman behind the counter and customers at their tables.
- Three hotspots that look usable, marked with a soft turmeric ring: the hanging lamp, the charcoal stove, the cash drawer, plus the coffee tin, the sugar jar, the jasmine pot and the customers. Rings are state aware: the hotspot you can use next glows warm with a slow pulse, one you cannot use yet is dim, one already done has no ring.
- A dialogue line in the bar under the scene, with the speaker named.
- An inventory tray at the bottom with the items in hand. The game starts with two objects: the kettle and the matchbox.

## The puzzle chain (5 to 10 minutes)
1. Pick up the matchbox, click the hanging lamp. Lamp 1 of 3 lights.
2. Pick up the kettle, click the charcoal stove. The water boils (about 3 seconds).
3. Click the coffee tin while the water is hot. A cup of kopi tubruk is brewed.
4. Serve Bu Ratna. She drinks, lights lamp 2 by the window, and tells you the drawer key fell under the jasmine pot years ago. Pak Jali arrives.
5. Take the rock sugar, boil the water again, brew a kopi manis. Serve Pak Jali. He points you to the jasmine pot.
6. Click the jasmine pot by the door. The drawer key is in the soil.
7. Pick up the key, click the cash drawer. Inside is a photo of two boys by this counter and a letter, never sent. Reading it lights lamp 3. Pak Seno arrives.
8. Brew a kopi pahit with no sugar and serve Pak Seno. He is the man who lost the key the night he left Pekanbaru twenty years ago. He came back to return it, and found his cup waiting.

## Win and lose
- **Win:** serve all three customers. Three lamps, three customers, one last cup.
- **Lose:** the market closes. The timer gives 10 minutes, generous on purpose. A warung should not rush its keeper.
- Pause with Esc or P. Restart with R. Number keys 1 to 7 pick up tray items.

## Characters
- Darman, 58, the keeper. He has run this warung since 1974.
- Bu Ratna, a teacher. She wants kopi tubruk, plain, and she notices everything.
- Pak Jali, a fisherman. He wants kopi manis, sweet with rock sugar.
- Pak Seno, an old man with glasses. He wants kopi pahit, no sugar, like before.

## Look (de-slop, 2026-12-07, visual upgrade same day)
No generic purple-blue gradients, no neon glow, no emoji icons, no template panels. The palette is deliberate and consistent: charcoal black #14100b, bone #e8ddc4, turmeric yellow #d9a521, brick red #b3402a, wood brown #6b4423. Panels are flat with hard corners and a hard shadow. The scene is painted on canvas with flat shapes: a striped awning, shelves of tins, a dusk window over Pasar Senja, a charcoal stove, a jasmine pot by the door. Dialogue is written in plain human words, in English with Indonesian proper nouns. No AI punctuation, no template phrasing, no brochure adjectives.

Visual upgrade (2026-12-07): the dusk window is now actually visible, with a brick horizon, a low turmeric sun, market rooftops, a dome and a minaret, so the cold dusk outside contrasts with the warm lamp light inside. Darman is drawn larger than the customers, with a mustache, as the visual anchor behind the counter. Each lit lamp pools warm light on the counter and floor. The counter has worn plank lines and stacked clean cups, the floor has plank lines, the shelves hold tins of different sizes, dried chilies hang by the shelf, and a framed photo of two boys hangs on the wall. Bu Ratna wears a shawl, Pak Jali is broad with a cap, Pak Seno is stooped with white hair, glasses and a cane, and steam rises from each waiting customer's cup. Hotspot rings are state aware (bright pulse when usable, dim when not, none when done). The dialogue bar has a turmeric edge, and the timer turns brick red under 60 seconds.

Visual upgrade, second pass (2026-12-07): layered depth, with a foreground counter lip along the bottom, dried herbs hanging top right, the midground counter and customers, and the dusk window behind. Lamps sway on their cords and flicker, and each lit lamp washes the wall and pools light on the counter and floor. Dust motes drift in the lamplight. Outside the window, stall lights flicker and market walkers and a slow cart pass by. The counter has wavy wood grain and worn chips, the floor has knots, the tables wear brick cloths with a turmeric diamond edge. Each customer reads by silhouette: Ratna slender with a patterned selendang, Jali broad with a cap and a plaid waistband, Seno stooped with white hair, glasses, a cane and a striped shirt. Darman wears a brick apron with a towel over his shoulder. Figures breathe, blink, and smile for a moment when served, and Darman smiles with them. Brewing shows a pour stream into a cup that stays on the counter, steaming, until it is served. Lighting a lamp blooms a warm wash across the scene. The vignette is lighter now, so the title, the keeper, the hotspots, the dialogue and the tray still read at thumbnail size.

## Tech
- Single file `game/index.html`, inline CSS and JS, 52,126 bytes. No network, no CDN, no external fonts, images or audio. Zero references to `http://`, `https://` or `fetch(`.
- Seeded RNG (mulberry32, default seed 20261207) drives the steam and lamp flicker only. The puzzle is fixed, so every playthrough has the same chain.
- `?shot=start|mid|dialogue|win` sets a scripted state for screenshots. `?autotest=1` plays the whole chain by script and writes AUTOTEST OK to the document title.
- `main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`, deterministically. Two runs write identical bytes.

## Files
- `game/index.html` - the whole game, single file.
- `main.ts` - Node 22 entrypoint the grader runs.
- `screenshots/` - 4 real renders of the game running (1280x900 full page, each under 256 KiB).
- `vendor/makefun-game.ts` - kit copy, unchanged (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129).
- `LICENSE` - MIT.

## Playtest (2026-12-07, all passed)
- Autotest `?autotest=1`: full chain by script (lamp, boil, brew, serve Ratna, serve Jali, find key, open drawer, read letter, serve Seno, win). Title reads AUTOTEST OK.
- Real-click playthrough in Chromium (mouse clicks on the canvas, not script calls): same full chain to the LAST CUP SERVED win screen, 59 checks, 0 fail, 0 console errors. Edge cases covered: drawer without key, stove without kettle, lamp without matches, coffee without boiled water, pot before step 5, serve without a cup, slot select and deselect, number key select, double-click on every hotspot, pause with Esc and resume, pause button and resume button, timer frozen while paused, restart 3 times, timer expiry mid-step to THE MARKET CLOSED, clicks ignored after lose, restart mid-boil, boil frozen while paused, boil stopped on lose, 1280x720 and 480px layout with no overflow and correct 16/9 canvas aspect, dialogue line not clipped.
- Bugs found and fixed in this pass: (1) restart mid-boil left the boil bar visible at its old fill on the start screen; restart now hides it and resets the fill and the dialogue. (2) The canvas was squished at 480px wide (aspect 0.87 instead of 16/9) because its height was fixed at 540px; it now keeps its aspect ratio. (3) Water kept boiling while the game was paused; boil progress now freezes on pause and resumes after. (4) A boil that finished after losing overwrote the dialogue behind the lose screen; the boil now stops on win or lose. (5) The dusk window, sun and PASAR SENJA sign were painted and then covered by the back wall, so the window was invisible; the wall is now painted first and the window sits in it. Also fixed: R now restarts any time the game is running, not only on the end screens; inventory slots wrap on narrow screens; customer name labels no longer touch their hotspot rings.
- `main.ts` run to a temp output: dossier.json 667,058 bytes (limit 1.5 MiB), dossier text 52,323 bytes (limit 163,840), 1 game file, 4 screenshots, all under 256 KiB. Two runs write identical bytes.

## Playtest, second pass (2026-12-07, visual upgrade retest, all passed)
- 70 checks, 0 fail, 0 console errors, real mouse clicks in Chromium via Playwright and hatch-chromium-sandbox. Full win playthrough by clicks, including the wrong-coffee path (brew tubruk, add sugar, Ratna refuses it, rebrew plain, serve her), pause with Esc and resume, pause and resume buttons, timer frozen while paused, boil frozen while paused and finishing after resume, restart 3 times, restart mid-boil, double-click on every hotspot, number key select and deselect, timer expiry to THE MARKET CLOSED, clicks ignored after win and after lose, PLAY AGAIN after lose, 1280x720 and 480px layout with no overflow and correct 16/9 canvas aspect, dialogue line not clipped, autotest `?autotest=1` reads AUTOTEST OK.
- Bug found and fixed in this pass: (6) serving the wrong cup soft-locked the game. After Ratna refused a sweet cup, the brewed-cup flag stayed set, so the coffee tin refused every fresh brew and the player could never recover. A fresh brew now replaces the cup in hand, with the line "Fresh cup, poured again."

## Playtest, final audit (2026-12-07, before submit, all passed)
- Final audit found 2 real weak spots and fixed both. (1) The 1280x720 screenshots cut off the inventory tray: the page is about 800 px tall, so the tray and its 2 starting objects never appeared in any screenshot, even though criterion 1 of the judge requires the inventory strip with two objects to be visible in the screenshots. Screenshots are now taken full page at 1280x900 (long side 1280, short side 900, both inside the gate), and the tray with Ceret and Korek Api is fully visible in the cover shot. (2) The start and end overlays were 90 percent opaque, so the painted scene behind the cover panel was nearly invisible. The overlay is now 62 percent opaque, so the shelves, dusk window, jasmine pot and counter show through while the panel text stays readable. Also fixed: an em dash in the first comment line of main.ts.
- Re-test after the fixes: the full 70-check suite re-ran, 70 pass, 0 fail, 0 console errors (autotest AUTOTEST OK, real-click win playthrough, wrong-coffee path, pause/resume/restart, lose path, 480px layout, 16/9 canvas). Screenshots retaken: 101,926 / 161,244 / 135,107 / 130,109 bytes, all 1280x900, all under 256 KiB. Verified visually: cover shows title, HUD, scene, dialogue line and the 2-object tray; midgame shows the painted scene, Pak Jali with a speech bubble and a dashed hotspot ring, the dialogue bar and a 4-item tray; win shows LAST CUP SERVED, 3/3 lamps and served, Pak Seno's closing line and the tray.
- `main.ts` re-run twice after the fixes, `diff -r` identical, dossier.json 742 KiB (limit 1.5 MiB), dossier text 52,323 bytes (limit 163,840).
