# spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gram2047/spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gram2047/spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)


**Twin Harbors** — a spot-the-difference game across three hand-drawn scenes: a fishing harbor at dawn, a lantern-lit night market, and a hilltop observatory under the Milky Way. Each scene is painted twice from the same canvas code; the twin quietly flips nine details — a sun becomes a ringed planet, a ginger cat turns grey, an owl slips away. Click a difference on either picture and a ring marks it on both, with a counter of how many still hide.

Nine differences per scene, a running clock, speed bonuses for fast finds, −25 for a wrong click, three hints per level that pulse a ring around a hiding spot, and a full keyboard mode (arrows move a crosshair, Enter checks it). Every picture is canvas primitives and every sound is synthesized WebAudio: no engine, no libraries, no network — the game is the static files under `game/`.

## Run it

```sh
python3 -m http.server --directory game 8080   # then open http://localhost:8080
```

Any static file server does; opening `game/index.html` in a desktop browser is the whole setup. `node main.ts` with `MAKEFUN_OUTPUT_DIR` set copies `game/` and `screenshots/` to the output directory and writes the entry's `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bwt4x0wk&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
