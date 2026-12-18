# Changelog

## Unreleased
- Reorganized the editor around a full-width, top-of-page build/playtest workspace with the Playtest button directly above the level canvas, drawing tools, and material previews visible before advanced controls.
- Added keyboard-accessible category tabs with live item counts for terrain, backgrounds, platforms, modules, enemies, characters, chests, objects, and decoration.
- Imported the Tilbuttskogen v2 asset pack with five 16-variant terrain autotile sets, source CHR banks, and two revised panoramic forests.
- Replaced the editor's default forest artwork with Frisk Tilbuttskog and added Syk Tilbuttskog as a selectable, previewed background.
- Added 7/8 horizontal parallax to the upper forest band and 1:1 scrolling to the lower band in the browser editor playtest.
- Updated terrain rendering to choose edge and corner metatiles from neighboring solid terrain while keeping existing 1–5 material IDs and level geometry.
- Removed the playtest HUD's dark panel and moved outlined lives text and hearts into a smaller upper-left overlay.

## 2026-12-18 · Character and hollow-tree content
- Added contextual animation catalog entries for supplied characters, bosses, and forest enemy archetypes.
- Added editor placement and state controls for all character-bank entries.
- Added a modular hollow-tree world kit and editor placement for its components.
- Added tree interior/exterior/withered background presets and enemy roster from the supplied sheet.
- Added provisional concept art for the modular hollow tree and enemy lineup.

## 2026-12-18 · Editor playtest and Pages preview preparation
- Set the first campaign proposal as the default physics test level and aligned its length with a typical SMB3 course.
- Added SMB3-inspired adjustable movement values, a stable NES-sized camera viewport, and browser Gamepad API support with visible controller detection status.
- Added a GitHub Pages workflow and a build script that publishes only the static editor runtime and referenced game assets.

## 2026-12-18 · Playtest art and world behavior
- Stabilized Oskar's walk cycle using fixed simulation ticks to avoid the earlier quick, uneven pose changes.
- Added five selectable seamless terrain materials based on the user's 16×16 terrain reference sheet.
- Added provisional art crops and functional behavior for ten illustrated forest enemies.
- Added three-heart health, three lives, damage, respawn and hidden checkpoint triggers to the browser playtest.
- Added parallax forest scenery based on the supplied hollow-tree illustration.

## 2026-12-18 · Enemy animation sprites
- Extracted three distinct key poses for each of the ten forest enemies from the supplied enemy design sheet.
- Built frame-sized strips using limited palettes and wired movement loops into the browser playtest and character preview.
- Kept the art provisional pending hand cleanup and review at native size.

## 2026-12-18 · Character sheet review
- Replaced Ingrid's blocky placeholder with a six-pose, 16×26 cycle extracted from her supplied walk strip.
- Replaced Waken's geometric placeholder with five ground poses and four separate flight poses from his supplied design sheet.
- Added state-specific frame ranges so the editor preview and playtest choose Waken's flight frames for flap and glide.
- Reviewed Oskar, Meiken, Beiken, Mjaufi, Eikor, Hubert, Rotkongen, and the forest-enemy drafts. Kept their current art and documented what still needs cleanup.
- Kept Ingrid and Waken provisional because NES palette and pixel-edge cleanup remain.
