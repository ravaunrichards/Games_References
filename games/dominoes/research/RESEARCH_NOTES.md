# Dominoes — research notes

## Identity and scope
- Title: Dominoes
- Developer: Variant-dependent; catalogue entry is a generic game family, not a single publisher product
- Publisher: Variant-dependent
- Category: Tabletop; card-board; tile game
- Edition: Define the GameWave implementation as an original rules engine. Do not copy the proprietary UI, artwork or content of any particular mobile Dominoes app.

## Research synthesis
A family of tile games played with rectangular dominoes bearing pip values. Players match an open end of the layout, draw or pass when unable to play depending on variant, and score by clearing a hand, blocking the game or reaching a target score. Rules vary substantially by region and table convention, so GameWave must expose the selected rule set before a match.

## Gameplay structure
Create/join table → choose tile set, variant, player count, teams and target score → shuffle tiles face down → deal hands → determine opening player under selected rules → place matching tile or draw/pass → continue until a player goes out or the layout is blocked → calculate round points → advance match or declare winner.

## Mechanics and verification limits
Common variants include Block, Draw and All Fives/Muggins; partner play is also common. MobilityWare's rules describe Draw and All Fives scoring, matching open ends, a boneyard, spinner behavior and victory conditions. The World Domino Federation source describes an international partnership format. Do not silently combine different rules; implement named profiles with configurable house rules.

## Source register
- https://mobilityware.helpshift.com/hc/en/58-dominoes/faq/3806-basic-rules/
- Research references: turn335140search3; turn335140search0; turn335140search11

## Open questions
- Exact platform/build and patch version for GameWave target.
- Exhaustive levels/content/modes and unlock conditions.
- Full control/settings/accessibility inventory.
- Multiplayer/network, save, progression and entitlement behavior where applicable.
- Independent hands-on QA and evidence capture.
