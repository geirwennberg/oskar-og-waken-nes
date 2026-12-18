# Progress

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
