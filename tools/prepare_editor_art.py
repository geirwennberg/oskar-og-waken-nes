#!/usr/bin/env python3
"""Prepare small editor assets from the project's own concept sheets."""
from pathlib import Path
import struct
import zlib

ROOT = Path(__file__).resolve().parents[1]


def read_png(path):
    data = path.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"Not a PNG: {path}")
    offset, chunks, header = 8, [], None
    while offset < len(data):
        size = struct.unpack_from(">I", data, offset)[0]
        kind = data[offset + 4:offset + 8]
        payload = data[offset + 8:offset + 8 + size]
        offset += size + 12
        if kind == b"IHDR":
            header = struct.unpack(">IIBBBBB", payload)
        elif kind == b"IDAT":
            chunks.append(payload)
        elif kind == b"IEND":
            break
    width, height, depth, color_type, compression, filtering, interlace = header
    if depth != 8 or interlace or color_type not in (2, 6):
        raise ValueError(f"Unsupported PNG format in {path}: {header}")
    channels = 4 if color_type == 6 else 3
    raw = zlib.decompress(b"".join(chunks))
    stride, cursor, previous, rows = width * channels, 0, bytearray(width * channels), []
    for _ in range(height):
        method = raw[cursor]
        cursor += 1
        row = bytearray(raw[cursor:cursor + stride])
        cursor += stride
        for i in range(stride):
            left = row[i - channels] if i >= channels else 0
            up = previous[i]
            upper_left = previous[i - channels] if i >= channels else 0
            if method == 1:
                row[i] = (row[i] + left) & 255
            elif method == 2:
                row[i] = (row[i] + up) & 255
            elif method == 3:
                row[i] = (row[i] + ((left + up) // 2)) & 255
            elif method == 4:
                estimate = left + up - upper_left
                distances = (abs(estimate - left), abs(estimate - up), abs(estimate - upper_left))
                predictor = left if distances[0] <= min(distances[1:]) else up if distances[1] <= distances[2] else upper_left
                row[i] = (row[i] + predictor) & 255
            elif method != 0:
                raise ValueError(f"Unsupported PNG filter {method}")
        rows.append(row)
        previous = row
    rgba = []
    if channels == 4:
        rgba = [bytes(row) for row in rows]
    else:
        for row in rows:
            output = bytearray(width * 4)
            for x in range(width):
                output[x * 4:x * 4 + 3] = row[x * 3:x * 3 + 3]
                output[x * 4 + 3] = 255
            rgba.append(bytes(output))
    return width, height, rgba


def write_png(path, width, height, rows):
    def chunk(kind, payload):
        return struct.pack(">I", len(payload)) + kind + payload + struct.pack(">I", zlib.crc32(kind + payload) & 0xffffffff)

    raw = b"".join(b"\0" + row for row in rows)
    content = b"\x89PNG\r\n\x1a\n"
    content += chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0))
    content += chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(content)


def crop(source, box, target, key_background=False):
    x, y, width, height = box
    rows = []
    for source_y in range(y, y + height):
        row = bytearray(source[source_y][x * 4:(x + width) * 4])
        if key_background:
            for pixel in range(width):
                i = pixel * 4
                r, g, b = row[i:i + 3]
                if r < 15 and g < 42 and b < 64:
                    row[i + 3] = 0
        rows.append(bytes(row))
    write_png(target, width, height, rows)


def downsample_tile(source_rows, box, palette):
    x, y, width, height = box
    # Remove the thin presentation border from the sheet's tile samples.
    inset_x = max(1, width // 12)
    inset_y = max(1, height // 18)
    x += inset_x
    y += inset_y
    width -= inset_x * 2
    height -= inset_y * 2
    output = bytearray(16 * 16 * 4)
    for dy in range(16):
        sy = y + min(height - 1, (dy * height + height // 2) // 16)
        for dx in range(16):
            sx = x + min(width - 1, (dx * width + width // 2) // 16)
            source = source_rows[sy][sx * 4:sx * 4 + 3]
            color = min(palette, key=lambda candidate: sum((source[c] - candidate[c]) ** 2 for c in range(3)))
            i = (dy * 16 + dx) * 4
            output[i:i + 4] = bytes((*color, 255))
    return [bytes(output[y * 64:(y + 1) * 64]) for y in range(16)]


def make_tiles(source_rows):
    # These samples come directly from the terrain sheet supplied by the user.
    # The sprite sheet uses 4-color material palettes and 16×16 tiles in-game.
    palettes = [
        ([(58, 34, 24), (111, 54, 24), (65, 138, 36), (194, 223, 50)], [(58, 34, 24), (111, 54, 24), (173, 91, 29), (235, 145, 49)]),
        ([(35, 37, 54), (91, 96, 125), (151, 162, 191), (220, 226, 240)], [(35, 37, 54), (91, 96, 125), (151, 162, 191), (220, 226, 240)]),
        ([(22, 58, 32), (45, 111, 39), (95, 171, 45), (194, 226, 55)], [(22, 58, 32), (45, 111, 39), (95, 171, 45), (111, 73, 36)]),
        ([(49, 46, 25), (102, 58, 26), (159, 84, 29), (205, 125, 42)], [(49, 46, 25), (102, 58, 26), (159, 84, 29), (205, 125, 42)]),
        ([(45, 30, 22), (100, 45, 23), (166, 76, 28), (226, 135, 44)], [(45, 30, 22), (100, 45, 23), (166, 76, 28), (226, 135, 44)]),
    ]
    tile_samples = [
        ((405, 158, 102, 95), (38, 158, 102, 95)),        # grass cap / earth
        ((158, 308, 104, 98), (158, 308, 104, 98)),       # stone surface / fill
        ((36, 308, 104, 98), (36, 308, 104, 98)),         # moss block
        ((644, 154, 108, 98), (644, 154, 108, 98)),       # leafy forest floor
        ((1264, 514, 100, 92), (1264, 514, 100, 92)),     # tree-bark block
    ]
    rows = [[bytearray(80 * 4) for _ in range(32)]]
    atlas = [bytearray(80 * 4) for _ in range(32)]
    for material, (top_box, fill_box) in enumerate(tile_samples):
        top = downsample_tile(source_rows, top_box, palettes[material][0])
        fill = downsample_tile(source_rows, fill_box, palettes[material][1])
        # Bleed interior colors over each sample's presentation outline.
        def tile_seam(tile, surface):
            mutable = [bytearray(row) for row in tile]
            for row in mutable:
                row[0:4] = row[4:8]
                row[60:64] = row[0:4]
            mutable[15] = bytearray(mutable[14]) if surface else bytearray(mutable[0])
            return [bytes(row) for row in mutable]
        top = tile_seam(top, True)
        fill = tile_seam(fill, False)
        # Soil starts directly beneath the upper tile without a black seam.
        fill[0] = top[15]
        for local_y in range(16):
            atlas[local_y][material * 16 * 4:(material + 1) * 16 * 4] = top[local_y]
            atlas[local_y + 16][material * 16 * 4:(material + 1) * 16 * 4] = fill[local_y]
    write_png(ROOT / "assets/worlds/forest-terrain-tiles-16x16.png", 80, 32, [bytes(row) for row in atlas])



def make_metal_fragment():
    """Draw a compact four-color, 16x16 NES-style golden metal pickup."""
    spans = {1:(7,8), 2:(6,9), 3:(5,10), 4:(4,11), 5:(3,12), 6:(2,13),
             7:(1,14), 8:(1,14), 9:(1,14), 10:(2,13), 11:(3,12),
             12:(4,11), 13:(5,10), 14:(6,9)}
    pixels = [[0] * 16 for _ in range(16)]
    for y, (left, right) in spans.items():
        for x in range(left, right + 1):
            pixels[y][x] = 1 if x in (left, right) else 2
    for x, y in ((7, 3), (8, 3), (6, 4), (7, 4), (5, 5), (6, 5), (8, 6), (9, 7), (7, 9)):
        if pixels[y][x]: pixels[y][x] = 3
    palette = [(0, 0, 0, 0), (65, 39, 15, 255), (190, 112, 25, 255), (255, 221, 82, 255)]
    rgba = [bytes(channel for value in row for channel in palette[value]) for row in pixels]
    write_png(ROOT / "assets/objects/metal-fragment-gold-16x16.png", 16, 16, rgba)


def make_tiles_from_source_json():
    """Adapt the original 2bpp terrain schema into the editor atlas and catalog."""
    import json

    source_path = ROOT / "assets/worlds/terrain-source/source.json"
    source = json.loads(source_path.read_text(encoding="utf-8"))
    palette_by_slot = {item["slot"]: item for item in source["palette_slots"]}
    metatiles = source["metatiles"]
    by_id = {item["id"]: item for item in metatiles}
    atlas = [bytearray(80 * 4) for _ in range(32)]
    adapted = []
    for material_index, item in enumerate(metatiles):
        palette = palette_by_slot[item["palette_slot"]]
        fill_id = item["repeat"]["recommended_below"]
        fill = by_id[fill_id]
        fill_palette = palette_by_slot[fill["palette_slot"]]
        pixels = item["pixels"]
        fill_pixels = fill["pixels"]
        if len(pixels) != 16 or any(len(row) != 16 or set(row) - set("0123") for row in pixels):
            raise ValueError(f"Invalid 16x16 indexed pixels in {item['id']}")
        for y in range(16):
            for x in range(16):
                for row_offset, source_row, colors in (
                    (0, pixels, palette["preview_rgb"]),
                    (16, fill_pixels, fill_palette["preview_rgb"]),
                ):
                    rgb = bytes.fromhex(colors[int(source_row[y][x])][1:])
                    offset = (material_index * 16 + x) * 4
                    atlas[y + row_offset][offset:offset + 4] = rgb + b"\xff"
        adapted.append({
            **item,
            "material_id": material_index + 1,
            "palette": palette,
            "fill_material_id": next(index + 1 for index, value in enumerate(metatiles) if value["id"] == fill_id),
            "fill_pixels": fill_pixels,
            "fill_palette": fill_palette,
            "format": "NES 2bpp indexed pixels, 16x16",
        })
    write_png(ROOT / "assets/worlds/forest-terrain-tiles-16x16.png", 80, 32, [bytes(row) for row in atlas])
    document = {
        "schema": "oskar-og-waken-nes.editor-terrain/v1",
        "source_schema": source["schema"],
        "source_status": source["asset_status"],
        "source_file": "terrain-source/source.json",
        "tile_size_px": source["gfx"]["metatile_size_px"],
        "bits_per_pixel": source["gfx"]["bits_per_pixel"],
        "palette_slots": source["palette_slots"],
        "materials": adapted,
        "chr_tiles_hex": source["chr_tiles_hex"],
        "note": "Adapted from the archive's original pixel rows and NES palette metadata. The supplied README states this art is not yet tested in the ROM or on NES hardware.",
    }
    (ROOT / "assets/worlds/terrain-materials.json").write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n")


def main():
    make_tiles_from_source_json()
    make_metal_fragment()

    enemy_path = ROOT / "assets/characters/concepts/forest-enemy-lineup-concept.png"
    _, _, enemy_rows = read_png(enemy_path)
    enemy_dir = ROOT / "assets/characters/enemies"
    # Tight enough for useful editor scale. These remain one-pose provisional sprites.
    crops = {
        "giant-beetle": (34, 164, 334, 208),
        "larva": (381, 211, 316, 158),
        "spider": (737, 132, 322, 244),
        "wasp": (1090, 137, 316, 238),
        "enchanted-butterfly": (1445, 128, 316, 244),
        "ant": (48, 548, 306, 216),
        "grasshopper": (378, 544, 318, 224),
        "nest-fly": (735, 535, 316, 228),
        "centipede": (1059, 542, 346, 223),
        "mushroom-guardian": (1439, 538, 320, 230),
    }
    for name, box in crops.items():
        crop(enemy_rows, box, enemy_dir / f"{name}-draft.png")

    tree_path = ROOT / "assets/worlds/concepts/hollow-tree-modular-concept.png"
    _, _, tree_rows = read_png(tree_path)
    # Use the supplied tree silhouette as the visual source for distant forest layers.
    crop(tree_rows, (25, 55, 410, 520), ROOT / "assets/worlds/forest-tree-parallax-draft.png", True)


if __name__ == "__main__":
    main()
