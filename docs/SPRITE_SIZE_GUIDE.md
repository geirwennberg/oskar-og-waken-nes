# NES character sprite sizing

## There is no single standard character size

The NES PPU's individual hardware sprites are either 8×8 or 8×16 pixels. The size mode is selected globally. A whole character is usually a metasprite made from multiple hardware sprites, so the character's visible dimensions can be larger than one hardware sprite. [NESdev sprite-size reference](https://www.nesdev.org/wiki/Sprite_size), [NES programming example](https://nesdoug.com/2020/05/24/sprites/)

For 8×16 mode, an Oskar metasprite drawn at 16×32 uses four hardware sprites. A 16×16 figure uses two. A Waken metasprite occupying 32×32 can use eight 8×16 sprites. The character uses only part of the NES's 64-sprite total, while the separate limit of eight sprites on any scanline still constrains overlap with enemies and effects.

## Project targets

The supplied character sheets and user sizing decisions take precedence over a generic average.

| Figure | Artwork frame | Visible target | Hardware estimate in 8×16 mode | Reason |
|---|---:|---:|---:|---|
| Oskar | 16×32 | 16×32 | 4 sprites | Tall child silhouette from the provided sheet |
| Ingrid | 16×26 | about 13×26 | 4 allocated positions, some transparent | User requested roughly 20% shorter and visibly narrower than Oskar |
| Waken | 32×32 | about 32×32 | up to 8 sprites | Larger flying support character with wings, as indicated by his supplied sheet |

These are artwork and collision-box targets for prototypes. Final sprite packing must be checked per scanline and may use fewer sprites through tighter framing, animation-specific metasprites, or background tiles for large static components.

## SMB3 comparison

Frame Advance records frame-measured SMB3 movement, including speed, acceleration, jump, and gravity behavior. It does not establish one universal character-size standard. Character proportions should therefore be compared by screen occupancy and gameplay readability in the chosen stage view, then tuned with the actual metasprites in an emulator. [Frame Advance, SMB3](https://frameadvance.net/games/super-mario-bros-3/)
