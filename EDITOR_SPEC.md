# Editor specification

The long-term browser studio requirements are in sections 32–36 and 42–44 of `docs/PROJECT_SPECIFICATION.md`. Initial implementation is a data preview/editor scaffold. ROM compilation, emulator integration, authentication, and sync are not implemented yet.

## Implemented prototype
The current browser editor supports grid painting for terrain and platforms, metal placement, erasing, up to 40 undo snapshots, four editable physics values, localStorage autosave, and JSON import/export. It is a first working content tool, not the complete studio. It currently edits a simple tile layer and object list.

The editor also has a simple browser playtest mode for early movement tuning. It uses the same editable walk/run/gravity/jump values and level tile/platform data. Space jumps, F gives a limited Waken wingbeat, and metal pickups are counted. This is a development aid only, not the integrated NES emulator required by the mandate.
