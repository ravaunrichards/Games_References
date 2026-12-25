# Feature matrix — Call of Duty: Warzone

**Status:** PARTIAL. Verified indicates support in the primary sources; a pending row is unknown, not absent.

| Feature area | Status | Verified detail | Evidence | GameWave design implication |
| --- | --- | --- | --- | --- |
| Battle Royale | Verified | Loot, fight and avoid shrinking gas; last team standing wins. | Official Call of Duty Warzone page | Server-authoritative zone and survival conditions. |
| Resurgence | Verified | Redeploy teammates by earning score under mode-specific rules. | Official Call of Duty Warzone page | Implement score/redeployment windows transparently. |
| Maps | Partial | Current official page lists maps for current playlists; names and assignments can change. | Official page checked 2026-12-25 | Store a timestamped map/playlist snapshot rather than a permanent fixed list. |
| Season progression | Verified | Official page links Battle Pass/season progression. | Official page | Separate seasonal rewards from gameplay balance. |
| Controls | Not yet researched | No full current platform control matrix captured. | Pending | Capture live settings by platform and mode. |
| Weapons / operators / equipment | Not yet researched | Complete current roster and tuning not documented in this batch. | Pending | Keep updates versioned; use original or licensed Gamewave items. |

## Engineering / implementation safeguards
Use original GameWave assets and code. Build authoritative state for online play, fair competitive rules, reliable persistence, accessible controls, optimized rendering and robust security. Do not claim a protected title's exact multiplayer or anti-cheat implementation from public-facing feature pages.
