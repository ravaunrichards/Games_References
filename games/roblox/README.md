# Roblox (creation platform reference)

- **Reference ID:** `roblox`
- **Reference category:** open-world;mobile;platform
- **Research status:** `RESEARCHED_PARTIAL`
- **Research checked:** 2026-12-25
- **Media acquisition:** `EXTERNAL_REFERENCE_ONLY`
- **Asset rights:** `PENDING`

## Verified overview
Roblox is not a single game; it is a user-generated 3D experience platform and creator toolchain. Roblox's official developer documentation describes Roblox Studio for building, scripting, testing and publishing, an engine with physics and storage services, Open Cloud APIs, creator asset management, localization and dynamic multi-device delivery. This record is included as a technical reference for game creation, avatar persistence and experience delivery—not as a social-network design reference for GameWave.

## Verified gameplay / creation flow
1. Create a new experience/project in the creator toolchain.
2. Build 3D worlds, assets, gameplay logic and interactive systems in Studio.
3. Script and test experience behavior, physics and persistence.
4. Configure storage, localization, platform/client performance and assets.
5. Publish the experience and use development analytics/operations to update it.

## Verified systems
- Roblox Creator Hub defines Roblox as a platform for creating, testing, distributing and monetizing experiences and avatar items.
- Roblox Studio combines building, scripting, testing and publishing workflows.
- Roblox Engine includes physics simulation, standard primitives and data storage capabilities.
- Open Cloud exposes web APIs for creator tools and operations.
- Roblox documentation describes cross-device delivery, intelligent client streaming, localization and cloud asset management.
- Avatars persist across Roblox experiences by default; this is a platform-specific cross-experience identity design and is not a requirement for GameWave unless the user separately specifies one.
- Roblox's platform includes community and communication features; those are deliberately excluded from GameWave's product scope.

## Controls / input status
Roblox does not have one universal game control set: each user-created experience can define its own controls and UI. Document the Studio editor controls separately from in-experience player controls. For GameWave research, capture only platform/engine-level input abstractions: keyboard, mouse, controller, touch, device-safe UI, input contexts, remapping and accessibility; do not copy another experience's control layout.

## Official source register
- **Roblox Creator Hub — What is Roblox?** — https://create.roblox.com/docs/what-is-roblox
  - Type: Official developer documentation
  - Evidence: 3D creation platform for building, testing, distributing and monetizing experiences and avatar items.
- **Roblox Creator Hub — Platform overview** — https://create.roblox.com/docs/platform
  - Type: Official platform documentation
  - Evidence: Roblox Studio, Engine, Open Cloud, physics, storage, localization, asset management, device streaming and customizable avatars.
- **Roblox Creator Hub — Getting started** — https://create.roblox.com/docs/get-started/creating
  - Type: Official developer documentation
  - Evidence: Create account, Studio onboarding, experiences and creator workflow.

## GameWave implementation direction
Study the verified high-level patterns only. Build original GameWave game mechanics, worlds, characters, maps, touch controls, physics, network logic, UI, models, textures, audio and code. For Roblox, use only creation-platform and engine architecture observations; exclude its social/community and messaging features from GameWave. Do not copy proprietary character, map, weapon, world or platform assets without explicit commercial rights.

## Media / rights
The image manifest stores official external links only. No publisher/creator images, game packages, scripts, models, textures, audio or code were copied.
