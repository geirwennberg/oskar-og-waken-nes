#!/usr/bin/env python3
"""Prepare source character strips as frame-sized, transparent NES artwork sheets."""
import json
import math
from pathlib import Path

from build_nes_assets import ROOT, png_rgba

CATALOG = ROOT / "assets" / "animations" / "character-animation-catalog.json"
OUTPUT = ROOT / "assets" / "characters" / "nes"


def png_chunk(kind, data):
    import struct
    import zlib
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)


def write_rgba_png(path, width, height, pixels):
    import struct
    import zlib
    scanlines = bytearray()
    for y in range(height):
        scanlines.append(0)
        for red, green, blue, alpha in pixels[y * width:(y + 1) * width]:
            scanlines.extend((red, green, blue, alpha))
    data = bytearray(b"\x89PNG\r\n\x1a\n")
    data.extend(png_chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)))
    data.extend(png_chunk(b"IDAT", zlib.compress(scanlines, 9)))
    data.extend(png_chunk(b"IEND", b""))
    path.write_bytes(data)


def horizontal_frames(width, height, pixels, min_gap=12):
    occupied = [any(pixels[y * width + x][3] > 16 for y in range(height)) for x in range(width)]
    ranges = []
    start = None
    empty = 0
    for x, is_occupied in enumerate(occupied + [False]):
        if is_occupied:
            if start is None:
                start = x
            empty = 0
        elif start is not None:
            empty += 1
            if empty > min_gap:
                ranges.append((start, x - empty))
                start = None
                empty = 0
    return ranges


def fit_nearest(source, source_width, source_height, target_width, target_height, margin=1):
    left, top, right, bottom = source_width, source_height, -1, -1
    for y in range(source_height):
        for x in range(source_width):
            if source[y * source_width + x][3] > 16:
                left, top = min(left, x), min(top, y)
                right, bottom = max(right, x), max(bottom, y)
    output = [(0, 0, 0, 0)] * (target_width * target_height)
    if right < left or bottom < top:
        return output
    crop_width, crop_height = right - left + 1, bottom - top + 1
    scale = min((target_width - 2 * margin) / crop_width, (target_height - 2 * margin) / crop_height)
    draw_width = max(1, min(target_width, round(crop_width * scale)))
    draw_height = max(1, min(target_height, round(crop_height * scale)))
    offset_x, offset_y = (target_width - draw_width) // 2, (target_height - draw_height) // 2
    for y in range(draw_height):
        source_y = top + min(crop_height - 1, math.floor(y * crop_height / draw_height))
        for x in range(draw_width):
            source_x = left + min(crop_width - 1, math.floor(x * crop_width / draw_width))
            output[(offset_y + y) * target_width + offset_x + x] = source[source_y * source_width + source_x]
    return output


def prepare(character):
    config = character.get("preview")
    if not config:
        return None
    source_asset = config.get("sourceAsset") or character.get("spriteAsset")
    if not source_asset:
        return None
    frame_width, frame_height = character["frame"]
    source_width, source_height, source_pixels = png_rgba(ROOT / source_asset)
    trim_source = config.get("sourceTrimTransparent", config.get("trimTransparent", False))
    if trim_source:
        ranges = horizontal_frames(source_width, source_height, source_pixels)
    else:
        frame_count = max(1, int(config.get("frameCount", 1)))
        cell_width = source_width // frame_count
        if cell_width * frame_count != source_width:
            raise ValueError(f"{character['id']} strip width is not divisible by {frame_count}")
        ranges = [(index * cell_width, (index + 1) * cell_width - 1) for index in range(frame_count)]
    frame_count = len(ranges)
    frames = []
    for x0, x1 in ranges:
        cell_width = x1 - x0 + 1
        source_frame = [source_pixels[y * source_width + x] for y in range(source_height) for x in range(x0, x1 + 1)]
        if trim_source:
            frames.append(fit_nearest(source_frame, cell_width, source_height, frame_width, frame_height))
        elif cell_width == frame_width and source_height == frame_height:
            frames.append(source_frame)
        else:
            frames.append(fit_nearest(source_frame, cell_width, source_height, frame_width, frame_height, margin=0))
    sheet = [frames[frame][y * frame_width + x]
             for y in range(frame_height)
             for frame in range(frame_count)
             for x in range(frame_width)]
    output_path = OUTPUT / f"{character['id']}_{frame_width}x{frame_height}.png"
    write_rgba_png(output_path, frame_width * frame_count, frame_height, sheet)
    metadata = {
        "id": character["id"],
        "status": "provisional-source-frames",
        "sourceAsset": source_asset,
        "sourceFrameCount": frame_count,
        "frameSize": [frame_width, frame_height],
        "sheetSize": [frame_width * frame_count, frame_height],
        "animations": config.get("animatedStates", []),
        "frameDuration": 6,
        "colorLimit": "RGBA source retained; NES palette conversion is a separate build step",
    }
    (OUTPUT / f"{character['id']}_{frame_width}x{frame_height}.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n")
    character["preview"]["sourceAsset"] = source_asset
    character["preview"]["sourceTrimTransparent"] = trim_source
    character["preview"]["frameCount"] = frame_count
    character["spriteAsset"] = str(output_path.relative_to(ROOT))
    character["preview"]["trimTransparent"] = False
    return output_path


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    catalog = json.loads(CATALOG.read_text())
    prepared = [path for character in catalog["characters"] if (path := prepare(character))]
    CATALOG.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n")
    for path in prepared:
        print(f"Prepared {path.relative_to(ROOT)}")
    print(f"Prepared {len(prepared)} character sprite sheets")


if __name__ == "__main__":
    main()
