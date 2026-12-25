# Feature matrix — Garena Free Fire

**Status:** PARTIAL. Verified means official source material supports the stated capability.

| Feature | Status | Verified description | Source | GameWave implementation implication |
| --- | --- | --- | --- | --- |
| Battle Royale | Verified | Garena support describes a 50-player survival mode. | Garena support | Use server-authoritative match sizes and zone rules. |
| Clash Squad | Verified | 4v4 round-based mode; first team to four rounds wins. | Garena support | Build clear round state and purchase/loadout phase only if verified. |
| Free Fire MAX | Verified | High-fidelity version with enhanced visual effects and Firelink cross-play with Free Fire. | Garena official page | Treat device requirements and graphic quality separately. |
| Seasonal updates | Verified | Current site lists OB56 patch notes dated Dec 16, 2026. | Garena official site | Track patch-specific changes. |
| Characters / skills / weapons | Partial | Roster and mechanics not catalogued fully in this pass. | Pending official character/weapon guides | Build original characters and abilities for GameWave. |
| Controls / maps / ranked scoring | Not yet researched | Full touch HUD, map catalogue and rank formula not captured. | Pending | Capture by mode, device and patch. |

## Implementation safeguards
Do not claim a platform feature has been implemented merely because it appears in a reference. Validate GameWave's actual input, persistence, physics, streaming, multiplayer, security, performance, and device behavior in its real deployment. Social/community features remain excluded from GameWave.
