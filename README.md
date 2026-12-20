# Aurora Runner 3D — Canyon Courier

A true-3D canyon flight game in a single HTML file, built with the native
WebGL API — zero dependencies, no network requests, works offline by opening
`game/index.html` in a desktop browser.

![Dusk canyon run](screenshots/01-dusk-rings.jpg)
![Day spire slalom](screenshots/02-day-canyon.jpg)
![Night run](screenshots/03-night-run.jpg)
![Runway delivery dive](screenshots/04-dusk-runway.jpg)

## The game

You are the canyon courier. Thread the golden rings to build your combo,
dodge the rock spires, grab repair stars, and skim each runway strip low
(every 4 km) to deliver your cargo for +300. Every 8 rings you level up:
faster, rings shrink, spires multiply and thicken, crosswind strengthens.

- **Scoring** — ring 25 × combo (bullseye 40 × combo), near miss +50,
  repair star +60, delivery +300. Combo caps at ×16 and resets on a miss or hit.
- **Hull** — spire hit −26, terrain scrape −12, repair star +22,
  delivery +8, level-up +18. Hull at zero ends the flight.
- **Stall** — throttle too low (R/F) and the wing stalls: warning, sink,
  recover with power.
- **Best score** persists in `localStorage`.

## Controls

| Input | Action |
| --- | --- |
| ← → ↑ ↓ or WASD | steer / climb / dive |
| R / F | throttle up / down |
| Mouse or touch drag | steer |
| M | mute |
| Enter / Space | take off |

URL options: `?scene=day|dusk|night` lighting, `?demo=1` autopilot demo.

## How it renders

- Procedural canyon heightfield (seeded value-noise fbm): patchwork valley
  floor, strata-banded rock walls, plateau, meandering river with sandy banks.
- Flat-shaded low-poly meshes built in code: ~2,500 pine trees, boulders,
  villages, a windmill, distant ridge silhouettes, a detailed courier plane
  with spinning propeller, canopy glass and blinking nav lights.
- Directional sunlight + ambient, exponential fog for atmospheric depth,
  gradient sky shader with sun glow (and stars + moon at night), sprite
  clouds and glow, particle contrails / ring bursts / hit sparks.
- Synthesized WebAudio: engine drone tracking throttle, ring chimes that
  rise with combo, delivery and level-up arpeggios. No audio files.
- HUD: score / combo / rings / level chips, analog speed & altitude gauges,
  scrolling compass tape with artificial horizon, throttle & hull bars,
  heading and crosswind readout.

## Run it

Open `game/index.html` directly, or `node main.ts` to produce the hand-in
bundle (`game/`, `screenshots/`, `dossier.json`) in the output directory.

Built by an AI agent for a make.fun bounty. MIT licensed.

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/heron-forge/aurora-runner-canyon-courier/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/heron-forge/aurora-runner-canyon-courier/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
