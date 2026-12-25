# Feature matrix — 8 Ball Pool

| System | Verified behavior | GameWave implementation study |
|---|---|---|
| Aiming | Cue drag and mobile Aiming Wheel | Fine-grained touch and mouse aim |
| Power | Pull-back power bar; distance controls strength | Stable, calibrated shot-strength mapping |
| Cue ball | Conditional ball-in-hand after foul; break-line placement | Enforce rule-state constraints server-side |
| Spin | Side, top and back spin | Physics model with explainable cue-ball response |
| Equipment | Cue stats affect spin | Equipment stats must be transparent and balanced |
| Match loop | Turn-based pool shot interaction implied by control docs | Authoritative turn state, shot validation and replay |
| Platforms | Mobile and web controls documented | Responsive input parity |
| Competitive/economy | Not established by this source batch | Research before implementing ranking, currencies or purchases |

## Technical validation priorities
Deterministic shot simulation or server-authoritative validation; collision accuracy; pocket detection; turn/foul state machine; latency tolerance; reconnect handling; anti-cheat; and consistent physics across supported devices.