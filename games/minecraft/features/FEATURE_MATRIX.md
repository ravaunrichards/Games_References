# Feature matrix — Minecraft

**Status:** PARTIAL. `Verified` means supported by a cited primary source; `Not yet researched` is intentionally not a negative claim.

| Feature area | Status | Verified description | Evidence | Gamewave research implication |
| --- | --- | --- | --- | --- |
| Sandbox world | Verified | Open-ended world with no required single objective; exploration and building are player-directed. | Official Minecraft guide | Design emergent goals and saveable player-created worlds. |
| Blocks / gathering | Verified | Break, collect, place and use blocks to reshape the environment. | Official Minecraft guide | Use original block sets and world-generation logic. |
| Crafting / tools | Verified | Combine resources to create tools and structures. | Official guide | Implement recipes, resource dependencies and readable crafting UI. |
| Survival mode | Verified | Health/hunger/resource management and hostile mob threat. | Official game modes help | Balance survival systems transparently. |
| Creative mode | Verified | Unlimited resources, flight, immunity to damage and instant block destruction. | Official game modes help | Offer a separate creative sandbox with safe permissions. |
| Hardcore / Adventure / Spectator | Verified | Official help documents one-life, creator-controlled interaction and observation-only modes. | Official game modes help | Do not assume all modes available identically across every edition. |
| Multiplayer / cross-play | Partial | Official pages state multiplayer/community worlds and cross-play; edition compatibility specifics not mapped. | Official About Minecraft page | Research server types, cross-play boundaries and account requirements per edition. |
| Controls / platform variants | Not yet researched | No unified binding table included in this source batch. | Pending platform-specific sources | Build per-platform input abstraction and custom remapping. |

## Research and implementation safeguards
- Separate verified public facts from implementation assumptions.
- Do not attempt to reproduce closed-source backend or anti-cheat internals from black-box observations.
- Translate genre-level design patterns into original Gamewave mechanics.
- Validate performance, online fairness, accessibility, abuse resistance, persistence and recovery in the actual Gamewave build.
