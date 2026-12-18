# Oskar og Waken NES

An original NES platform adventure and browser-based development studio. The complete project mandate is preserved in [`docs/PROJECT_SPECIFICATION.md`](docs/PROJECT_SPECIFICATION.md).

## Browser editor

The editor opens ten editable campaign proposals from [`levels/index.json`](levels/index.json). It supports level length, background presets, terrain and platforms, characters and enemies, chests, checkpoints, boss areas, tree entrances and exits, character switching, layer visibility, object editing, local autosave, JSON import/export, and browser playtesting. Character and enemy profiles include their own animation states and adjustable behavior fields. The modular hollow-tree kit includes interior and exterior pieces and transition points.

The editor can export a level as JSON or as OOWL v1 binary level data. It also includes a JSNES panel that loads a locally built ROM or a user-selected iNES ROM. Left and right arrows move. Space, Up, or W trigger A for jumping. F triggers B.

Open `editor/index.html` through a local static web server. Browser `file://` mode may block modules and local assets. A local HTTP preview was verified. The editor also has a GitHub Pages workflow that assembles a runtime-only site bundle. The emulator's built-ROM button expects `build/oskar-og-waken.nes` and a local server path that can reach that file.

## Campaign and level data

The campaign contains nine ordinary level proposals and a separate Dragefjellet finale. Ordinary levels target 40 metal pieces, split into 30 main-route and 10 optional placements, with a checkpoint, exit, enemies, chests, biome background, and boss area where appropriate. These are proposals for editing. Regenerate JSON with `python3 tools/generate_level_proposals.py`, then compile OOWL files with `make levels`.

The OOWL v1 files are validated by deterministic encode/decode tests. They are editor and campaign build assets. The current NROM demo does not yet load these files into gameplay.

## NES build

The repository now builds a valid iNES 1.0 NROM-256 smoke-test cartridge with 32 KiB PRG-ROM and 8 KiB CHR-ROM. It initializes the PPU and palette, draws a forest-floor test strip, converts the provisional Oskar PNG into NES 2bpp tiles and per-tile sprite palettes, and implements left/right movement and a fixed-height jump. Build it with `make rom` when `ca65` and `ld65` are available on `PATH`, or set `CC65_BIN=/path/to/cc65/bin`.

`make rom-test` boots the cartridge in the vendored JSNES emulator and verifies rendered output and horizontal controller input. The ROM is a first technical prototype. It does not yet implement the SMB3 movement model, scrolling campaign, slope collision, Waken flight, collectibles, or banked level data.

## Tests

- `make test` runs project-data, catalog, playtest, OOWL round-trip, CHR generation, and iNES validation tests.
- `make rom-test` builds the ROM and verifies it in JSNES.
- `make levels` compiles all ten campaign proposals to ignored `build/levels/*.oowl` files.

The editor UI has been manually opened and checked through a local HTTP preview. The 8BitDo controller has not yet been physically tested. Emulator boot and ROM controller logic have been tested headlessly in JSNES. No physical NES verification has been performed.

## Art and privacy

The supplied character sheets define the design direction and editor catalog. The pixel sprites and concept art currently stored in the repository are provisional. The converter currently uses the provisional Oskar sprite only. Personal reference photos were not copied into the repository. The Pages preview workflow publishes only the static editor and runtime assets. The main repository is being made public at the user’s request so Pages is available on the current GitHub plan.
