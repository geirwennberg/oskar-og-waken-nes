import json
import struct
from pathlib import Path
root = Path(__file__).resolve().parents[1]
required = ["AGENTS.md", "README.md", "GAME_DESIGN.md", "STORY.md", "CHARACTER_DESIGN.md", "TECHNICAL_DESIGN.md", "EDITOR_SPEC.md", "AUDIO_SPEC.md", "ROADMAP.md", "PROGRESS.md", "CHANGELOG.md", "DECISIONS.md", "TEST_REPORT.md", "docs/PROJECT_SPECIFICATION.md", "docs/SMB3_MOVEMENT_REFERENCE.md", "docs/SPRITE_SIZE_GUIDE.md"]
missing = [name for name in required if not (root / name).is_file()]
assert not missing, f"Missing project docs: {missing}"
project = json.loads((root / "game/project.json").read_text())
level = json.loads((root / "levels/forest-test.json").read_text())
assert project["levelIndex"] == "levels/index.json"
assert level["width"] > 0 and level["height"] > 0
assert level["provisional"] is True
source = (root / "engine/src/main.s").read_text()
assert ".segment \"HEADER\"" in source and ".segment \"VECTORS\"" in source
assert "$4E,$45,$53,$1A" in source
sprite_map = json.loads((root / "assets/characters/placeholder_characters.json").read_text())
sprite_png = (root / "assets/characters/placeholder_characters.png").read_bytes()
assert sprite_png[:8] == b"\x89PNG\r\n\x1a\n"
assert struct.unpack(">II", sprite_png[16:24]) == tuple(sprite_map["sheetSize"])
assert len(sprite_map["characters"]) == 8
for path, size in [("oskar_provisional_walk_16x32.png", (96, 32)), ("ingrid_provisional_walk_16x26.png", (96, 26)), ("waken_provisional_walk_32x32.png", (288, 32))]:
    image = (root / "assets/characters" / path).read_bytes()
    assert image[:8] == b"\x89PNG\r\n\x1a\n"
    assert struct.unpack(">II", image[16:24]) == size, path
level_index = json.loads((root / "levels/index.json").read_text())
assert len(level_index["levels"]) == 10
for entry in level_index["levels"][:9]:
    proposal = json.loads((root / "levels" / entry["file"]).read_text())
    metals = [o for o in proposal["objects"] if o["type"] == "metal"]
    assert len(metals) == 40, f"{entry['id']} must contain 40 metal pieces"
    assert sum(o.get("route") == "main" for o in metals) == 30
    assert sum(o.get("route") == "optional" for o in metals) == 10
    assert any(o["type"] == "checkpoint" for o in proposal["objects"])
    assert any(o["type"] == "exit" for o in proposal["objects"])
final = json.loads((root / "levels" / level_index["levels"][-1]["file"]).read_text())
assert final["diamondFragment"] == 7 and final["keysRequired"] == 3
assert len(next(o for o in final["objects"] if o["type"] == "prison")["cells"]) == 3
print("Project structure, JSON data, and iNES bootstrap source checks passed.")
