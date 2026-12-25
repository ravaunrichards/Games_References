# Feature matrix — Roblox (creation platform reference)

**Status:** PARTIAL. Verified means official source material supports the stated capability.

| Feature | Status | Verified description | Source | GameWave implementation implication |
| --- | --- | --- | --- | --- |
| Creation suite | Verified | Studio supports building, scripting, testing and publishing experiences. | Roblox Creator Hub | Use a separate GameWave game development pipeline. |
| 3D engine / physics | Verified | Engine includes physics simulation, data storage and 3D world building. | Roblox platform docs | Study physics, asset pipelines and simulation; implement TIKORA/GameWave own tech. |
| Cloud / storage / APIs | Verified | Open Cloud APIs and data services support creator operations. | Roblox platform docs | Use robust APIs, persistence and secure server validation. |
| Cross-device delivery | Verified | Intelligent streaming and multi-device delivery are documented. | Roblox platform docs | Optimize assets and stream world content per device capability. |
| Avatar persistence | Verified | Avatars persist across Roblox experiences by default. | Roblox platform docs | Only adopt a shared GameWave profile system as a product decision; avoid copying platform assets. |
| Social/community systems | EXCLUDED_FROM_GAMEWAVE | Roblox platform includes community/communication features; they are not part of GameWave scope. | Roblox Creator Hub / product context | Do not add social-network features to GameWave. |
| Experience-specific gameplay controls | Not universal | Each experience may define controls; no universal single-game layout. | Roblox documentation | Build adaptable per-game inputs. |

## Implementation safeguards
Do not claim a platform feature has been implemented merely because it appears in a reference. Validate GameWave's actual input, persistence, physics, streaming, multiplayer, security, performance, and device behavior in its real deployment. Social/community features remain excluded from GameWave.
