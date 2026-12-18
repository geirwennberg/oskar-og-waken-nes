# Browser level editor

## Current implementation

- Level library fed by `levels/index.json`, with nine ordinary campaign proposals and a separate finale.
- Horizontal view of the full level with scrollable canvas.
- Width resize from 32 to 256 tiles, preserving overlapping terrain and background tiles, and clipping objects outside a shortened level.
- Named background themes, background-decoration tiles, terrain and platform drawing.
- Placement tools for metal, enemies, chests, checkpoints, boss areas, tree entrances/exits, and character-switch points.
- Select, drag, resize, rename, and delete objects. Keyboard Delete removes the selected object.
- Separate background, terrain, and object layers can be hidden or locked.
- Up to 60 undo snapshots, autosave per level to browser local storage, and JSON import/export.
- Editor fields for physics values used in the movement playtest.
- Browser movement playtest for Oskar movement, jump, Waken flap energy, and metal pickup.

## Level format

Levels are JSON documents listed in `levels/index.json`. Each level has independent `tiles`, `backgroundTiles`, `objects`, `physics`, and `background` data. Pixel coordinates for objects use a 16-pixel tile grid as a default placement aid. Resizing and element inspectors can use pixel positions and dimensions. The data remains directly editable outside the editor.

## Known limitations

- Browser-only local saves are not synced back to repository files. Export edited JSON for a portable copy.
- New user levels are held in browser local storage until exported.
- Background presets are colored preview fields with simple module tiles. Final parallax artwork is not implemented.
- Prefab construction, tile palette customization, terrain auto-tiling, multi-select, clipboard, and layer ordering remain future work.
- The playtest is separate from a compiled ROM and is not the integrated emulator.

## Figur- og fiendebank

The editor loads `assets/animations/character-animation-catalog.json` and offers all entries for placement in any world. Placed actors store a character or enemy ID and a selected contextual animation state. Characters can be placed in a level even when they are story NPCs or non-playable allies. Each profile has an intuitive editor for its name, role, category, sprite path, frame size, palette, animation states and contextual triggers, and typed behavior variables. New characters and states can be added. Edits persist in local storage and the complete catalog can be imported/exported as JSON.

## Hult klatretre

The editor loads `assets/worlds/climbable-tree.json` as a modular kit. Components include hollow entrances, interior bark walls, branch ledges, root steps, vines, canopy, root floor, windows, lanterns, webs, and mushrooms. A placed component stores dimensions, visual layer, and a provisional collision type. Tree exterior, interior, and withered themes are available as background presets. Exterior/interior transitions are represented in the kit data. Climbing and portal behavior will be implemented and tuned later.
