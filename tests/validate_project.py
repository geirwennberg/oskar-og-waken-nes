import json
import struct
from pathlib import Path
root = Path(__file__).resolve().parents[1]
required = ["AGENTS.md", "README.md", "GAME_DESIGN.md", "STORY.md", "CHARACTER_DESIGN.md", "TECHNICAL_DESIGN.md", "EDITOR_SPEC.md", "AUDIO_SPEC.md", "ROADMAP.md", "PROGRESS.md", "CHANGELOG.md", "DECISIONS.md", "TEST_REPORT.md", "docs/PROJECT_SPECIFICATION.md", "docs/SMB3_MOVEMENT_REFERENCE.md"]
missing = [name for name in required if not (root / name).is_file()]
assert not missing, f"Missing project docs: {missing}"
project = json.loads((root / "game/project.json").read_text())
level = json.loads((root / "levels/forest-test.json").read_text())
assert project["levels"] == ["levels/forest-test.json"]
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
print("Project structure, JSON data, and iNES bootstrap source checks passed.")
