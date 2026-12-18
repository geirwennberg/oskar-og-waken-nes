# Character animation setup

The character sheets are the source for available poses and animation groups. Animations are selected from gameplay context, rather than playing every pose in one continuous loop. The catalog at `assets/animations/character-animation-catalog.json` records each character's role, frame target, provisional status, animation states, trigger condition, and the source pose group from its sheet.

## State selection

The runtime/editor should select the most specific active state in this order: story or interaction action, attack, hurt, special movement, airborne movement, grounded movement, idle. A one-shot action returns to the appropriate movement or idle state when it completes. Facing direction selects front/back or left/right artwork when a character sheet supplies those views.

Examples from the supplied sheets include Oskar's walking, running, jump, flame throw, collection, chest, and key interactions; Waken's ground movement, takeoff, wingbeat, glide, landing, tired/rest, and carrying poses; Mjaufi's walk, jump, sit, sniff, meow, happy, surprised, and sad poses; and Eikor's living, weakened, nearly withered, key-making, and restored states.

Bosses use their own state machine. Hubert's tongue and ground-pound attacks, then curse-break and friendly states, remain separate. Rotkongen's root attacks, projectile, damage, phase change, and curse-break states are separate.

## Editor behavior

The level editor loads the complete catalog and allows any entry to be placed in any editable world, whether playable, helper, story NPC, boss, or placeholder. A placed entry stores its `characterId` and selected `animationState` in level JSON. The editor currently draws a labeled size marker for catalog entries. Actual animation playback and NES metasprite conversion remain future engine work.

Entries without user-supplied design sheets stay explicitly provisional. They can be used to reserve a role and test encounter placement, then replaced without changing the level's overall entity workflow. The animation catalog is data-driven so new worlds can use these entries and add new characters later.

## Frame targets

The frame sizes are visual/editor targets, not a claim that the images are already packed for the NES. NES sprite-size constraints and per-scanline OAM budgets are covered in `SPRITE_SIZE_GUIDE.md`. Generated concept strips are visual proposals only. They need manual pixel cleanup, frame slicing, palette validation, collision testing, and emulator review before they can be considered production sprites.

The forest enemy sheet contributes the giant beetle, larva, spider, wasp, enchanted butterfly, ant, grasshopper, nettle fly, centipede, and mushroom guardian. They each have placeholder idle, movement, attack, and hurt states. Specific movement and attack behavior is intentionally left adjustable for later playtesting.

## Enemy behavior defaults

The supplied enemy notes are saved as data-driven defaults in the character catalog. The spider drops from the top when the player enters its lane. The wasp pursues in an aggressive, wavering flight pattern. The centipede patrols and can hop over obstacles up to one 16-pixel block high. The butterfly causes no damage and gives a small push while blocking the route. The grasshopper hops at a rhythm and turns at walls or pit edges. Ants patrol and turn at walls or pits. The giant beetle charges when the player enters a five-block radius, with that radius editable. The larva patrols like an ant at walls but falls into holes. Each character has a visual editor for its name, role, category, artwork path, frame dimensions, palette, animation states, triggers, and behavior variables. These fields use labeled controls with a preview of the selected character art. Advanced behavior variables can be added and removed. Saving updates matching actors in the open level and stores the library in browser local storage. Export/import carries the catalog between workspaces. These defaults are design data only. Enemy movement has not yet been implemented in the browser playtest or NES engine.
