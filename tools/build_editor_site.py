#!/usr/bin/env python3
"""Assemble the small, static subset needed by the public editor preview."""
from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "dist" / "site"


def copy_tree(source: str, target: str) -> None:
    shutil.copytree(ROOT / source, SITE / target, dirs_exist_ok=True)


def main() -> None:
    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir(parents=True)

    # The app uses stable sibling paths, so publish only these runtime folders.
    copy_tree("editor", "editor")
    copy_tree("assets", "assets")
    copy_tree("levels", "levels")
    (SITE / "tools").mkdir()
    shutil.copy2(ROOT / "tools" / "level-binary.js", SITE / "tools" / "level-binary.js")
    (SITE / ".nojekyll").write_text("", encoding="utf-8")
    (SITE / "index.html").write_text(
        '<!doctype html><html lang="nb"><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<meta http-equiv="refresh" content="0; url=./editor/">'
        '<title>Oskar og Waken NES · Editor</title>'
        '<p><a href="./editor/">Åpne baneeditoren</a></p></html>\n',
        encoding="utf-8",
    )

    catalog = json.loads((SITE / "assets/animations/character-animation-catalog.json").read_text())
    missing = []
    for character in catalog.get("characters", []):
        for key in ("spriteAsset",):
            path = character.get(key)
            if path and not (SITE / path).is_file():
                missing.append(path)
    if missing:
        raise SystemExit("Missing character assets in Pages bundle: " + ", ".join(sorted(set(missing))))
    levels = json.loads((SITE / "levels/index.json").read_text())["levels"]
    absent_levels = [level["file"] for level in levels if not (SITE / "levels" / level["file"]).is_file()]
    if absent_levels:
        raise SystemExit("Missing campaign level files: " + ", ".join(absent_levels))
    print(f"Built public editor preview at {SITE} ({len(levels)} campaign levels)")


if __name__ == "__main__":
    main()
