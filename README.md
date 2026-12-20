# Aurora Runner 3D — Canyon Courier

A true-3D canyon flight game in a single HTML file, built with the native
WebGL API — zero dependencies, no network requests, works offline by opening
`game/index.html` in a desktop browser.

![Aurora Runner key art](assets/key-art.jpg)

![Racing the rival at dusk](screenshots/01-dusk-rings.jpg)
![Rock gate mission by day](screenshots/02-day-canyon.jpg)
![Nitro boost at night](screenshots/03-night-run.jpg)
![Bullseye cargo drop](screenshots/04-dusk-runway.jpg)

## The game

You are the canyon courier — and you are not alone. A rival courier races
you through the canyon while a chain of timed missions keeps every minute
tense: overtake the rival, thread rings and rock gates, chain near misses,
fly the low canyon run, and drop cargo onto the runway bullseye.

- **Missions** — a new timed objective every ~45 s (race / rings / drop /
  near misses / combo / gate / low run), shown in the HUD with progress,
  countdown and reward (+450…+600, nitro and hull on completion; failure
  resets your combo).
- **Rival racer** — a visible teal courier with rubber-band pace; position
  and gap in the HUD, +250 for every overtake.
- **Nitro** — collect orange canisters (+45), hold SHIFT / BOOST button to
  surge with flame trail and FOV kick.
- **Barrel roll** — double-tap ←/→ (or Q/E, ROLL button): +40 style points
  and brief invulnerability.
- **Cargo drop** — SPACE / DROP button releases the crate under a parachute;
  land it on the red bullseye for +650 (accuracy tiers +380/+170/+40).
  Low runway passes pay +150. Cargo reloads in 7 s.
- **Hazards** — rock spires, hot-air balloons, bird flocks, rock-arch gates
  (+220 threaded, −22 crashed) and storm zones with turbulence and thick fog.
- **Scoring** — ring 25 × combo (bullseye 40 × combo, cap ×16), near miss
  +50, repair star +60. Every 8 rings: level up, faster, tighter.
- **Hull & stall** — hits cost hull, repair stars/deliveries/missions restore
  it; throttle too low (R/F) and the wing stalls.
- **Results screen** — grade S/A/B/C, missions done/failed, overtakes,
  bullseyes and average drop accuracy. Best score persists in `localStorage`.

## Controls

| Input | Action |
| --- | --- |
| ← → ↑ ↓ or WASD | steer / climb / dive |
| SHIFT (hold) | nitro boost |
| SPACE | drop cargo |
| double-tap ← / →, or Q / E | barrel roll |
| R / F | throttle up / down |
| Mouse or touch drag | steer |
| BOOST / DROP / ROLL buttons | touch actions |
| M | mute |
| Enter / Space | take off |

URL options: `?scene=day|dusk|night` lighting, `?demo=1` autopilot demo.

## How it renders

Hand-written WebGL (no engine, no libraries) with a full post chain:

- **Real-time shadows** — 1024² shadow map with PCF soft edges; the plane,
  trees, spires, gates, balloons, villages and the canyon walls themselves
  cast onto the terrain.
- **Post-processing** — bright-pass bloom, ACES filmic tone mapping, FXAA,
  chromatic aberration and a radial speed blur + vignette that deepen with
  velocity and nitro boost. Dynamic resolution keeps weaker GPUs smooth.
- **Procedural terrain shading** — the fragment shader blends strata-banded
  rock, meadow patchwork, dirt, scree and snow by height and slope, with
  noise-perturbed normals; the river flows with foam, fresnel sky reflection
  and sun glints, and waterfalls sheet down the canyon walls into mist.
- **Detailed aircraft** — lofted fuselage with painted cheatlines, tapered
  dihedral wings, animated ailerons / flaps / elevator / rudder, a pilot
  behind fresnel-glass canopy, blurred propeller disc, landing gear, nav
  lights and tail-number decals. The rival courier gets the same treatment.
- **Living environment** — two cloud layers with shaded bellies and lit
  crowns, cirrus, flapping bird flocks, striped balloons with flickering
  burners, villages with lit windows, lamp posts and a church clock, a
  rotating windmill, snow-capped distant ridges and a lens-flare sun.
  Three lighting scenes (`?scene=day|dusk|night`): golden-hour dusk, bright
  day, and a night run under stars, the moon and aurora curtains.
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
