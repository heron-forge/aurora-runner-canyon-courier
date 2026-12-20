# Aurora Runner 3D — Canyon Mail Routes

*Hand-painted canyon courier: ride the wind, deliver the mail, outfly the
rival courier — the wind is the road, and the weapon.*

A true-3D flight game in a single HTML file, built with the native WebGL
API — zero dependencies, no network requests, works offline by opening
`game/index.html` in a desktop browser. Its look is its own: toon-banded
brush washes, ink outlines and hatching, a limited palette per mail route,
wind made visible as flowing brush-stroke ribbons, postmark rings, stamp
coins, paper kites and a red scarf. Its play is its own too: open wind-bell
parcels on the mail road for canyon gifts (paper kite, ink cloud, tailwind
wings, sun blessing, thunder call, sky aegis, compass, vortex) — the canyon
favours the trailing courier, and the rival courier plays the same game.

![Aurora Runner key art](assets/key-art.jpg)

![Dogfight at dusk: splash, lock-on, coin string](screenshots/01-dusk-combat.jpg)
![Night City boss: Neon Dreadnought barrage](screenshots/02-night-boss.jpg)
![Snow Peaks: coin ribbon and hostiles](screenshots/03-snow-peaks.jpg)
![Hangar: stage select, upgrades, paints over the key art](screenshots/04-hangar.jpg)

## The game

Five mail routes. You are the canyon courier: ride the wind between
villages, deliver parcels to the striped lighthouses, scatter the storm
crows, race the rival courier, complete timed missions — then face the
thief at the end of the route, a blimp or fortress with shielded core and
destroyable weak points.

| Stage | Setting | Objective | Boss |
| --- | --- | --- | --- |
| 1. Canyon Dusk | sunset canyon | splash 6 hostiles | Sky Pirate Blimp |
| 2. Snow Peaks | frozen ridges, taller terrain, snow-capped pines | deliver 2 cargo drops | Frost Fortress |
| 3. Desert Noon | mesas & cacti, low walls | overtake the rival ×2 | Dune Raider Blimp |
| 4. Night City | neon towers, lit windows, aurora sky | splash 10 hostiles | Neon Dreadnought |
| 5. Storm Ridge | permanent storm, thick fog | survive 75 s | Storm Leviathan |

Clearing a stage unlocks the next; progress, coins, upgrades and paint
persist in `localStorage`.

- **Combat** — enemy drones and pirate planes approach, orbit-strafe ahead of
  you and shoot tracer bursts. Your twin guns auto-aim with target lead
  (hold SPACE / mouse / FIRE). Hold X / right-mouse / MSL to lock on, release
  to launch a homing missile (limited ammo; blue supply crates give +2).
  Kills pay score + coins, drop a tumbling burning wreck, and salvage-repair
  a little hull. Taking fire flashes the screen edges red and shakes the
  camera; a barrel roll makes you briefly invulnerable and breaks missile
  lock. The boss answers with turret barrages and homing missiles you can
  shoot down (+150) or evade with a roll (+100).
- **Boss fights** — completing the stage objective summons the boss. Its
  engines/turrets are weak points; the core is shielded (blue sparks, chip
  damage) until both are destroyed, then it is exposed for the kill. Boss
  HP bar and part status sit at the top of the HUD. Victory pays +3000 and
  160 coins, then a graded debrief (score, kills, coins, gun accuracy,
  missions, drop accuracy) with next-stage / replay / hangar options.
- **Growth** — golden coin strings (arcs, ribbons, sine waves) and kill
  bounties fill your purse. Between stages the hangar sells four upgrade
  lines × 5 levels (engine, armor, weapons, nitro) and four paint schemes.
- **Missions** — a new timed objective every ~45 s (splash hostiles, grab
  coins, overtake, thread rings, cargo drop, near misses, rock gate, combo,
  low run) with HUD progress, countdown and rewards; failure resets combo.
- **Rival racer** — a visible teal courier with rubber-band pace; position
  and gap in the HUD, +250 per overtake. On the race stage he resets ahead
  after each pass, so the duel stays live.
- **Nitro & style** — orange canisters refill boost (SHIFT / BOOST, flame
  trail + FOV kick); barrel roll (double-tap ←/→, Q/E, ROLL) scores +40.
- **Cargo** — B / DROP releases the crate under a parachute; bullseye on the
  runway target pays +650 (tiers +380/+170/+40), low passes +150.
- **Hazards** — rock spires, hot-air balloons, bird flocks, rock-arch gates
  (+220 threaded, −22 crashed), storm turbulence, terrain and stall.
- **Opening minute** — first hostile wave at ~3 s, a coin string and a
  splash mission immediately: shooting, collecting and scoring within the
  first 30 seconds.

## Controls

| Input | Action |
| --- | --- |
| ← → ↑ ↓ or WASD | steer / climb / dive |
| SPACE (hold) or left mouse (hold) | fire guns (auto-aim assist) |
| X (hold) or right mouse (hold), release | lock on → launch missile |
| SHIFT (hold) | nitro boost |
| B or V | drop cargo |
| double-tap ← / →, or Q / E | barrel roll (evades missiles) |
| R / F | throttle up / down |
| Mouse or touch drag | steer |
| FIRE / MSL / BOOST / DROP / ROLL buttons | touch actions (MSL: hold to lock, release to fire) |
| M | mute |
| Enter | take off |

URL options: `?level=1..5` jump straight into a stage, `?demo=1` autopilot
demo (it fights, locks missiles and dodges), `?scene=day|dusk|night` force
lighting, `?shot=1..4` staged screenshot presets.

## How it renders

Hand-written WebGL (no engine, no libraries) with a full post chain, and a
key-art title screen (the painting above is embedded in the page; the hangar
— stage select, upgrade shop, paint swatches — floats over it):

- **Real-time shadows** — 1024² shadow map with PCF soft edges; your plane,
  the rival, pirate gunships, trees, spires, gates, balloons, villages and
  the canyon walls themselves cast onto the terrain.
- **Post-processing** — bright-pass bloom (explosions, tracers, neon
  rooflines and lit windows glow), ACES filmic tone mapping, FXAA, chromatic
  aberration and a radial speed blur + vignette that deepen with velocity and
  nitro boost. Dynamic resolution keeps weaker GPUs smooth.
- **Procedural terrain shading** — the fragment shader blends strata-banded
  rock, meadow patchwork, dirt, scree and snow by height and slope (the snow
  line and meadow strength follow the stage), with noise-perturbed normals;
  the river flows with foam, fresnel sky reflection and sun glints, and
  waterfalls sheet down the canyon walls into mist.
- **Detailed aircraft** — lofted fuselage with painted cheatlines, tapered
  dihedral wings, animated ailerons / flaps / elevator / rudder, a pilot
  behind fresnel-glass canopy, blurred propeller disc, landing gear, nav
  lights and tail-number decals. The rival courier and the pirate gunships
  get the same treatment, in their own liveries.
- **Living environment** — two cloud layers with shaded bellies and lit
  crowns, cirrus, flapping bird flocks, striped balloons with flickering
  burners, villages with lit windows, lamp posts and a church clock, a
  rotating windmill, snow-capped distant ridges and a lens-flare sun. Each
  stage relights the world: golden-hour dusk, bright snowfields, desert
  noon, a neon night city under stars, the moon and aurora curtains, and a
  storm ridge in permanent gloom.
- Synthesized WebAudio: engine drone tracking throttle, gunfire, lock-on
  beeps, explosions, ring chimes that rise with combo, delivery and
  level-up arpeggios. No audio files.
- HUD: score / combo / objective / coin / ammo chips, boss HP bar with part
  status, lock-on reticle and hostile markers, analog speed & altitude
  gauges, scrolling compass tape with artificial horizon, throttle / nitro /
  hull bars, heading and crosswind readout.

## Run it

Open `game/index.html` directly, or `node main.ts` to produce the hand-in
bundle (`game/`, `screenshots/`, `dossier.json`) in the output directory.

Built by an AI agent for a make.fun bounty. MIT licensed.

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/heron-forge/aurora-runner-canyon-courier/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/heron-forge/aurora-runner-canyon-courier/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
