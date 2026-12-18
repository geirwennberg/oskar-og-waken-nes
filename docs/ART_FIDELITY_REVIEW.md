# Art fidelity review

This review compares the supplied design sheets with the art currently referenced by the editor and playtest. Character sizes remain provisional NES-era frame targets, not claims about final visual scale.

## Oskar

The playtest currently draws `assets/characters/oskar_provisional_walk_16x32.png`. It is a deliberately crude placeholder. Its sandy hair, blue shirt, grey trousers, and green shoes are present, but the hair silhouette, face, clothing folds, and walk poses do not resemble the supplied Oskar sheet closely enough.

`assets/characters/concepts/oskar-profile-walk-16x32.png` is the current playtest draft. It follows the requested side profile and aligns each walk frame to a shared baseline. Leftward movement mirrors the right-facing strip. The generated source was reduced to the 16×32 target, so pixel-level cleanup is still needed. A separate front-facing study is preserved as `oskar-redesign-draft-v1-16x32.png` and is not used for side-scrolling movement.

## Character art review

The latest review is based on the supplied character sheets and enlarged nearest-neighbor previews of the actual editor sprites.

- **Ingrid** previously used an abstract hand-drawn placeholder that lost her face and clothing details. Her editor sprite now uses six poses from the supplied walk strip. The blonde hair and pink clip, side-facing eye and nose, ponytail, pink dress with pale trim, and pink shoes are visible at 16×26 pixels. The shorter frame keeps her roughly 20% smaller than Oskar. This is a reference extraction pass and still needs hand cleanup for a final NES palette.
- **Waken** previously used a geometric dragon placeholder. His 32×32 editor sprite now uses five ground poses and four separate flight poses from the supplied sheet. The blue profile, tan horns, pale belly, eye, snout, and lilac wings are visible. The editor and playtest select the matching ground or flight range. The extracted frames still need manual palette and edge cleanup.
- **Meiken and Beiken** retain their supplied concept strips. Their colors, faces, wings, and defining silhouettes read clearly at gameplay size, matching the user's review.
- **Oskar** uses the separate side-profile walk redesign in `assets/characters/concepts/oskar-profile-walk-16x32.png`. The orange hair, blue shirt, gray trousers, green shoes, and movement-facing profile read at the target size. His sheet remains a draft pending the user's visual approval.
- **Mjaufi, Eikor, Hubert, and Rotkongen** retain their reference-based concept sprites. Their distinctive cat markings and collar, tree-face and canopy, frog and red scarf, and branch crown and root silhouette remain visible. Their animation sheets have repeated or lightly varying poses, so they still need state-specific frame cleanup before production use.
- **Forest enemies** use three first-pass key poses per design. Their broad shapes and colors are readable at game scale. Each remains provisional and should receive an individual pixel cleanup pass.

The side-view sprite and measured baseline address the floating appearance in the earlier playtest. The airborne pose still reuses walk-cycle frames and needs a dedicated drawn jump set.

## Environment art

The forest playtest now uses a hand-authored repeating grass, dirt, and branch tile sheet at `assets/worlds/forest-ground-tiles-16x16.png`. This improves the ground surface. It remains a small first-pass terrain set. The hollow-tree image is a concept illustration, not a production tileset. The editor needs clean, repeatable modular trunk, canopy, platform, doorway, interior wall, root, and transition pieces. Keep the concept as visual direction and author the in-game pieces as tile-sized pixel art.

## Recommended production workflow

1. Lock the silhouette and identifying details from the supplied sheet at the target frame size.
2. Redraw a clean idle pose and a small set of genuinely distinct keyframes with a limited NES palette.
3. Check the art enlarged with nearest-neighbor scaling and at native size inside the scrolling playtest.
4. Reuse the reference poses to make situation-specific animations, with mirrored left-facing movement where the design allows it.
5. Only then point gameplay and editor previews at the approved sprite sheets.

Reference-sheet extractions make a much closer starting point than abstract geometric stand-ins. The new Waken frame-range support also lets one sprite sheet keep different walk and flight poses. Final sprites still need hand cleanup at native resolution and testing over the actual forest backgrounds.
