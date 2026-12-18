# Test report

## 2026-12-18
- Environment discovery: passed. Checked PATH for cc65 tools, common NES emulators, Homebrew, and MacPorts. None were present.
- ROM compilation: not run because `ca65` and `ld65` are unavailable.
- Emulator validation: not run because no NES emulator was found.
- Browser preview: source scaffold created, manual browser validation not yet run.

## 2026-12-18 editor update
- `node --check editor/app.js`: passed.
- `make test`: passed.
- JSON parsing for the sample level and project manifest: passed.
- Browser interaction and localStorage behavior: not manually verified.
- ROM compilation remains unavailable because ca65 is not installed.

## 2026-12-18 playtest update
- `node --check editor/app.js`: passed after playtest implementation.
- `make test`: passed.
- Local browser server launch: blocked by sandbox `PermissionError` while binding a port, so no interactive browser verification was completed.
- Playtest physics and collision behavior: not yet verified in a browser.

## 2026-12-18 placeholder asset and mechanics update
- `node --check editor/app.js`: passed.
- `python3 tools/generate_placeholder_sprites.py`: passed and produced a 64×32 RGBA PNG.
- `make test`: passed.
- Visual/gameplay verification remains pending because the sandbox cannot serve the local editor in a browser.

## 2026-12-18 SMB3 movement calibration update
- `node --check editor/app.js` and `node --check editor/playtest.js`: passed.
- `node --test tests/playtest.test.js`: 7 passed, including measured acceleration target and retained air momentum.
- `make test`: includes the Python project checks and Node playtest tests.
- Calibration values are based on public frame-advance observations. No new reference-game capture or browser interaction was available in this sandbox.

## 2026-12-18 campaign editor and character proportions update
- `python3 tools/generate_level_proposals.py`: passed, generated ten campaign JSON files and level index.
- Project data validator confirmed nine ordinary levels each have 40 metal pieces, exactly 30 main-route and 10 optional, plus a checkpoint and exit. It confirmed the finale has three prison cells, three required keys, and fragment seven.
- `python3 tools/generate_ingrid_placeholder.py`: passed, generated a 16×26-frame sheet.
- `node --check editor/app.js`: passed after adding campaign selection, resize, object tools, inspector, and layer visibility/locking.
- `make test`: passed, including all seven playtest tests.
- No interactive browser test was possible. Canvas interactions, localStorage persistence, resize behavior, and exported files remain to be verified in a browser.


## 2026-12-18 character bank and hollow-tree update
- `node --check editor/app.js`: passed.
- JSON parsing for the character animation catalog and hollow-tree kit: passed.
- `make test`: passed, including 5 catalog/tree/editor/art checks and 7 playtest checks.
- `git diff --check`: passed.
- Browser interaction remains unverified because the editor could not be served in the restricted sandbox. The canvas markers are editor placeholders. The generated tree/enemy images are concepts, not NES-ready art.

- Added checks for specified enemy behavior defaults and the labeled per-character editor fields.

## 2026-12-18 ROM and OOWL build
- Built cc65 from source and compiled `build/oskar-og-waken.nes` as NROM-256. `tools/validate_ines.py` confirms a 40,976-byte iNES image with 32,768-byte PRG and 8,192-byte CHR.
- Headless JSNES tests pass for frame output, ground rendering, Oskar's 16×32 rendering bounds, and horizontal controller input.
- Oskar's provisional PNG is converted into CHR 2bpp and palette-per-tile metadata. The rendered capture was visually checked at a 4× nearest display scale.
- `make levels` compiled all ten proposal files to OOWL v1. Deterministic round-trip and malformed input checks pass.
- `make test` passes 17 Node tests and 3 Python tests. `make rom-test` passes 2 emulator tests.
- `node --check editor/app.js` and `git diff --check` pass.
- Manual browser verification is still blocked because Python's local static server cannot bind a socket in this environment (`PermissionError`). No physical NES verification was performed.
# Editor playtest world systems update

- `make test` passed project validation, 35 Node tests, and 3 Python NES-build tests.
- `python3 tools/build_editor_site.py` built the public preview bundle with the new renderer module, terrain tiles, background image, and ten enemy sprites.
- `git diff --check`, JavaScript syntax checks for `app.js`, `playtest.js`, and `renderer.js`, and Python compilation of `prepare_editor_art.py` passed.
- New automated coverage includes enemy patrol/flight/drop/hop/charge behavior, player damage and stomp, checkpoints, heart/life depletion and restart, the five terrain IDs, stable walk animation timing, and camera pixel alignment.
- Interactive deployed-browser verification is still pending for this update.
