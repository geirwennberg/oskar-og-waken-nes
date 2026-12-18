# Technical design

## Initial decisions
- Target an original NES-compatible iNES ROM using a conservative NROM-128 baseline for the first test. Mapper choice can change once content scale and scrolling needs are validated.
- Use ca65/ld65 assembly for the bootstrap, then introduce C only if the chosen toolchain and measured ROM/RAM budgets support it.
- Keep levels and creative data separate from engine code.
- Treat browser preview as a tool, with the compiled ROM as the source of truth for gameplay.

## Environment findings
No cc65, ca65, ld65, NES emulator, Homebrew, or MacPorts executable was found on PATH. No repository or remote was present in the active workspace.

## Movement reference
Use the measurements recorded in `docs/SMB3_MOVEMENT_REFERENCE.md` as the target baseline. Keep ground acceleration, friction, air control, jump hold, gravity, and fall cap independently configurable. The browser playtest is a calibration tool and does not establish ROM parity.
