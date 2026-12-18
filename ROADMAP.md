# Roadmap and milestone status

## Milepæl 1 – Project foundation

Status: **built and testable, with repository privacy and remote authentication still to confirm**.

- Project structure, mandate, and documentation are present.
- A GitHub remote is configured.
- cc65 was built locally from its official source for this development session. The Makefile supports a supplied cc65 toolchain.
- Reproducible NROM-256 build, iNES validation, and headless emulator smoke tests pass.
- The ROM build is not currently committed as a generated binary. It is reproducibly created with `make rom`.

## Milepæl 2 – First playable prototype

Status: **early technical slice**.

- A 16×32 Oskar placeholder renders on a simple ground strip.
- Left/right controller input, a fixed jump, gravity, and ground landing work in the ROM emulator test.
- Browser playtest already has tunable movement values and basic object pickup and Waken energy behavior.
- Missing from the ROM are running, braking, variable jump height, air control, slopes, scrolling, Waken flight, metal collection, and SMB3-calibrated physics.

## Milepæl 3 – First browser editor

Status: **editor prototype with export and ROM preview; manual browser verification and gameplay export remain open**.

- Ten campaign proposals can be edited. Length, layers, terrain, background, objects, characters, enemies, and tree modules are supported.
- JSON and OOWL v1 level exports are available. All ten campaign files compile to deterministic OOWL data.
- A vendored JSNES panel can load local or user-selected ROM files. ROM input, pause/resume, keyboard defaults, and Space/F mapping are implemented.
- Browser UI could not be served for interactive testing because this environment rejects local socket binding.
- OOWL files are not yet linked into the NROM cartridge. ROM export from the editor, controller support for the editor playtest, and save/publish integration remain incomplete.

## Milepæl 4 – Graphics and characters

Status: **design catalog and provisional pipeline underway**.

- User-supplied character sheets are represented in the editor catalog with contextual animation states.
- Provisional Oskar art is converted to NES-compatible 2bpp CHR tiles with palette assignments per 8×8 sprite tile.
- Character/enemy placeholders, a modular hollow-tree kit, and concept images are included.
- Missing are reviewed, production-quality sprites for the full cast, animation frame conversion and playback, portraits, forest tilesets, backgrounds, and progressive forest-decay graphics.

## Later milestones

Milestones 5–9 cover complete mechanics, audio, story, full development studio functionality, and final quality assurance including hardware testing. The campaign, character catalog, and behavior profiles are structured to support that work, while remaining placeholders where the source material or tested behavior is incomplete.
