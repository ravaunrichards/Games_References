# Feature matrix — 2048

| Area | Verified reference behavior | GameWave study / implementation note |
|---|---|---|
| Board | 4×4 grid | Responsive board with consistent cell geometry |
| Tile system | Numeric values; equal values merge additively | Deterministic, unit-tested merge resolver |
| Input | Arrow keys and touch swipes | Keyboard, touch, controller and accessible button alternatives |
| Objective | Reach a 2048 tile | Clear win target and optional endless continuation |
| Progression | Emergent difficulty from board occupancy | Adaptive challenge must remain fair and transparent |
| Score | Score is visible in classic UI | Score updates and best-score persistence need testing |
| End state | Continue after target; game-over when no legal moves | Distinct win, continue and loss states |
| Visual language | Number tiles and colour progression | Original tile art, legible contrast and non-colour cues |
| Audio/accessibility | Not established by cited sources | Do not infer; design optional sound, reduced motion and screen-reader support as original features |

## Non-goals
Do not copy the original logo, exact tile artwork, CSS, source code or branded presentation. Implement an original GameWave puzzle using independently authored assets and code.