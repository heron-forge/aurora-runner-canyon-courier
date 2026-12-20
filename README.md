# Aurora Runner — Canyon Courier

An original, complete flight game that runs offline in a desktop browser
from static files. No network requests, no external assets, no build step:
every pixel is drawn on a `<canvas>` and every sound is synthesised with
WebAudio, all from one HTML file.

![Dusk canyon run](screenshots/01-dusk-rings.png)

## Play

Open `game/index.html` in Chrome (double-click it, or serve the folder with
any static server). Press **Enter** or click **TAKE OFF**.

You are a courier pilot threading golden rings through a sunset canyon.
Chase view, aircraft in frame, lit instrument panel, and a HUD showing
altitude, speed and heading at all times.

| Control | Action |
|---|---|
| `←` `→` / `A` `D` | Bank left / right |
| `↑` `↓` / `W` `S` | Climb / descend |
| Mouse move (hold) or touch drag | Steer toward pointer |
| `Shift` / `Space` | Throttle up |
| `Ctrl` | Throttle down |
| `P` / `Esc` | Pause |
| `M` | Mute |

## Rules & scoring

- **Rings** — fly through the centre for up to 250 points plus a combo
  bonus; consecutive rings build your combo multiplier, a miss resets it.
  A gold arrow points to the next ring when it is off-centre.
- **Rock spires** — clipping one costs 16% hull and breaks your combo.
  Canyon walls and the valley floor also damage the aircraft.
- **Repair stars** — worth 75 points and +12% hull.
- **Levels** — every 8 rings the level rises: base speed climbs, rings
  shrink and sit closer together, spires thicken, and crosswind gusts
  strengthen. Levelling up patches +18% hull.
- **Game over** — at 0% hull the flight ends with a full score summary
  (score, rings, best combo, level, distance). Enter or tap to fly again.

## What's in the scene

- Layered sunset sky with sun glow, drifting clouds, two mountain ridges
  (snow-capped far range), and a winding river down a green valley floor
  with scrolling perspective bands.
- Stratified canyon cliffs with pine silhouettes on both rims, horizon
  haze, rock spires with snow caps, birds crossing the valley, and a lit
  runway strip that reappears along the route.
- A detailed rear-chase aircraft: swept wing with roundels, glass canopy
  with sky reflection, spinning propeller blur, blinking navigation
  lights and tail strobe, contrail puffs, banking and pitch response.
- Instrument panel: speed and altitude gauges, artificial horizon,
  heading compass tape with cardinal points, throttle and hull bars,
  wind readout — plus score / rings / level / combo / timer HUD chips.
- Synthesised audio: engine hum that follows throttle and speed, ring
  chimes that rise with your combo, repair-star sparkle, impact thuds,
  level-up and game-over jingles. `M` mutes.

## Scenes & demo mode

URL parameters (still fully offline):

- `?scene=dusk` (default), `?scene=day`, `?scene=night` — three lighting
  palettes over the same canyon.
- `?demo=1` — autopilot demo: the aircraft flies itself through the
  rings on a fixed timestep with a seeded world, used for screenshots.

## Layout

```
game/index.html     the whole game (HTML + CSS + JS, zero dependencies)
screenshots/        real renders of the game running (1280×720)
main.ts             Node 22 entry: copies game/ to out/ for static hosting
LICENSE             MIT
```

## Entry notes (make.fun "Make the best flight game")

- Static files only, keyboard + mouse, plays offline from `game/index.html`.
- Screenshots show chase view over recognisable terrain, aircraft in
  frame with instruments lit, target rings and a runway ahead, and
  altitude / speed / heading on the HUD and panel.
- Original idea, art, sounds and names; MIT licensed.

## Run the Node entry (optional)

```sh
node main.ts        # Node 22.18+; writes out/index.html
```
