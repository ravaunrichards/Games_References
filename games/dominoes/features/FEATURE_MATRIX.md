# Dominoes — feature matrix

| Feature area | Current evidence | Status |
|---|---|---|
| Core gameplay | A family of tile games played with rectangular dominoes bearing pip values. Players match an open end of the layout, draw or pass when unable to play depending on variant, and score by clearing a hand, blocking the game or reaching a target score. Rules vary substantially by region and table convention, so GameWave must expose the selected rule set before a match. | PARTIAL |
| Main systems | Common variants include Block, Draw and All Fives/Muggins; partner play is also common. MobilityWare's rules describe Draw and All Fives scoring, matching open ends, a boneyard, spinner behavior and victory conditions. The World Domino Federation source describes an international partnership format. Do not silently combine different rules; implement named profiles with configurable house rules. | PARTIAL |
| Progression/content | Lobby and rules selection; shuffle/deal; opening move; alternating turns; draw/pass decision; end-of-round scoring (domino, block or All Fives); multi-round match; rematch and statistics. Support two-player, four-player partnership and other modes only when rules are explicitly defined. | PARTIAL |
| Controls/settings | Touch: tap/drag a tile to a legal open end; tap draw/pass when enabled; rotate/zoom table; inspect scores and rules. Keyboard/controller mappings are GameWave-defined and should include select tile, play left/right end, draw, pass, undo only before submission if permitted, chat/emotes and pause. Provide large-tile and color-independent pip visibility. | NOT VERIFIED |
| Accessibility | Platform-specific options require direct inspection | NOT VERIFIED |
| Multiplayer / online | Only edition-specific confirmed features may be implemented | PARTIAL / N/A by edition |
| Performance/platform parity | Requires tests on target build and devices | NOT TESTED |
| Media and licensing | Traditional domino rules and mechanics are generally not exclusive expression, but a specific app's code, artwork, sound, UI, text and branding remain protected. Build original tile artwork/UI and independently written rules explanations. Do not reuse third-party screenshots or branded assets without permission. | PENDING |
| Production QA | No GameWave runtime implementation validated by this reference pass | NOT TESTED |

## GameWave implementation caution
Treat this document as research input, not permission to clone the original game. Build original mechanics and assets only within the applicable legal scope, and do not claim parity with the commercial title without implementation and QA evidence.
