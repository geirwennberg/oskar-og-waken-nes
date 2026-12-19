#!/usr/bin/env python3
"""Assemble the small, static subset needed by the public editor preview."""
from __future__ import annotations

import json
import hashlib
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "dist" / "site"


def copy_tree(source: str, target: str) -> None:
    shutil.copytree(ROOT / source, SITE / target, dirs_exist_ok=True)


def versioned_url(path: str) -> str:
    digest = hashlib.sha256((ROOT / path).read_bytes()).hexdigest()[:12]
    source = Path(path)
    return f"{source.stem}.{digest}{source.suffix}"


def versioned_content_url(name: str, content: str) -> str:
    digest = hashlib.sha256(content.encode("utf-8")).hexdigest()[:12]
    return f"{name}.{digest}.js"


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
    editor_html = SITE / "editor" / "index.html"
    html = editor_html.read_text(encoding="utf-8")
    playtest_url = versioned_url("editor/playtest.js")
    binary_url = versioned_url("tools/level-binary.js")

    campaign_flow_path = SITE / "editor" / "campaign-flow.js"
    campaign_flow = campaign_flow_path.read_text(encoding="utf-8")
    campaign_flow_url = versioned_content_url("campaign-flow", campaign_flow)
    (SITE / "editor" / campaign_flow_url).write_text(campaign_flow, encoding="utf-8")
    campaign_flow_path.unlink()

    campaign_editor_path = SITE / "editor" / "campaign-editor.js"
    campaign_editor = campaign_editor_path.read_text(encoding="utf-8")
    campaign_editor = campaign_editor.replace("from './campaign-flow.js'", f"from './{campaign_flow_url}'")
    campaign_editor_url = versioned_content_url("campaign-editor", campaign_editor)
    (SITE / "editor" / campaign_editor_url).write_text(campaign_editor, encoding="utf-8")
    campaign_editor_path.unlink()

    random_content_path = SITE / "editor" / "random-content.js"
    random_content = random_content_path.read_text(encoding="utf-8")
    random_content_url = versioned_content_url("random-content", random_content)
    (SITE / "editor" / random_content_url).write_text(random_content, encoding="utf-8")
    random_content_path.unlink()

    renderer_path = SITE / "editor" / "renderer.js"
    renderer = renderer_path.read_text(encoding="utf-8")
    renderer = renderer.replace("from './playtest.js'", f"from './{playtest_url}'")
    renderer_url = versioned_content_url("renderer", renderer)
    (SITE / "editor" / renderer_url).write_text(renderer, encoding="utf-8")
    renderer_path.unlink()

    element_library_path = SITE / "editor" / "element-library.js"
    element_library = element_library_path.read_text(encoding="utf-8")
    element_library = element_library.replace("from './renderer.js'", f"from './{renderer_url}'")
    element_library_url = versioned_content_url("element-library", element_library)
    (SITE / "editor" / element_library_url).write_text(element_library, encoding="utf-8")
    element_library_path.unlink()

    app_path = SITE / "editor" / "app.js"
    app = app_path.read_text(encoding="utf-8")
    app = app.replace("from './playtest.js'", f"from './{playtest_url}'")
    app = app.replace("from './renderer.js'", f"from './{renderer_url}'")
    app = app.replace("from './element-library.js'", f"from './{element_library_url}'")
    app = app.replace("from './campaign-editor.js'", f"from './{campaign_editor_url}'")
    app = app.replace("from './random-content.js'", f"from './{random_content_url}'")
    app = app.replace("from '../tools/level-binary.js'", f"from '../tools/{binary_url}'")
    catalog_bytes = (ROOT / "assets" / "animations" / "character-animation-catalog.json").read_bytes()
    catalog_version = hashlib.sha256(catalog_bytes).hexdigest()[:12]
    app = app.replace("__CHARACTER_CATALOG_VERSION__", catalog_version)
    elements_bytes = (ROOT / "assets" / "worlds" / "editor-elements.json").read_bytes()
    elements_version = hashlib.sha256(elements_bytes).hexdigest()[:12]
    app = app.replace("__ELEMENTS_VERSION__", elements_version)
    app_url = versioned_content_url("app", app)
    html = html.replace('src="app.js"', f'src="{app_url}"')
    editor_html.write_text(html, encoding="utf-8")
    (SITE / "editor" / app_url).write_text(app, encoding="utf-8")
    (SITE / "editor" / "playtest.js").rename(SITE / "editor" / playtest_url)
    (SITE / "tools" / "level-binary.js").rename(SITE / "tools" / binary_url)
    app_path.unlink()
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
