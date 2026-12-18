# Art fidelity review

This review compares the supplied design sheets with the art currently referenced by the editor and playtest. Character sizes remain provisional NES-era frame targets, not claims about final visual scale.

## Oskar

The playtest currently draws `assets/characters/oskar_provisional_walk_16x32.png`. It is a deliberately crude placeholder. Its sandy hair, blue shirt, grey trousers, and green shoes are present, but the hair silhouette, face, clothing folds, and walk poses do not resemble the supplied Oskar sheet closely enough.

`assets/characters/concepts/oskar-profile-walk-16x32.png` is the current playtest draft. It follows the requested side profile and aligns each walk frame to a shared baseline. Leftward movement mirrors the right-facing strip. The generated source was reduced to the 16×32 target, so pixel-level cleanup is still needed. A separate front-facing study is preserved as `oskar-redesign-draft-v1-16x32.png` and is not used for side-scrolling movement.

## Characters with supplied sheets

- **Ingrid** has a provisional 16×26 cycle in the editor. It uses the blonde and pink palette, though the face, hair shape, dress outline, and leg poses are much too generic. It needs the same redesign pass as Oskar, preserving the requested smaller stature.
- **Waken** has a provisional 32×32 flight strip. It reads as a blue dragon at a glance, but the horns, cream belly, eye and snout, lilac wing membrane, and characteristic silhouette are too indistinct. Redraw against the supplied turnaround and flight poses.
- **Meiken, Beiken, Mjaufi, Eikor, Hubert, and Rotkongen** have larger concept strips in `assets/characters/concepts`. These retain important reference colors and identifying details. Most of the frames repeat or change only slightly, so they are useful concept/reference images but not complete animation cycles. Extract and redraw distinct frames from the corresponding supplied sheets for each state.
- **Forest enemies** now have three small key poses per design, cropped into frame-sized strips for the browser playtest. The palette and silhouette are recognizable at game scale, though the crops still need manual cleanup and visual review.

The side-view sprite and measured baseline address the floating appearance in the earlier playtest. The airborne pose still reuses walk-cycle frames and needs a dedicated drawn jump set.

## Environment art

The forest playtest now uses a hand-authored repeating grass, dirt, and branch tile sheet at `assets/worlds/forest-ground-tiles-16x16.png`. This improves the ground surface. It remains a small first-pass terrain set. The hollow-tree image is a concept illustration, not a production tileset. The editor needs clean, repeatable modular trunk, canopy, platform, doorway, interior wall, root, and transition pieces. Keep the concept as visual direction and author the in-game pieces as tile-sized pixel art.

## Recommended production workflow

1. Lock the silhouette and identifying details from the supplied sheet at the target frame size.
2. Redraw a clean idle pose and a small set of genuinely distinct keyframes with a limited NES palette.
3. Check the art enlarged with nearest-neighbor scaling and at native size inside the scrolling playtest.
4. Reuse the reference poses to make situation-specific animations, with mirrored left-facing movement where the design allows it.
5. Only then point gameplay and editor previews at the approved sprite sheets.

Generated concepts are useful as visual drafts, but final small sprites need manual pixel cleanup to match the supplied art closely.
