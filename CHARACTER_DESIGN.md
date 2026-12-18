# Character design

Use the user-provided character sheets as the primary visual references. Source sheets containing personal reference photographs stay outside the repository. Only derived art, design notes, and explicit provisional concepts belong in the project.

## User-supplied designs

- **Oskar** is the playable lead, with sandy tousled hair, blue shirt, grey trousers, and green-and-white trainers. Target frame 16×32.
- **Ingrid** is Oskar's younger playable helper. Her target frame is 16×26, with about 13×26 pixels of visible figure, roughly 20% shorter and visibly narrower than Oskar.
- **Waken** is a friendly blue dragon and flight helper. Target frame 32×32.
- **Meiken** is a stockier green dragon ally with cream belly, tan horns, pale blue wings, brown eyes, and a black heart marking. Target frame 32×32. The supplied sheet describes Meiken as a little larger and stronger than Waken. Waken also received a user request to increase his earlier placeholder slightly, so keep both at 32×32 frame targets and express their relative size through visible silhouette until gameplay review resolves the exact scale.
- **Beiken** is a flying reindeer with branching antlers, goggles, red scarf, and pale wings. Target frame 32×32.
- **Mjaufi** is a small grey tabby cat with green eyes, red collar, and gold bell. Target frame 16×16.
- **Eikor** is the ancient talking oak, with a leafy crown, face in the trunk, mossy beard, roots, and small red mushrooms. Target frame 48×48. Story states range from healthy to nearly withered and restored.
- **Hubert** is a friendly giant frog boss with green body, pale belly, dark spots, and red scarf. Target boss frame 48×48. His sheet supplies tongue and jump-impact attacks, curse removal, and friendly post-rescue states.
- **Rotkongen** is a cursed tree-and-root boss with branch crown, leafy shoulders, amber eyes, and root beard. Target boss frame 48×48. His sheet supplies root attacks, projectiles, damage, a faster second phase, and curse removal.

## Other characters and enemies

The editor's enemy bank includes the ten figures from the supplied forest-enemy sheet: giant beetle, larva, spider, wasp, enchanted butterfly, ant, grasshopper, nettle fly, centipede, and mushroom guardian. It also includes the unnamed wizard and provisional boss archetypes for the giant raven, bog troll, and stone warden. These entries are available while designing worlds, even if they are not playable. Their movement and attacks remain open for later tuning.

## Placeholder and animation data

`assets/characters/placeholder_characters.png` is a rough original placeholder sheet and is not approved character art. Larger temporary Oskar, Ingrid, and Waken sprites are also provisional. The data-driven animation catalog lives at `assets/animations/character-animation-catalog.json`. It maps every supplied sheet's poses to game situations and stores placeholder state sets for characters without sheets. See `docs/ANIMATION_SYSTEM.md` for selection rules and `docs/SPRITE_SIZE_GUIDE.md` for NES mapping.
