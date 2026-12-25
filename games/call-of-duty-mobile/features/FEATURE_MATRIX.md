# Feature matrix — Call of Duty: Mobile

**Status:** PARTIAL. Verified means official source material supports the stated capability.

| Feature | Status | Verified description | Source | GameWave implementation implication |
| --- | --- | --- | --- | --- |
| 5v5 multiplayer | Verified | Activision lists Team Deathmatch, Domination, Search & Destroy, Hardpoint, Frontline and other playlists. | Official app listing | Separate rules and scoring per mode. |
| Battle Royale | Verified | 100-player mobile survival mode with squads, vehicles and tactical equipment. | Official app listing | Use authoritative player/match state. |
| Maps | Partial | Official listing provides named examples; complete current map rotation not recorded. | Official app listing | Keep map rotation versioned. |
| Ranked progression | Verified | Ranked competitive play and seasonal rewards are described. | Official app listing | Use fair progression and transparent reward rules. |
| Loadouts / weapons / operator skills | Partial | Complete item and weapon catalogues not indexed. | Pending official guide | Version tuning and unlock rules. |
| Controls / accessibility | Not yet researched | Full touch/controller HUD and accessibility settings not captured. | Pending | Capture from exact current client. |

## Implementation safeguards
Do not claim a platform feature has been implemented merely because it appears in a reference. Validate GameWave's actual input, persistence, physics, streaming, multiplayer, security, performance, and device behavior in its real deployment. Social/community features remain excluded from GameWave.
