import re
import sys
import unittest

ROOT = __import__("pathlib").Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import build_editor_site


class EditorSiteBuildTests(unittest.TestCase):
    def test_versioned_modules_keep_their_imports_and_dependency_hashes(self):
        build_editor_site.main()
        site = build_editor_site.SITE
        html = (site / "editor" / "index.html").read_text()
        app_name = re.search(r'src="(app\.[a-f0-9]+\.js)"', html).group(1)
        app = (site / "editor" / app_name).read_text()
        renderer_name = re.search(r"from './(renderer\.[a-f0-9]+\.js)'", app).group(1)
        playtest_name = re.search(r"from './(playtest\.[a-f0-9]+\.js)'", app).group(1)
        renderer = (site / "editor" / renderer_name).read_text()
        self.assertIn(f"from './{playtest_name}'", renderer)
        self.assertTrue((site / "editor" / playtest_name).is_file())


if __name__ == "__main__":
    unittest.main()
