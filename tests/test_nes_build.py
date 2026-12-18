import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import build_nes_assets
import validate_ines


class NesBuildTests(unittest.TestCase):
    def test_chr_bank_has_exact_nes_chr_rom_size(self):
        bank = build_nes_assets.build_chr()
        self.assertEqual(len(bank), 8192)
        self.assertEqual(bank[:16], bytes(16))
        self.assertNotEqual(bank[16:32], bytes(16))
        self.assertNotEqual(bank[32:48], bytes(16))
        assembly_palette_data = build_nes_assets.ASM_OUT.read_text()
        self.assertIn("oskar_palette_attrs:", assembly_palette_data)
        attributes = assembly_palette_data.split("oskar_palette_attrs:\n .byte ", 1)[1].strip().split(",")
        self.assertEqual(len(attributes), 8)
        self.assertIn("oskar_sprite_palette_data:", assembly_palette_data)

    def test_valid_nrom256_image(self):
        image = b"NES\x1a" + bytes([2, 1, 0, 0]) + bytes(8) + bytes(32768 + 8192)
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "valid.nes"
            path.write_bytes(image)
            result = validate_ines.validate(path)
        self.assertEqual(result, {"bytes": 40976, "prgBytes": 32768, "chrBytes": 8192, "mapper": 0})

    def test_validator_rejects_truncated_or_wrong_mapper_images(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "invalid.nes"
            path.write_bytes(b"NES\x1a" + bytes([2, 1, 0, 0]) + bytes(8))
            with self.assertRaisesRegex(ValueError, "length mismatch"):
                validate_ines.validate(path)
            path.write_bytes(b"NES\x1a" + bytes([2, 1, 0x10, 0]) + bytes(8) + bytes(40960))
            with self.assertRaisesRegex(ValueError, "mapper"):
                validate_ines.validate(path)


if __name__ == "__main__":
    unittest.main()
