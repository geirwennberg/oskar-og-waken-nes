# SMB3 movement reference for tuning

Super Mario Bros. 3 is the primary feel reference for Oskar's ground movement. These observations provide a measurable starting point. They describe a particular character form and test context, so they are benchmarks rather than universal constants. The game remains an original implementation with its own character-specific tuning.

## Frame-measured observations

The Frame Advance analysis reports the following for SMB3 movement:

- Walking reaches about 1.5 pixels per frame.
- Holding B raises normal running speed to about 2.5 pixels per frame.
- From standing still, a normal form reaches running speed in about 46 frames. The acceleration logic advances on 14 out of every 16 frames.
- A full P-meter can raise top speed to about 3.5 pixels per frame. The prototype does not implement this meter yet.
- Releasing directional input slows Mario on the ground, while horizontal speed is retained in the air.
- A standing jump begins near 3.5 pixels per frame upward. At full speed, takeoff reaches about 4 pixels per frame.
- A held standing jump reaches about 71 pixels. A one-frame A press reaches about 21 pixels.
- Downward speed levels off at about 4 pixels per frame.

Source: [Frame Advance, Super Mario Bros. 3](https://frameadvance.net/games/super-mario-bros-3/). The control roles are also consistent with Nintendo's [official NES manual](https://www.nintendo.co.jp/clv/manuals/en/pdf/CLV-P-NAACE_en.pdf).

## Prototype parameters

The browser playtest currently starts with these values. They are initial calibration targets, not a claim of frame-perfect reproduction.

| Parameter | Starting value | Tuning note |
|---|---:|---|
| Walk speed | 1.5 px/frame | Reference walk cap |
| Run speed | 2.5 px/frame | Reference B/run cap |
| Ground acceleration | 0.055 px/frame² | Reaches the cap in roughly 46 frames |
| Ground friction | 0.16 px/frame² | Approximation pending frame-by-frame comparison |
| Air control | 0.035 px/frame² | Keeps existing air momentum while allowing correction |
| Held-jump gravity | 0.11 px/frame² | Tuned to reproduce the measured held-jump height |
| Released-jump gravity | 0.39 px/frame² | Short-hop approximation tuned to the one-frame tap height |
| Falling gravity | 0.25 px/frame² | Approximation for descent before the terminal-speed cap |
| Initial jump velocity | -4 px/frame | Full-speed reference magnitude used as a starting point |
| Maximum fall speed | 4 px/frame | Reference terminal fall speed |

## Validation plan

Record positions frame by frame from the same SMB3 version, character form, and starting conditions. Compare walk/run acceleration, stopping distance, direction reversal, takeoff velocity, short-hop height, held-jump height, airtime, and fall cap. Keep one test profile for the reference and separate tunable values for Oskar. Do not use original game code or game assets in this project.
