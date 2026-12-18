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


def make_enemy_animation_strips():
    """Turn the three small enemy key poses from the supplied sheet into game-size loops."""
    import json
    source = ROOT / "assets/characters/source/forest-enemy-reference-panels.png"
    _, _, rows = read_png(source)
    # Coordinates are relative to the cropped source sheet. They select only the
    # three small gameplay poses, rather than the large character callout or text.
    frames = {
        "giant-beetle": ((174, 71, 43, 40), (227, 72, 40, 39), (276, 72, 41, 39)),
        "larva": ((459, 78, 43, 32), (511, 78, 40, 32), (562, 78, 41, 32)),
        "spider": ((768, 64, 45, 48), (817, 78, 43, 40), (866, 78, 44, 40)),
        "wasp": ((1072, 71, 46, 42), (1131, 71, 46, 42), (1191, 72, 37, 40)),
        "enchanted-butterfly": ((1365, 59, 45, 50), (1414, 65, 46, 49), (1461, 66, 46, 49)),
        "ant": ((138, 192, 48, 44), (192, 187, 48, 45), (245, 187, 48, 45)),
        "grasshopper": ((446, 191, 46, 43), (501, 190, 46, 44), (555, 190, 46, 44)),
        "nest-fly": ((748, 197, 50, 45), (806, 195, 50, 45), (863, 193, 50, 45)),
        "centipede": ((1065, 201, 50, 40), (1116, 197, 50, 40), (1171, 197, 50, 40)),
        "mushroom-guardian": ((1358, 198, 50, 52), (1411, 196, 50, 52), (1463, 196, 50, 52)),
    }
    palettes = {
        "giant-beetle": [(22, 17, 42), (88, 52, 169), (156, 116, 231), (245, 210, 60)],
        "larva": [(20, 34, 22), (68, 125, 33), (160, 220, 53), (245, 232, 191)],
        "spider": [(31, 20, 36), (116, 53, 126), (220, 83, 207), (255, 198, 63)],
        "wasp": [(27, 28, 26), (171, 111, 19), (255, 204, 42), (235, 239, 238)],
        "enchanted-butterfly": [(34, 20, 50), (133, 53, 160), (229, 102, 211), (81, 189, 236)],
        "ant": [(39, 25, 21), (149, 52, 24), (237, 93, 40), (242, 186, 89)],
        "grasshopper": [(30, 41, 22), (81, 128, 28), (172, 224, 39), (244, 202, 47)],
        "nest-fly": [(29, 24, 45), (81, 63, 120), (169, 150, 211), (239, 234, 248)],
        "centipede": [(43, 29, 18), (167, 91, 19), (241, 161, 35), (250, 215, 78)],
        "mushroom-guardian": [(43, 23, 22), (157, 48, 42), (240, 221, 153), (250, 246, 225)],
    }
    catalog_path = ROOT / "assets/animations/character-animation-catalog.json"
    catalog = json.loads(catalog_path.read_text())
    by_id = {item["id"]: item for item in catalog["characters"]}
    for enemy_id, boxes in frames.items():
        character = by_id[enemy_id]
        frame_w, frame_h = character["frame"]
        palette = palettes[enemy_id]
        output = [bytearray(frame_w * 3 * 4) for _ in range(frame_h)]
        for frame_index, (x, y, width, height) in enumerate(boxes):
            crop_rows = [rows[sy][x * 4:(x + width) * 4] for sy in range(y, y + height)]
            pixels = []
            for row in crop_rows:
                pixels.append([tuple(row[i:i + 4]) for i in range(0, len(row), 4)])
            # Flood-fill only the navy panel background from the crop boundary.
            # Near-black sprite outlines remain opaque.
            transparent = set()
            stack = [(cx, cy) for cx in range(width) for cy in (0, height - 1)]
            stack += [(cx, cy) for cy in range(height) for cx in (0, width - 1)]
            while stack:
                px, py = stack.pop()
                if (px, py) in transparent:
                    continue
                red, green, blue, _ = pixels[py][px]
                if not (red < 24 and green < 72 and 18 < blue < 115):
                    continue
                transparent.add((px, py))
                if px: stack.append((px - 1, py))
                if px + 1 < width: stack.append((px + 1, py))
                if py: stack.append((px, py - 1))
                if py + 1 < height: stack.append((px, py + 1))
            scale = min((frame_w - 2) / width, (frame_h - 2) / height)
            scaled_w = max(1, round(width * scale))
            scaled_h = max(1, round(height * scale))
            offset_x = frame_index * frame_w + (frame_w - scaled_w) // 2
            offset_y = (frame_h - scaled_h) // 2
            for dy in range(scaled_h):
                sy = min(height - 1, int(dy / scale))
                for dx in range(scaled_w):
                    sx = min(width - 1, int(dx / scale))
                    if (sx, sy) in transparent:
                        continue
                    red, green, blue, alpha = pixels[sy][sx]
                    color = min(palette, key=lambda item: sum((item[i] - (red, green, blue)[i]) ** 2 for i in range(3)))
                    i = (offset_x + dx) * 4
                    output[offset_y + dy][i:i + 4] = bytes((*color, alpha))
        asset = f"assets/characters/enemies/{enemy_id}-draft.png"
        write_png(ROOT / asset, frame_w * 3, frame_h, [bytes(row) for row in output])
        character["preview"].update({
            "frameCount": 3,
            "animatedStates": ["move", "patrol", "attack", "drop", "hang", "charge", "jump"],
            "trimTransparent": False,
            "status": "three NES-sized key poses cropped from the supplied enemy design sheet; provisional sprite loop",
            "sourceAsset": "assets/characters/source/forest-enemy-reference-panels.png",
        })
        character["spriteAsset"] = asset
        character["status"] = "reference-provided; provisional three-pose NES-size game sprite"
    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n")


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
    make_enemy_animation_strips()

    tree_path = ROOT / "assets/worlds/concepts/hollow-tree-modular-concept.png"
    _, _, tree_rows = read_png(tree_path)
    # Use the supplied tree silhouette as the visual source for distant forest layers.
    crop(tree_rows, (25, 55, 410, 520), ROOT / "assets/worlds/forest-tree-parallax-draft.png", True)


if __name__ == "__main__":
    main()
