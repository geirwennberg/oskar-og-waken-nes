#!/usr/bin/env python3
"""Extract tiny character loops from the supplied design-sheet sprite strips."""
import json
import math
import struct
import zlib
from pathlib import Path

from build_nes_assets import ROOT
from prepare_character_sheets import write_rgba_png

SOURCE = ROOT / "assets" / "characters" / "source"
CHARACTERS = [
    {
        "id": "ingrid",
        "frame": (16, 26),
        "groups": [
            {"source": "ingrid-walk-reference.png", "count": 6, "cell": 84,
             "crop": (9, 12, 81, 142), "states": ["walk", "run"]},
        ],
    },
    {
        "id": "waken",
        "frame": (32, 32),
        "groups": [
            {"source": "waken-walk-reference.png", "count": 5, "cell": 95,
             "crop": (0, 0, 95, 137), "states": ["ground-walk", "ground-run"]},
            {"source": "waken-flight-reference.png", "count": 4, "cell": 106,
             "crop": (1, 0, 103, 72), "states": ["flap", "glide"]},
        ],
    },
]


def decode_rgb_or_rgba(path):
    data = path.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"Not a PNG file: {path}")
    offset, image_data = 8, bytearray()
    width = height = color_type = bit_depth = None
    while offset < len(data):
        size = struct.unpack(">I", data[offset:offset + 4])[0]
        kind = data[offset + 4:offset + 8]
        chunk = data[offset + 8:offset + 8 + size]
        offset += size + 12
        if kind == b"IHDR":
            width, height, bit_depth, color_type, compression, filtering, interlace = struct.unpack(">IIBBBBB", chunk)
            if bit_depth != 8 or color_type not in (2, 6) or interlace != 0:
                raise ValueError(f"Unsupported source PNG format in {path}")
        elif kind == b"IDAT":
            image_data.extend(chunk)
        elif kind == b"IEND":
            break
    channels = 3 if color_type == 2 else 4
    stride, bpp = width * channels, channels
    raw, previous, pixels, position = zlib.decompress(image_data), bytearray(width * channels), [], 0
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
                scan[index] = (scan[index] + left) & 255
            elif filter_type == 2:
                scan[index] = (scan[index] + above) & 255
            elif filter_type == 3:
                scan[index] = (scan[index] + (left + above) // 2) & 255
            elif filter_type == 4:
                estimate = left + above - upper_left
                distances = (abs(estimate - left), abs(estimate - above), abs(estimate - upper_left))
                predictor = left if distances[0] <= distances[1] and distances[0] <= distances[2] else above if distances[1] <= distances[2] else upper_left
                scan[index] = (scan[index] + predictor) & 255
            elif filter_type != 0:
                raise ValueError(f"Unsupported PNG filter {filter_type} in {path}")
        for index in range(0, stride, channels):
            color = tuple(scan[index:index + channels])
            pixels.append(color if channels == 4 else color + (255,))
        previous = scan
    return width, height, pixels


def source_crop(character, group):
    frame_width, frame_height = character["frame"]
    source = SOURCE / group["source"]
    source_width, source_height, pixels = decode_rgb_or_rgba(source)
    left, top, right, bottom = group["crop"]
    crop_width, crop_height = right - left, bottom - top
    source_cells = []
    for frame_index in range(group["count"]):
        cell_left = frame_index * group["cell"]
        cell = [pixels[y * source_width + x]
                for y in range(top, bottom)
                for x in range(cell_left + left, min(cell_left + right, source_width))]
        cell_width = min(right - left, source_width - cell_left)
        alpha_pixels = []
        for red, green, blue, alpha in cell:
            brightness = (red + green + blue) // 3
            saturation = max(red, green, blue) - min(red, green, blue)
            # The supplied strips sit on a gray checkerboard. Keep colored art,
            # black outlines, and the brightest white highlights.
            neutral_checker = saturation < 42 and 34 <= brightness <= 205
            dark_blue_panel = character["id"] == "waken" and brightness < 48 and blue > red + 7
            if neutral_checker or dark_blue_panel:
                alpha = 0
            alpha_pixels.append((red, green, blue, alpha))
        bounds = [(x, y) for y in range(crop_height) for x in range(cell_width)
                  if alpha_pixels[y * cell_width + x][3] > 16]
        if not bounds:
            raise ValueError(f"No sprite pixels found for {character['id']} frame {frame_index}")
        min_x = min(x for x, _ in bounds)
        max_x = max(x for x, _ in bounds)
        min_y = min(y for _, y in bounds)
        max_y = max(y for _, y in bounds)
        content_width, content_height = max_x - min_x + 1, max_y - min_y + 1
        scale = min((frame_width - 2) / content_width, (frame_height - 2) / content_height)
        draw_width = max(1, round(content_width * scale))
        draw_height = max(1, round(content_height * scale))
        offset_x, offset_y = (frame_width - draw_width) // 2, frame_height - draw_height
        frame = [(0, 0, 0, 0)] * (frame_width * frame_height)
        for y in range(draw_height):
            sy = min_y + min(content_height - 1, math.floor(y * content_height / draw_height))
            for x in range(draw_width):
                sx = min_x + min(content_width - 1, math.floor(x * content_width / draw_width))
                frame[(offset_y + y) * frame_width + offset_x + x] = alpha_pixels[sy * cell_width + sx]
        source_cells.append(frame)
    sheet = [source_cells[frame][y * frame_width + x]
             for y in range(frame_height)
             for frame in range(group["count"])
             for x in range(frame_width)]
    return frame_width, frame_height, sheet, source_cells


def main():
    for character in CHARACTERS:
        frame_width, frame_height = character["frame"]
        all_frames, frame_ranges = [], {}
        for group in character["groups"]:
            _, _, _, frames = source_crop(character, group)
            start = len(all_frames)
            all_frames.extend(frames)
            for state in group["states"]:
                frame_ranges[state] = {"start": start, "count": len(frames)}
        count = len(all_frames)
        sheet = [all_frames[frame][y * frame_width + x]
                 for y in range(frame_height)
                 for frame in range(count)
                 for x in range(frame_width)]
        output = ROOT / "assets" / "characters" / f"{character['id']}_provisional_walk_{frame_width}x{frame_height}.png"
        write_rgba_png(output, frame_width * count, frame_height, sheet)
        metadata = {
            "status": "provisional-reference-extraction",
            "sourceAssets": [str((SOURCE / group["source"]).relative_to(ROOT)) for group in character["groups"]],
            "frameSize": [frame_width, frame_height],
            "sheetSize": [frame_width * count, frame_height],
            "sourceFrameCount": count,
            "frames": [{"index": index, "x": index * frame_width, "y": 0,
                        "width": frame_width, "height": frame_height, "durationFrames": 6}
                       for index in range(count)],
            "stateFrameRanges": frame_ranges,
            "designBasis": "Sprites extracted from the user-provided character design sheet. NES-size reduction and palette cleanup remain provisional.",
        }
        output.with_suffix(".json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n")
        print(f"Extracted {character['id']} {count} frames to {output.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
