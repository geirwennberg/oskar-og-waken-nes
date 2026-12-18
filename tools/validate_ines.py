#!/usr/bin/env python3
"""Validate a legacy iNES ROM header and file length without an emulator."""
from pathlib import Path
import sys


def validate(path):
    data = Path(path).read_bytes()
    if len(data) < 16 or data[:4] != b"NES\x1a":
        raise ValueError("Missing iNES 1.0 header")
    prg_units, chr_units = data[4], data[5]
    if not prg_units:
        raise ValueError("This project requires at least one PRG-ROM unit")
    if data[7] & 0x0C == 0x08:
        raise ValueError("NES 2.0 header is not supported by this validator yet")
    trainer = 512 if data[6] & 0x04 else 0
    expected = 16 + trainer + prg_units * 0x4000 + chr_units * 0x2000
    if len(data) != expected:
        raise ValueError(f"ROM length mismatch: header expects {expected}, found {len(data)}")
    mapper = (data[6] >> 4) | (data[7] & 0xF0)
    if mapper != 0:
        raise ValueError(f"Expected mapper 0 for current smoke target, found mapper {mapper}")
    if prg_units != 2 or chr_units != 1:
        raise ValueError(f"Expected NROM-256 layout (2 PRG, 1 CHR), found {prg_units} PRG, {chr_units} CHR")
    return {"bytes": len(data), "prgBytes": prg_units * 0x4000, "chrBytes": chr_units * 0x2000, "mapper": mapper}


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("usage: validate_ines.py ROM.nes")
    try:
        info = validate(sys.argv[1])
    except (OSError, ValueError) as error:
        raise SystemExit(f"ROM validation failed: {error}")
    print(f"Valid iNES NROM-256 image: {info['bytes']} bytes ({info['prgBytes']} PRG, {info['chrBytes']} CHR)")
