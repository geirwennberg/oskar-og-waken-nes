# Editor playtest systems

The browser playtest is a provisional gameplay sandbox. It uses the project's 60 Hz fixed-step simulation and is separate from the current NES ROM engine.

## Oskar

Oskar starts with three lives and three hearts. Contact damage removes one heart and grants temporary invulnerability. Losing the third heart costs a life and returns Oskar to the latest checkpoint. Falling out of the level also costs a life. When lives run out, Enter restarts the test with three lives and three hearts.

The walk cycle advances on simulation ticks. Each pose is held for nine 60 Hz ticks. Oskar and the camera now use matching pixel rounding, which prevents a one-pixel camera-follow oscillation. The old cycle also selected poses from wall-clock time and advanced them too quickly. Both effects are corrected. Jump height and the measured SMB3 movement profile are unchanged.

## Checkpoints

Checkpoint objects are editor markers and are not rendered during play. Touching one stores a safe respawn coordinate based on the terrain underneath it. If there is no checkpoint, Oskar returns to the level spawn point.

## Enemy behavior

The catalog's behavior properties are copied into each placed enemy and can be adjusted in the selected character's editor. The playtest now interprets those values for the ten designs with supplied art.

| Enemy | Playtest behavior |
| --- | --- |
| Giant beetle | Patrols and charges when Oskar enters its editable detection radius. A wall begins its recovery timer. |
| Larva | Patrols forward and can drop into a gap. |
| Spider | Waits above its placed anchor, drops when Oskar enters its vertical lane, pauses, then retracts. |
| Wasp | Pursues Oskar in the air with a wavering path and editable speed and variation. |
| Enchanted butterfly | Drifts across the route and gently pushes Oskar without dealing damage. |
| Ant | Patrols and turns at walls and pit edges. |
| Grasshopper | Patrols with a configurable hop interval and hop velocity. |
| Centipede | Patrols, turns at holes, and hops over obstacles up to its configured height. |
| Nest fly | Air-patrols around its initial position. |
| Mushroom guardian | Holds its position and damages Oskar on contact. |

The ten forest enemies each use a provisional three-pose sprite strip cropped from the small key poses on the supplied enemy sheet. Strips use the catalog's gameplay frame sizes and limited per-character palettes. Movement loops cycle those frames while behavior adds simple bounce, direction changes, flight paths, or spider thread rendering. These sprites still need hand cleanup and visual approval.

The giant beetle now waits until Oskar is within four blocks, can jump across short gaps during a charge, and falls when it leaves the ground. Stomped enemies bounce, tumble, and continue falling through the level before removal. Gold metal pickups use a 16×16 four-color sprite.

## Terrain and scenery

The material picker uses five 16×16 metatiles from `assets/worlds/terrain-source/source.json`: dark soil, grass top, moss, roots, and stone detail. Water and rose thorns are defined as additional terrain elements in `assets/worlds/editor-elements.json` and use tile values 6 and 7. Water passes through, renders with a short shifting pixel ripple, and reduces horizontal speed and acceleration by 25%. One water tile is safe when solid terrain supports the player below it. Two vertically stacked water tiles deal one heart per second while Oskar is immersed. Rose thorns are a solid floor and deal one heart per second while Oskar stands on them. Both hazards can be escaped by moving away or jumping. Continuous terrain hazards use their own one-second timer and do not inherit the normal enemy-hit invulnerability delay.

The source includes 2bpp pixel rows, NES palette indices, collision and repeat metadata, plus CHR tile data. `tools/prepare_editor_art.py` builds the editor atlas from those original indexed pixels. Grass and moss are surface caps rendered over their recommended soil fill. The editor's JSON library previews and saves the water and thorn properties with the other elements. The source README notes that ROM integration and physical NES output have not been tested.

Forest scenery uses the user-supplied hollow-tree illustration, reduced to a transparent pixel-art element. Distant and nearer copies move at different rates behind the level camera. Interior/tree-root and withered-forest presets use alternate backdrop colors and shapes.

## Known limits

- These interactions run in the browser playtest. The assembled NES ROM does not yet contain this world simulation.
- Enemy movement uses provisional three-pose loops cropped from the supplied design sheet. The sprites still need manual pixel cleanup and review.
- A genuine one-way platform collision system and enemy projectiles remain future work.
