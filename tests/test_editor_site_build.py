import json
import re
import sys
import unittest

ROOT = __import__("pathlib").Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import build_editor_site
import prepare_editor_art


class EditorSiteBuildTests(unittest.TestCase):
    def test_versioned_modules_keep_their_imports_and_dependency_hashes(self):
        build_editor_site.main()
        site = build_editor_site.SITE
        html = (site / "editor" / "index.html").read_text()
        app_name = re.search(r'src="(app\.[a-f0-9]+\.js)"', html).group(1)
        app = (site / "editor" / app_name).read_text()
        renderer_name = re.search(r"from './(renderer\.[a-f0-9]+\.js)'", app).group(1)
        playtest_name = re.search(r"from './(playtest\.[a-f0-9]+\.js)'", app).group(1)
        library_name = re.search(r"from './(element-library\.[a-f0-9]+\.js)'", app).group(1)
        campaign_name = re.search(r"from './(campaign-editor\.[a-f0-9]+\.js)'", app).group(1)
        random_name = re.search(r"from './(random-content\.[a-f0-9]+\.js)'", app).group(1)
        renderer = (site / "editor" / renderer_name).read_text()
        library = (site / "editor" / library_name).read_text()
        campaign_editor = (site / "editor" / campaign_name).read_text()
        self.assertIn(f"from './{playtest_name}'", renderer)
        self.assertIn(f"from './{renderer_name}'", library)
        self.assertIn(f"from './{campaign_name}'", app)
        self.assertIn(f"from './{random_name}'", app)
        self.assertRegex(campaign_editor, r"from './campaign-flow\.[a-f0-9]+\.js'")
        self.assertRegex(renderer, r"from './playtest\.[a-f0-9]+\.js'")
        self.assertTrue((site / "editor" / playtest_name).is_file())
        self.assertTrue((site / "editor" / library_name).is_file())
        self.assertTrue((site / "editor" / campaign_name).is_file())
        self.assertTrue((site / "editor" / random_name).is_file())
        self.assertTrue((site / "assets" / "worlds" / "editor-elements.json").is_file())
        catalog_bytes = (ROOT / "assets" / "animations" / "character-animation-catalog.json").read_bytes()
        catalog_version = __import__("hashlib").sha256(catalog_bytes).hexdigest()[:12]
        self.assertIn("character-animation-catalog.json?v='+CHARACTER_CATALOG_VERSION", app)
        self.assertIn(f"const CHARACTER_CATALOG_VERSION='{catalog_version}'", app)
        self.assertIn("?v=${CHARACTER_CATALOG_VERSION}", app)
        self.assertNotIn("__CHARACTER_CATALOG_VERSION__", app)
        elements_bytes = (ROOT / "assets" / "worlds" / "editor-elements.json").read_bytes()
        elements_version = __import__("hashlib").sha256(elements_bytes).hexdigest()[:12]
        self.assertIn("editor-elements.json?v='+ELEMENTS_VERSION", app)
        self.assertIn(f"const ELEMENTS_VERSION='{elements_version}'", app)
        self.assertNotIn("__ELEMENTS_VERSION__", app)

    def test_golden_metal_pickup_is_nes_sized_pixel_art(self):
        prepare_editor_art.make_metal_fragment()
        width, height, rows = prepare_editor_art.read_png(ROOT / "assets" / "objects" / "metal-fragment-gold-16x16.png")
        self.assertEqual((width, height), (16, 16))
        self.assertTrue(any(rows[0][i] == 0 for i in range(3, width * 4, 4)))
        colors = {tuple(row[i:i + 4]) for row in rows for i in range(0, width * 4, 4) if row[i + 3]}
        self.assertTrue((ROOT / "assets" / "objects" / "metal-fragment-gold-16x16.png").is_file())
        self.assertLessEqual(len(colors), 3)
        self.assertGreaterEqual(len(colors), 3)

    def test_forest_enemy_strips_use_three_frames_and_nes_sprite_palettes(self):
        catalog = json.loads((ROOT / "assets" / "animations" / "character-animation-catalog.json").read_text())
        enemy_ids = {"giant-beetle", "larva", "spider", "wasp", "enchanted-butterfly", "ant", "grasshopper", "nest-fly", "centipede", "mushroom-guardian"}
        for enemy_id in enemy_ids:
            character = next(item for item in catalog["characters"] if item["id"] == enemy_id)
            width, height, rows = prepare_editor_art.read_png(ROOT / character["spriteAsset"])
            frame_width, frame_height = character["preview"]["sourceFrame"]
            self.assertEqual((width, height), (frame_width * 3, frame_height), enemy_id)
            self.assertGreaterEqual(character["frame"][0], 24, enemy_id)
            self.assertGreaterEqual(character["frame"][1], 20, enemy_id)
            self.assertEqual(character["preview"]["frameCount"], 3, enemy_id)
            for frame in range(3):
                colors = set()
                transparent = False
                for row in rows:
                    for x in range(frame * frame_width, (frame + 1) * frame_width):
                        pixel = tuple(row[x * 4:x * 4 + 4])
                        if pixel[3]:
                            colors.add(pixel)
                        else:
                            transparent = True
                self.assertLessEqual(len(colors), 4, enemy_id)
                self.assertTrue(transparent, enemy_id)

    def test_archive_terrain_source_is_adapted_without_losing_pixels_or_chr(self):
        prepare_editor_art.make_tiles_from_source_json()
        source_dir = ROOT / "assets" / "worlds" / "terrain-source"
        source = json.loads((source_dir / "source.json").read_text())
        adapted = json.loads((ROOT / "assets" / "worlds" / "terrain-materials.json").read_text())
        self.assertEqual([item["source_number"] for item in adapted["materials"]], [2, 4, 7, 12, 9])
        self.assertEqual([item["pixels"] for item in adapted["materials"]], [item["pixels"] for item in source["metatiles"]])
        self.assertEqual(len(adapted["chr_tiles_hex"]), 20)
        chr_payload = bytes.fromhex("".join(source["chr_tiles_hex"]))
        chr_bank = (source_dir / "tileset.chr").read_bytes()
        self.assertEqual(chr_bank[:len(chr_payload)], chr_payload)
        self.assertEqual(set(chr_bank[len(chr_payload):]), {0})
        width, height, _ = prepare_editor_art.read_png(ROOT / "assets" / "worlds" / "forest-terrain-tiles-16x16.png")
        self.assertEqual((width, height), (80, 32))

    def test_tilbuttskogen_v2_pack_integrates_five_autotile_sets_and_two_backgrounds(self):
        root = ROOT / "assets" / "worlds" / "tilbuttskogen-v2"
        terrain = json.loads((root / "tilbuttskogen_terreng_v2.json").read_text())
        self.assertEqual(len(terrain["terrain_sets"]), 5)
        self.assertEqual(len(terrain["metatiles"]), 64)
        self.assertTrue(all(len(item["autotile"]["variants"]) == 16 for item in terrain["terrain_sets"]))
        self.assertTrue((root / "terreng_v2.chr").is_file())
        width, height, _ = prepare_editor_art.read_png(root / "terreng_atlas_256x80.png")
        self.assertEqual((width, height), (256, 80))
        for name in ("frisk_tilbuttskog_v2", "syk_tilbuttskog_v2"):
            background = json.loads((root / f"{name}.json").read_text())
            self.assertEqual(background["dimensions"]["width_px"], 2816)
            self.assertEqual(background["dimensions"]["height_px"], 240)
            self.assertTrue((root / f"{name}_2816x240.png").is_file())
            self.assertTrue((root / f"{name}.chr").is_file())
        html = (ROOT / "editor" / "index.html").read_text()
        self.assertIn('value="forest">Frisk Tilbuttskog', html)
        self.assertIn('value="sick-forest">Syk Tilbuttskog', html)

    def test_editor_opens_on_workspace_with_category_tabs(self):
        html = (ROOT / "editor" / "index.html").read_text()
        self.assertLess(html.index('id="stagePanel"'), html.index('id="editorControls"'))
        self.assertLess(html.index('id="elementTabs"'), html.index('id="canvasWrap"'))
        self.assertLess(html.index('id="elementTabs"'), html.index('id="play"'))
        self.assertLess(html.index('id="play"'), html.index('id="canvasWrap"'))
        self.assertIn('class="stage-toolbar"><div><strong>Byggeskjerm</strong>', html)
        self.assertIn('id="play" class="primary-action"', html)
        self.assertIn('role="tablist" aria-label="Elementkategorier"', html)
        self.assertIn('id="elementCards" class="element-cards" role="tabpanel"', html)
        self.assertIn('class="canvas-tools" role="toolbar"', html)
        self.assertIn('data-tool="erase" aria-pressed="false">Viskelær', html)
        self.assertNotIn('id="terrainMaterial"', html)
        self.assertIn(".element-tabs{display:flex;flex-wrap:wrap", html)
        for category in ("terrain", "background", "platform", "background-module", "enemy", "character", "chest", "object", "scenery"):
            self.assertIn(f'<option value="{category}">', html)
        library = (ROOT / "editor" / "element-library.js").read_text()
        self.assertIn("makeCategoryTabs()", library)
        self.assertIn("aria-selected", library)
        self.assertIn("for(const source of getTerrainMaterials())", library)
        self.assertIn("if(item.category==='terrain'){onPlace(clone(item))", library)
        self.assertNotIn("item.pixelRows.length===16", library)


if __name__ == "__main__":
    unittest.main()
