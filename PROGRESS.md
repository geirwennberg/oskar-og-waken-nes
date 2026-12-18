# Progress

## 2026-12-18 · Tilbuttskogen v2 and playtest HUD
- Imported and retained the supplied terrain/forest v2 source package and CHR files under `assets/worlds/tilbuttskogen-v2/`.
- Connected the five terrain materials to the supplied 16-mask atlas. Rendering now derives exposed sides and corners from neighboring solid tiles without changing the saved terrain IDs or campaign map geometry.
- Replaced the default forest visual with Frisk Tilbuttskog. Added Syk Tilbuttskog to the background selector and element previews.
- Added the supplied forest panorama to the browser renderer with 7/8 camera movement in the upper 176 pixels and 1:1 movement below. This is a browser preview implementation. The NES ROM still needs mapper IRQ/raster-split work to reproduce that parallax on hardware.
- Simplified the playtest HUD to outlined lives text, small hearts, and the flight-energy bar without the former dark panel.
- `make test` passes 41 Node tests and 8 Python tests. ROM CHR/nametable integration and physical NES verification remain future work.

## 2026-12-18 character design review
- Replaced Ingrid's four-frame abstract placeholder with six poses cropped from her supplied walk strip. The game frame remains 16×26 so she keeps the user's requested smaller scale.
- Replaced Waken's geometric dragon placeholder with five sheet-based ground poses and four dedicated flight poses. Editor previews and placed characters use separate state frame ranges for walking and flying.
- Checked the remaining supplied sprites at enlarged nearest-neighbor scale. Meiken and Beiken retain their reviewed strips. Mjaufi, Eikor, Hubert, and Rotkongen keep readable defining features. Oskar's separate side-profile strip remains the current draft. Enemy artwork remains provisional.
- Added a reproducible extractor that reads cropped reference strips without including the source design sheets' reference photos.
- `make test` passes 39 Node tests and 7 Python tests. Pixel-art palette and edge cleanup remain open, so these are closer reference-based drafts rather than approved final art.

## 2026-12-18 enemy animation pass
- Replaced oversized enemy-sheet crops with three-pose sprite strips drawn from the user's forest-enemy reference sheet.
- Each frame matches the catalog gameplay size and uses a small per-enemy palette. Browser movement states now cycle through the poses.
- Added automated checks for all ten sprite strip dimensions and updated the milestone and art notes. These first-pass crops remain provisional and need manual pixel cleanup.

## 2026-12-18
- Created project scaffold and preserved full user specification.
- Added initial assembly ROM bootstrap and sample level data.
- Added browser preview/editor scaffold.
- Toolchain and emulator checks found no installed NES compiler or emulator. ROM build is pending.
- No character references were attached with the specification.
- GitHub remote has not been created because no authenticated GitHub integration or CLI was detected.

## Next
Install or provide a usable cc65 toolchain, build and inspect the ROM, then implement the first playable movement loop.

## 2026-12-18 follow-up
- Replaced the static browser preview with a usable tile-grid level editor. It supports terrain/platform/metal placement, erasing, undo, physics parameter editing, local browser storage, and JSON import/export.
- Verified JavaScript syntax with `node --check`, project data with JSON parsing, and `make test` static checks. Browser interaction has not yet been manually exercised.
- ROM assembly and gameplay remain unimplemented beyond startup stub. Build still awaits cc65.

## 2026-12-18 autonomous continuation
- Added an in-editor playtest mode with keyboard movement, acceleration, walk/run speed, jump, gravity, simple tile/platform collision, and respawn after falling. This provides a browser-side physics sandbox while the real ROM toolchain remains unavailable.
- Added a limited Waken wingbeat action, a regenerating flight-energy meter, metal pickup collection, and a temporary Oskar pixel rendering in playtest.
- Generated an original 16×16 placeholder character sheet for Oskar, Ingrid, Waken, Meiken, Beiken, Mjaufi, Eikor, and the wizard, along with a reproducible generator and sprite map. These are provisional assets.
- GitHub remote is configured from Desktop, though direct remote verification is still limited by this environment's DNS/network restriction.
- Could not launch a local HTTP server in this sandbox because binding a local port returned `PermissionError`. Browser interaction and feel therefore remain unverified.

## SMB3 movement calibration update
- Added a measured reference note based on public frame-by-frame SMB3 analysis and Nintendo's control manual.
- Reworked the browser playtest around independent acceleration, ground friction, air control, held-jump gravity, fall gravity, and fall speed settings.
- Added seven automated Node tests covering settling/collision, speed caps, 46-frame acceleration target, retained air momentum, jump, metal pickup, and Waken energy.
- Updated the test level's provisional movement target values. They are not yet confirmed against live SMB3 capture or NES hardware.

## Campaign editor and character proportions update
- Generated nine ordinary editable level proposals and a separate Dragefjellet finale. Ordinary levels include 40 metal placements each, with a 30/10 main/optional split, checkpoint, exit, enemies, chests, biome background and boss areas for six fragment bosses.
- Expanded the browser editor with a level selector, adjustable level length, background presets and modules, terrain/platform/entity placement, object selection/move/resize/rename/delete, and layer visibility/locking.
- Added size guidance from NES hardware references. Oskar is 16×32, Ingrid's frame is 16×26 with a narrower visible body, and Waken remains 32×32 as shown on his gameplay design sheet.
- Created an Ingrid placeholder generator for the revised height. The source character sheets' reference photos remain outside the repository.
- Automated data and playtest tests pass. The interactive browser editor still could not be served or manually verified in the restricted sandbox.
- Local searches across common install paths and the workspace did not find cc65/ca65/ld65 or a NES emulator. No authenticated GitHub CLI is installed. No external content was published.
- Character reference images remain absent, so milestone 4 final art is pending. Temporary graphics stay clearly provisional.

## Character bank and hollow-tree editor update
- Added a catalog-driven character and enemy bank. The user-supplied sheets define contextual animation states for Oskar, Ingrid, Waken, Meiken, Beiken, Mjaufi, Eikor, Hubert, and Rotkongen. Additional enemies and bosses are explicitly provisional.
- Added editor controls to place any catalog entry in a world and assign a contextual state. The canvas currently shows labeled placeholder markers. Character art previews and intuitive profile editors cover dimensions, palette, role, animation states and behavior variables. Runtime animation playback and NES sprite conversion remain future engine work.
- Added a modular hollow-tree kit for exterior/interior transitions, bark walls, one-way branch ledges, roots, vines, canopy, portals, lights, and hazards. The editor can place and resize these modules and save their collision/layer metadata.
- Added the ten enemies in the supplied forest sheet. Their behavior, attacks, speed, health, and difficulty remain deliberately open for later playtesting as requested.
- Generated and saved provisional concept images for the hollow tree and enemy lineup. These images are design proposals, not NES-ready assets.
- `make test` passes project validation, character/tree catalog checks, and seven playtest physics checks. Browser interaction was not manually tested in this sandbox.

- Recorded the newly described enemy behaviors as defaults: spider drop, wasp erratic pursuit, beetle charge at an editable five-block radius, harmless pushing butterfly, rhythm-hopping grasshopper, wall/pit patrol ants, obstacle-hopping centipede (up to one block), and larva that falls into holes. The editor exposes per-character labeled controls for profile and behavior variables, plus animation-state rows and an art preview, and exports/imports the full catalog. New characters can be created in the same panel. Matching enemy instances in the open level receive saved profile defaults. Behavior runtime is implemented in the browser playtest systems documented below.
- Added a provisional Beiken concept strip derived from his supplied character sheet.

## 2026-12-18 ROM, compiler, and milestone 4 continuation
- Built cc65 tools from source in `/private/tmp/cc65-src` and produced a valid 40,976-byte iNES NROM-256 smoke-test ROM (32 KiB PRG + 8 KiB CHR).
- Replaced the blank ROM startup with PPU initialization, palette and ground rendering, an Oskar metasprite, left/right controller input, fixed jump, gravity, and landing.
- Added conversion from the provisional 16×32 Oskar PNG to NES 2bpp CHR and per-tile sprite-palette assignments. Verified the image at native NES resolution in a JSNES-rendered capture.
- Vendored JSNES 3.1.0 and its Apache-2.0 license for offline editor preview and repeatable headless tests. Wired ROM file loading and pause/resume into the editor.
- Added OOWL v1 deterministic level binaries and compiled all ten campaign proposals. The editor can export the same format. These level files are not yet loaded by the NROM gameplay engine.
- Added iNES validation, CHR checks, campaign binary round-trip tests, and ROM emulator tests. `make test` passes 17 Node checks and 3 Python checks. `make rom-test` passes 2 emulator checks.
- Attempted a local static web server again. The environment rejected socket binding with `PermissionError`, so the browser editor and its emulator panel remain unverified interactively.
- M1 has a working reproducible local build. M2 is an early playable slice. M3 is a feature-rich editor prototype with an emulator panel and level export. M4 has provisional Oskar conversion and the character/tree catalog. Full gameplay, visual production assets, and browser validation remain open.

## 2026-12-18 editor preview and controller work
- Prepared the first campaign level as the editor's default playtest level, resized to 176 tiles (2,816 px) as a representative SMB3 course length. The level now has its own adjustable, provisional SMB3-inspired physics profile.
- Added a fixed-size 256×240-equivalent playtest viewport at 2× scale, with one horizontal camera anchor and end-of-level clamping.
- Added standard browser Gamepad API controls and status reporting for connected controllers. The documented layout is D-pad/stick, A jump, B run, X Waken. A physical 8BitDo has not yet been checked.
- Added a Pages build workflow that assembles a runtime-only site bundle, excluding project mandate, source design documents and tests. The bundle builds locally and the editor was opened and checked through a local HTTP server.
- `node --test tests/*.test.js`, `python3 tests/validate_project.py`, and `python3 -m unittest tests.test_nes_build` pass. JavaScript syntax checks and `git diff --check` pass.
- User approved a public main repository and the GitHub Pages editor preview was published and browser-checked. The current changes below still need to be pushed and redeployed.

## 2026-12-18 playtest art and world behavior
- Traced Oskar's uneven walk cycle to both wall-clock pose timing and one-pixel camera/player rounding disagreement. Poses now advance after fixed simulation ticks, and the camera and sprite use matching pixel rounding.
- Rebuilt the five selectable 16×16 terrain materials from the user's terrain tile sheet. Earth with grass cap, stone, moss, forest floor, and root/bark. The fifth material is a provisional addition because four names were given for five requested choices.
- Cropped the ten illustrated forest enemies from the user-supplied lineup and added provisional sprite assets. Implemented their editable behavior properties in the browser playtest, including pit/wall patrol, larva falls, spider drop and retract, wavering wasp pursuit, non-damaging butterfly push, rhythmic grasshopper hops, centipede obstacle hops, and beetle charge radius.
- Added a three-life / three-heart HUD, contact damage, brief invulnerability, stomp defeats, life loss and restart behavior. Checkpoint markers now act as respawn triggers and are hidden during play.
- Added a two-speed parallax forest background from the supplied hollow-tree illustration. Interior and withered presets use alternate backdrop treatments.
- Automated checks cover the new behavior and life/checkpoint systems. The browser preview is being rebuilt and will be visually checked before publication.

## Editor workspace usability
- Promoted the level canvas and playtest button to a full-width workspace at the top of the editor.
- Grouped drawing tools, layer visibility/locks, enemy choice, and chest contents directly under the canvas.
- Replaced the element category dropdown with keyboard-accessible tabs that filter the preview cards and show per-category item counts.
- `make test` passes 41 Node tests and 9 Python tests. `git diff --check` passes. The local preview server could not be started because this environment blocks socket binding. The rebuilt public preview still needs browser verification.
