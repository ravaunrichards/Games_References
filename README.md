# Games_References

A structured research and media-reference library for Gamewave's premium game development.

## Purpose
This repository records title-by-title references for gameplay systems, control schemes, configuration options, level and mission phases, visual presentation, animation, sound, platform support, and authorized development resources.

## Important rights rule
Commercial game screenshots, box art, character designs, cars, plants, zombies, maps, music, models, textures, animations, and source code remain the property of their respective owners unless a specific licence or written permission states otherwise. This repository therefore stores source URLs, descriptive research notes, and rights/asset manifests by default. It must not mirror or redistribute proprietary game files. Store a downloaded image or asset only when its exact source and licence explicitly allow the intended repository use. For publisher-owned media that is publicly viewable but not licensed for redistribution, link to the official media page and record the rights status instead.

## Repository structure
- `games/<game-slug>/` — one folder per distinct reference title.
- `games/<game-slug>/research/` — official sources, gameplay observations, and feature research.
- `games/<game-slug>/media/` — image/video reference register and download status.
- `games/<game-slug>/images/` — ordered image manifest by title screen, phase, character/vehicle/unit, environment and UI.
- `games/<game-slug>/phases/` — title-specific level, mission, match, campaign and progression index.
- `games/<game-slug>/assets/` — asset manifest, provenance, licence, and checksum tracking.
- `games/<game-slug>/controls/` — per-platform controls and configuration research.
- `games/<game-slug>/features/` — verified feature/mechanics matrix and Gamewave implementation mapping.
- `games/<game-slug>/rights/` — title-specific IP, licensing and redistribution review.
- `games/<game-slug>/features/` — menus, modes, phases, mechanics, progression, and UX references.
- `games/<game-slug>/rights/` — rights and redistribution decision.
- `catalog/REFERENCE_CATALOGUE.md` — full index by genre and franchise.
- `catalog/coverage.csv` — progress tracking for each title.
- `templates/` — reusable research and asset templates.

## Image and asset policy
A link to an official gallery is not permission to copy its images. Preserve original images only when the licence, press-kit terms, or written permission permits local redistribution and any required attribution is recorded. Otherwise keep an external reference link. Do not rip assets from installed games, extract game archives, bypass DRM, or scrape private/protected application data.

## Status meanings
- `UNRESEARCHED`: folder created; title-specific verification is pending.
- `SOURCES_FOUND`: at least one reliable source has been recorded.
- `RESEARCHED_PARTIAL`: some systems verified; further platform/phase coverage remains.
- `ASSET_RIGHTS_PENDING`: candidate media exists but redistribution permission is not established.
- `ASSET_APPROVED`: licence or written permission verified for the intended use.
- `COMPLETE`: required sources, controls, feature/phase research, media coverage, and rights records are complete.

A created folder is not evidence that research or asset acquisition is complete. Do not mark a title complete without source and rights evidence.

## First verified source examples
- Need for Speed: Most Wanted (2012 edition; EA page): https://www.ea.com/games/need-for-speed/need-for-speed-most-wanted
- Need for Speed: Heat (EA): https://www.ea.com/games/need-for-speed/need-for-speed-heat
- Need for Speed: Unbound (EA): https://www.ea.com/games/need-for-speed/need-for-speed-unbound
- Grand Theft Auto III (Rockstar): https://www.rockstargames.com/games/grandtheftauto3
- Grand Theft Auto: Vice City (Rockstar): https://www.rockstargames.com/games/vicecity
- Grand Theft Auto: San Andreas (Rockstar): https://www.rockstargames.com/games/sanandreas
- Grand Theft Auto: The Trilogy – The Definitive Edition (Rockstar): https://www.rockstargames.com/newswire/article/25ak3481oa1384/grand-theft-auto-the-trilogy-the-definitive-edition-now-available
- Plants vs. Zombies (EA): https://www.ea.com/games/plants-vs-zombies/plants-vs-zombies
- Plants vs. Zombies Garden Warfare 2 (EA): https://www.ea.com/games/plants-vs-zombies/plants-vs-zombies-garden-warfare-2

## Existing Gamewave titles observed in the source repository
- NeonDrift — Gamewave source path: `src/games/NeonDrift.tsx`
- OrbitBreaker — Gamewave source path: `src/games/OrbitBreaker.tsx`

These are Gamewave implementation references, not third-party commercial game assets.

## Research standard
For every title, investigate official pages, manuals/support pages, publisher/developer media pages, platform stores, permitted SDK documentation, and explicitly licensed asset sources. Record platform-specific controls, menus, settings, modes, missions/levels, characters/vehicles/units, progression, audio/visual effects, and representative phases. Separate verified facts from inference.