# Research notes — 2048

## Identity and scope
The reference is the original browser puzzle created by Gabriele Cirulli in 2014, not every later mobile clone or derivative. The creator's classic page identifies the game and explains the core rule. Source: https://2048.erkhov.com/ and https://classic.play2048.co/. The original source repository is https://github.com/gabrielecirulli/2048. These sources identify the reference; they do not automatically license logos, branding, screenshots, or other artwork for GameWave.

## Verified gameplay loop
- A 4×4 board contains numbered tiles.
- Player moves the board in one of four directions; tiles slide as far as possible.
- Two tiles with the same value combine into one tile with their values added.
- A move that changes the board can introduce a new tile; the game ends when no legal moves remain.
- The stated goal is to create a 2048 tile; the classic page allows play to continue after reaching it.
- Desktop input: arrow keys. Touch input: swipe. The exact implementation and input handling should be checked against the original build before copying any finer interaction detail.

## Mechanics to inspect next
Spawn probabilities and spawn-value distribution; merge ordering when multiple pairs align; invalid/no-op moves; undo/restart behavior; score and best-score persistence; win/loss state; continue-after-win behavior; animation timing; keyboard repeat handling; touch gesture thresholds; responsive board sizing; colour/contrast and number legibility; accessibility and reduced-motion behavior. Do not invent probabilities or timing values.

## Phase index
1. Landing/title and initial empty board.
2. First tile spawn and first legal move.
3. Basic merge tutorial/learning phase (if presented by the target build; otherwise mark not present).
4. Mid-game board management and chain merges.
5. Reaching the 2048 target tile.
6. Continue-after-target play.
7. No-legal-moves/game-over state.
8. New game/restart and persisted best-score state.
These are gameplay states, not publisher-defined story chapters.

## Platform/version boundaries
This research covers the classic browser implementation only. Native mobile ports, alternate board sizes, challenge modes, skins, and clones must be recorded as separate editions and not assumed to share identical rules.

## Open questions
Exact spawn probabilities; local-storage schema; browser compatibility; full accessibility behavior; current app-store publisher identity and feature parity; and a complete settings/menu inventory remain unverified.