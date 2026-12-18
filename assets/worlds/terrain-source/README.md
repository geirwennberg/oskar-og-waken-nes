# Oskar og Waken NES — terrain assets 02 / 04 / 07 / 12 / 09
JSON is self-contained: original native-size pixel indices, NES palette indices, per-metatile solid collision, and CHR tiles in hex.
- tileset.png: native 80 × 16 RGB preview strip (order 02, 04, 07, 12, 09).
- tileset.chr: padded 1 KiB NES 2bpp CHR payload; only the first 20 tiles are used. CHR indices are relative to this payload, not the ROM's global bank.
- Each 16×16 metatile uses one attribute palette. Shared background $0F; reserve palette slot 3; sky may use its nonzero colors. Remap palettes/CHR indices as required by the engine.
- Metadata is a proposed exchange schema, not a claim about the current Codex editor's import format. Write an adapter if necessary. Do not hardcode level positions.
- Collision is a solid 16×16 tile; y=0 is the top. Grass/moss are surface caps, not repeatable vertically; put soil below. Dirt, roots, and stone repeat in both axes. Mixed-material side corners and slope variations are not included.
- CHR byte roundtrip and exact PNG correspondence were checked. Not yet tested inside the actual game ROM or on physical NES hardware. RGB is preview-only.
