# Oskar og Waken NES

An original NES platform adventure and browser-based development studio. The complete project mandate is preserved in [`docs/PROJECT_SPECIFICATION.md`](docs/PROJECT_SPECIFICATION.md).

## Current state

This repository is an initial scaffold. It contains an NROM-128 assembly startup prototype, a data-driven test level, and an early browser preview/editor foundation. A working NES toolchain is not installed in the current environment, so no ROM has yet been built or verified.

## Build

Install cc65, then run `make rom`. The build expects `ca65` and `ld65` on PATH. `make test` runs available static project checks.

## Browser preview

Open `editor/index.html` in a browser. The preview is a project-data viewer and editor scaffold. It does not emulate or compile the NES ROM yet.

## License and references

Project-specific assets and story materials are private by default. Do not publish them without approval.
