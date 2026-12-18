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
        renderer = (site / "editor" / renderer_name).read_text()
        self.assertIn(f"from './{playtest_name}'", renderer)
        self.assertTrue((site / "editor" / playtest_name).is_file())
        self.assertTrue((site / "editor" / library_name).is_file())
        self.assertTrue((site / "assets" / "worlds" / "editor-elements.json").is_file())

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


if __name__ == "__main__":
    unittest.main()
