[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ruirui120/best-spot-the-difference-game-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ruirui120/best-spot-the-difference-game-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twin Tides — The Cartographer's Double

A tide-spirit has altered six plates in the atlas. As the cartographer's apprentice, compare each original with its copy, mark the changes on either side, and earn your rank.

![Sunspire Harbor with three changes marked on both plates](screenshots/1-play.jpg)

## Play offline

Open [game/index.html](game/index.html) in desktop Chrome. The game runs directly from disk. For a local server, run `python3 -m http.server 8080 --directory game` and open [localhost](http://localhost:8080/).

Choose a difficulty and open the atlas. Start at Sunspire Harbor and follow the route through Frostbell Vale, Saffron Wells, Opaline Reef, Starfall Hill and Verdant Hall. Each restored plate opens the next. The clock counts up and you can keep looking after par.

| Difficulty | Changes | Par | Mistakes allowed for 3 stars | Mistakes allowed for 2 stars |
| --- | ---: | ---: | ---: | ---: |
| Gentle | 5 | 2 min 30 s | 2 | 5 |
| Classic | 7 | 2 min | 1 | 3 |
| Sharp-eyed | 9 | 1 min 30 s | 0 | 2 |

Three stars require finishing by par without hints. Two stars allow twice par and up to two hints. Every finished plate earns at least one star.

## Controls

| Input | Action |
| --- | --- |
| Click or Enter | Open the atlas, play a selected plate or advance after clearing |
| Arrows or WASD | Choose difficulty on the title screen, navigate the atlas or move the crosshair |
| Click either picture | Mark a change at the pointer |
| Tab | Move to the same coordinates on the other plate |
| Enter or Space | Mark the crosshair position |
| Hold Shift or toggle Z | View the other plate at 2× magnification |
| H | Use a hint |
| P | Pause or resume |
| M | Mute or restore sound |
| R | Restart the same puzzle |
| Esc | Return to the atlas, go back or dismiss the guide |
| ? | Open or close the field guide |

## Systems

- **Paired illustrations.** Each scene uses one layered SVG drawing for both panels. A seed selects changes from 12 targets per scene and varies details such as colour and orientation. Look for additions, omissions, colour changes, flips, counts, patterns and size changes.
- **Field notes.** A correct mark rings both plates and adds a numbered note. Three hints per plate narrow a glowing quadrant to a single target. The results sheet names every change.
- **Scoring.** Each find starts at 100 points. Successive finds within 10 seconds earn an extra 25 per link, up to 200 per find. A miss costs 25 and a hint costs 50. Both break the streak. Each whole second saved against par adds 2 points.
- **Campaign.** The atlas keeps the highest stars, fastest time and best score for each plate separately by difficulty. Finish the sixth plate to see your rank and total best score. Progress and sound preferences stay in local storage when available, with an in-memory fallback.
- **Replay.** Return to the atlas for a fresh draw or append `?seed=1957` to reproduce a campaign draw. Daily plate uses the UTC date. Random plate picks a fresh seed. Both let you explore outside the campaign without changing its records.
- **Audio and display.** Web Audio synthesizes paper sounds and chimes after input. The 1280×720 desk scales to the window. The game uses local scripts, system fonts and vector art throughout.

## Package the entry

Use Node 22 with native TypeScript support. No dependency installation is needed.

```sh
mkdir -p /tmp/spot-out
MAKEFUN_OUTPUT_DIR=/tmp/spot-out node main.ts
```

The program copies `game/` and `screenshots/` into the destination and writes `dossier.json` using the supplied make.fun library. The default destination is `/output`.

[shots.json](shots.json) lists the four reproducible views. Append the listed queries to the game URL for the harbor, atlas, comparison lens and alpine results. These views leave saved progress untouched. For browser testing, `window.__twinTides.state` and `window.__twinTides.differences` expose snapshots. Target coordinates use a 600×500 grid measured from the top left of either picture.

<sub>Entered on [make.fun](https://make.fun/?ref=wp99nnnj&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
