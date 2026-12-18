# Oskar og Waken NES

An original NES platform adventure and browser-based development studio. The full project mandate is preserved in [`docs/PROJECT_SPECIFICATION.md`](docs/PROJECT_SPECIFICATION.md).

## Browser editor prototype

The editor opens the ten campaign proposals from [`levels/index.json`](levels/index.json). It supports lengthening and shortening a level, background presets, terrain/platform painting, enemies, chests, checkpoints, boss areas, tree entrances/exits, character-switch points, and a catalog-driven bank for characters, enemies, and modular hollow-tree components. Placed characters can be assigned contextual animation states. It also supports object selection and movement, layer visibility/locking, undo, local autosave, JSON import/export, and browser movement playtest. Local saves use this browser's local storage. Export user-authored levels to retain portable files.

Open `editor/index.html` from a local static web server or a published copy. The editor loads level JSON and sprite images with fetch/module requests, so browser `file://` access may be restricted. The browser playtest is a tuning aid and is not the integrated NES emulator required for completion.

## Campaign proposals

Nine ordinary first-pass level proposals and a separate Dragefjellet finale are available. Each ordinary level targets 40 metal pieces, divided into 30 main-route and 10 optional placements, with a checkpoint, exit, enemies, chests, background theme, and boss area where appropriate. All are provisional and intended for editing. Regenerate the campaign data with `python3 tools/generate_level_proposals.py`.

## NES build status

The repository includes an NROM bootstrap. cc65 (`ca65` and `ld65`) was not available in the development environment, so a ROM has not been built or verified. The browser editor does not compile an NES ROM yet.

## Tests

Run `make test` to validate project data and playtest movement logic. These automated checks do not replace browser, emulator, or physical NES verification.

## Privacy

Project assets and story materials are private by default. Source character sheets included personal reference photos, which were not copied into the repository. Derived placeholder art is stored locally. Avoid publishing project assets without approval.
