# Feature matrix — League of Legends

**Status:** PARTIAL. Verified indicates support in the primary sources; a pending row is unknown, not absent.

| Feature area | Status | Verified detail | Evidence | GameWave design implication |
| --- | --- | --- | --- | --- |
| Team format / objective | Verified | Two teams of five; destroy enemy Nexus to win. | Riot How to Play | Implement clear win conditions and authoritative match state. |
| Lanes and structures | Verified | Three lanes use turrets and inhibitors to protect bases. | Riot How to Play | Build original lane topology and defensive structures. |
| Minions / economy | Verified | Minions advance along lanes; gold/experience progression supports item and champion growth. | Riot How to Play | Balance waves, rewards and comeback opportunities. |
| Fog of War / vision | Verified | Unseen areas are hidden without vision. | Riot How to Play | Implement fair server-authoritative visibility and scouting. |
| Jungle objectives | Verified | Neutral monsters, Dragons and Baron Nashor create team objectives and buffs. | Riot How to Play | Design original neutral-objective timers and counterplay. |
| Team roles | Verified | Top, jungle, mid, bot and support are described as common positions. | Riot How to Play | Support multiple team functions without forcing identical classes. |
| Champion roster / abilities | Partial | Official guide is not a full current champion catalogue or ability database. | Pending champion sources | Version champion data and patch balance separately. |
| Modes / controls | Not yet researched | Guide focuses on most popular mode, not every playlist or full hotkeys. | Pending | Separate rotating modes and current client bindings. |

## Engineering / implementation safeguards
Use original GameWave assets and code. Build authoritative state for online play, fair competitive rules, reliable persistence, accessible controls, optimized rendering and robust security. Do not claim a protected title's exact multiplayer or anti-cheat implementation from public-facing feature pages.
