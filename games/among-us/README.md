# Among Us

- Catalogue ID: `among-us`
- Category: mobile
- Status: `RESEARCHED_PARTIAL`
- Research date: 2026-12-25
- Media: external links only
- Rights: pending

## Verified overview
Social-deduction party game about teamwork and betrayal. Innersloth describes matches for 4–15 players online or over local Wi-Fi. Crewmates complete tasks and identify/eject Impostors, while Impostors sabotage systems, use vents, eliminate crew and deceive others. The official page lists Admin map, Security cameras, emergency meetings, task bar and sabotage response as core mechanics. This is a multiplayer game reference, not a request to add social-network functionality to GameWave.

## Core gameplay flow
1. Join a 4–15-player online or local Wi-Fi game and receive a role.
2. Crewmates complete tasks, monitor Admin/Security information and watch for suspicious actions.
3. Impostors blend in, sabotage systems, use vents and try to eliminate Crewmates.
4. Report bodies or call emergency meetings when allowed; discuss evidence and vote to eject a suspected Impostor.
5. Crewmates win by completing the task bar or ejecting all Impostors; Impostors win by eliminating enough crew or completing a sabotage objective.

## Verified feature matrix
- **Role asymmetry [Verified]:** Crewmates complete tasks and eject Impostors; Impostors sabotage, kill and deceive. (Source: Innersloth official page) Design hidden-role mechanics with fair information limits.
- **4–15 players [Verified]:** Online or local Wi-Fi group play with 4–15 players. (Source: Innersloth official page) Use real authenticated session state.
- **Task system [Verified]:** Completing tasks advances the group task bar for Crewmate victory. (Source: Innersloth official page) Build clear multi-step task state.
- **Information tools [Verified]:** Admin map and Security cameras help monitor crew movements. (Source: Innersloth official page) Create balanced surveillance/information systems.
- **Meetings / voting [Verified]:** Report bodies, call emergency meetings and vote to eject suspected Impostors. (Source: Innersloth official page) Build transparent timed discussion/voting logic.
- **Sabotage / vents [Verified]:** Impostors disrupt ship systems, close doors and use vents to move. (Source: Innersloth official page) Support role-limited abilities and counterplay.
- **Controls / variants [Not yet researched]:** Full platform controls and all map/role variants not catalogued. (Source: Pending) Capture per client/version.

## Controls
| Platform/context | Verified options | Limitations |
| --- | --- | --- |
| PC keyboard/mouse | Full current mappings not captured. | Capture in-game keyboard settings. |
| Mobile touch | Full current touch layout not captured. | Capture Android/iOS HUD. |
| Console/controller | Full mapping not captured. | Capture each platform version. |
| Role actions | Task, vent, sabotage, report, meeting and voting actions depend on role/context. | Record button assignments and cooldown rules per build. |

## Official sources
- **Innersloth — Among Us official game page**: https://www.innersloth.com/games/among-us/
  - Current game description, 4–15 players, core roles, tasks, meetings, maps and sabotage
- **Innersloth — Among Us press kit**: https://www.innersloth.com/press-kit-among-us/
  - Game history, platform release context and role objectives
- **Innersloth — latest official news**: https://www.innersloth.com/games/among-us/
  - Dec 2026 update/news references

## GameWave implementation
Use high-level mechanics only as reference. Build original GameWave characters, maps, world, tasks, objectives, units, abilities, art, audio, UI and code or obtain explicit commercial licences. Social/clan/community features in reference games do not authorize social networking in GameWave.

## Media and rights
Only external links are recorded. No copyrighted publisher screenshots, art, assets, game files, audio, code or models were copied.

## Open scope
Official sources explain the basic role loop and group size, but full map variants, role variants, task list, cooldown/balance settings, moderation rules, all controls and platform parity are not documented in this batch.

Partial research only; this is not a completed implementation.
