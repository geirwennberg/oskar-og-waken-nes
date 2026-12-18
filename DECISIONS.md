# Decisions

- 2026-12-18: Begin with an NROM-128 bootstrap to keep the first ROM target simple. This is provisional and may move to MMC3 before scrolling/content scale is implemented.
- 2026-12-18: Use cc65 ca65/ld65 for the initial assembly build because it is a documented cross-platform NES toolchain. The toolchain is currently absent.
- 2026-12-18: Store project source locally in this workspace until GitHub authentication is available. No project content was published.
- 2026-12-18: Temporary art is not used as a final character design because reference illustrations were not present.
- 2026-12-18: Use the first campaign proposal as the playable physics test area rather than maintaining a separate randomly assembled test map. Set its length to 176 16-pixel tiles, close to the average of the six numbered World 1 courses in SMB3 map data.
- 2026-12-18: Keep the editor preview at a 256×240 NES viewport scaled to 2×, with a single horizontal player anchor and camera clamping at the level end.
- 2026-12-18: Map browser Gamepad API standard controls to D-pad/stick movement, A jump, B run and X Waken. Physical 8BitDo behavior remains unverified until tested with the user's controller.
- 2026-12-18: User selected public visibility for the main GitHub repository so Pages can be enabled on the current plan. GitHub's final confirmation remains pending. A Pages workflow publishes only the editor runtime bundle.


## Tilbuttskogen v2 art integration

- Keep existing campaign level dimensions, tile maps, and terrain IDs. Resolve each tile's metatile variant at render time from north/east/south/west exposure so the imported graphics do not rewrite user-authored level geometry.
- Use Frisk Tilbuttskog as the art for the existing `forest` preset. Keep Syk Tilbuttskog as a separate `sick-forest` editor choice.
- The browser playtest previews the source pack's two-band parallax using 7/8 horizontal movement above scanline 176 and full camera movement below. This does not claim NES hardware support. The provided documentation requires mapper IRQ/raster-split and band nametable streaming, which remain unimplemented in the ROM.
- Retain the original JSON, CHR, PNG, GIF, and preview files under `assets/worlds/tilbuttskogen-v2/source/` and use the supplied atlas and panorama assets in the editor.
