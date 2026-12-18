#!/usr/bin/env python3
"""Build a provisional NROM CHR bank and per-tile sprite palettes from Oskar's PNG."""
from pathlib import Path
import struct
import zlib

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "build" / "nes_chr.bin"
ASM_OUT = ROOT / "build" / "nes_assets.inc"
OSKAR_PNG = ROOT / "assets" / "characters" / "oskar_provisional_walk_16x32.png"

# Three visible NES colors plus transparent, tuned to the actual provisional PNG.
# Each 8x8 sprite tile selects the palette that best preserves its source colors.
SOURCE_COLORS = {
    (36, 39, 42): 0,       # outline
    (38, 100, 207): 1,     # shirt
    (146, 151, 158): 2,    # trousers
    (201, 124, 42): 3,     # hair
    (247, 205, 160): 4,    # skin
    (239, 242, 234): 5,    # shoes
}
PALETTE_COLORS = [
    (0, 3, 4),  # dark outline, hair, skin
    (0, 1, 2),  # outline, shirt, trousers
    (0, 2, 5),  # outline, trousers, shoes
    (0, 3, 1),  # outline, hair, shirt
]
# NES palette indexes matching the groups above.
SPRITE_PALETTES = [
    (0x0F, 0x0D, 0x17, 0x37),
    (0x0F, 0x0D, 0x1C, 0x2D),
    (0x0F, 0x0D, 0x2D, 0x20),
    (0x0F, 0x0D, 0x17, 0x1C),
]


def png_rgba(path):
    data = path.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"Not a PNG file: {path}")
    offset, image_data = 8, bytearray()
    width = height = color_type = bit_depth = interlace = None
    while offset < len(data):
        size = struct.unpack(">I", data[offset:offset + 4])[0]
        kind = data[offset + 4:offset + 8]
        chunk = data[offset + 8:offset + 8 + size]
        offset += size + 12
        if kind == b"IHDR":
            width, height, bit_depth, color_type, compression, filtering, interlace = struct.unpack(">IIBBBBB", chunk)
            if bit_depth != 8 or color_type != 6 or interlace != 0:
                raise ValueError("Sprite PNG must be non-interlaced 8-bit RGBA")
        elif kind == b"IDAT":
            image_data.extend(chunk)
        elif kind == b"IEND":
            break
    if width is None:
        raise ValueError("PNG is missing IHDR")
    bpp, stride = 4, width * 4
    raw = zlib.decompress(image_data)
    previous = bytearray(stride)
    pixels = []
    position = 0
    for _ in range(height):
        filter_type = raw[position]
        position += 1
        scan = bytearray(raw[position:position + stride])
        position += stride
        for index in range(stride):
            left = scan[index - bpp] if index >= bpp else 0
            above = previous[index]
            upper_left = previous[index - bpp] if index >= bpp else 0
            if filter_type == 1:
                scan[index] = (scan[index] + left) & 0xFF
            elif filter_type == 2:
                scan[index] = (scan[index] + above) & 0xFF
            elif filter_type == 3:
                scan[index] = (scan[index] + (left + above) // 2) & 0xFF
            elif filter_type == 4:
                estimate = left + above - upper_left
                distances = (abs(estimate - left), abs(estimate - above), abs(estimate - upper_left))
                predictor = left if distances[0] <= distances[1] and distances[0] <= distances[2] else above if distances[1] <= distances[2] else upper_left
                scan[index] = (scan[index] + predictor) & 0xFF
            elif filter_type != 0:
                raise ValueError(f"Unsupported PNG filter {filter_type}")
        pixels.extend(tuple(scan[i:i + 4]) for i in range(0, stride, 4))
        previous = scan
    return width, height, pixels


def pack_tile(rows):
    low, high = [], []
    for row in rows:
        lo = hi = 0
        for x, color in enumerate(row):
            lo |= (color & 1) << (7 - x)
            hi |= ((color >> 1) & 1) << (7 - x)
        low.append(lo)
        high.append(hi)
    return bytes(low + high)


def select_palette(tile_pixels):
    best = None
    for palette_id, color_ids in enumerate(PALETTE_COLORS):
        colors = [SOURCE_COLORS_BY_ID[index] for index in color_ids]
        mapped, error = [], 0
        for color in tile_pixels:
            if color[3] == 0:
                mapped.append(0)
                continue
            source_id = SOURCE_COLORS.get(color[:3])
            if source_id is None:
                raise ValueError(f"Unexpected opaque color {color[:3]} in Oskar sprite")
            target_index = min(range(3), key=lambda index: sum((SOURCE_COLORS_BY_ID[source_id][c] - colors[index][c]) ** 2 for c in range(3)))
            target = colors[target_index]
            error += sum((color[c] - target[c]) ** 2 for c in range(3))
            mapped.append(target_index + 1)
        candidate = (error, palette_id, mapped)
        if best is None or candidate[:2] < best[:2]:
            best = candidate
    return best[1], best[2]


SOURCE_COLORS_BY_ID = {value: color for color, value in SOURCE_COLORS.items()}


def encode_oskar_tiles():
    width, height, image = png_rgba(OSKAR_PNG)
    if width < 16 or height < 32:
        raise ValueError("Oskar sprite sheet must contain a 16x32 first frame")
    tiles, attributes = [], []
    for tile_y in range(0, 32, 8):
        for tile_x in range(0, 16, 8):
            pixels = [image[y * width + x] for y in range(tile_y, tile_y + 8) for x in range(tile_x, tile_x + 8)]
            palette_id, mapped = select_palette(pixels)
            rows = [mapped[row * 8:(row + 1) * 8] for row in range(8)]
            tiles.append(pack_tile(rows))
            attributes.append(palette_id)
    return b"".join(tiles), attributes


def build_chr():
    ASM_OUT.parent.mkdir(parents=True, exist_ok=True)
    transparent = pack_tile([[0] * 8 for _ in range(8)])
    ground = pack_tile([[1] * 8 for _ in range(2)] + [[2] * 8 for _ in range(6)])
    oskar, attributes = encode_oskar_tiles()
    bank = transparent + ground + oskar
    bank += bytes(0x2000 - len(bank))
    if len(bank) != 0x2000:
        raise ValueError("CHR bank must be exactly 8 KiB")
    palette_bytes = [value for palette in SPRITE_PALETTES for value in palette]
    ASM_OUT.write_text("; Generated from provisional Oskar PNG. Do not edit.\n"
                       "oskar_sprite_palette_data:\n .byte " + ",".join(f"${value:02X}" for value in palette_bytes) + "\n"
                       "oskar_palette_attrs:\n .byte " + ",".join(f"${value:02X}" for value in attributes) + "\n")
    return bank


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    bank = build_chr()
    OUT.write_bytes(bank)
    print(f"Wrote {OUT.relative_to(ROOT)} ({len(bank)} bytes) and Oskar tile palettes")


if __name__ == "__main__":
    main()
