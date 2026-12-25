# Dominoes

**Developer:** Variant-dependent; catalogue entry is a generic game family, not a single publisher product
**Publisher:** Variant-dependent
**Category:** Tabletop; card-board; tile game
**Edition boundary:** Define the GameWave implementation as an original rules engine. Do not copy the proprietary UI, artwork or content of any particular mobile Dominoes app.

## Verified overview
A family of tile games played with rectangular dominoes bearing pip values. Players match an open end of the layout, draw or pass when unable to play depending on variant, and score by clearing a hand, blocking the game or reaching a target score. Rules vary substantially by region and table convention, so GameWave must expose the selected rule set before a match.

## Core gameplay loop
Create/join table → choose tile set, variant, player count, teams and target score → shuffle tiles face down → deal hands → determine opening player under selected rules → place matching tile or draw/pass → continue until a player goes out or the layout is blocked → calculate round points → advance match or declare winner.

## Verified systems and evidence limits
Common variants include Block, Draw and All Fives/Muggins; partner play is also common. MobilityWare's rules describe Draw and All Fives scoring, matching open ends, a boneyard, spinner behavior and victory conditions. The World Domino Federation source describes an international partnership format. Do not silently combine different rules; implement named profiles with configurable house rules.

## Official / primary references
- https://mobilityware.helpshift.com/hc/en/58-dominoes/faq/3806-basic-rules/

## Completion status
RESEARCHED_PARTIAL. This record is not a complete game specification. Exact release/build, exhaustive content catalogue, settings, accessibility, platform parity, full control map, media provenance, licensing and runtime QA remain open.
