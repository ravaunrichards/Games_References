# Gamewave Asset Acquisition and Verification Pipeline

## Statuses
DISCOVERED -> LICENCE_REVIEW -> APPROVED -> ACQUIRED -> HASHED -> IMPORTED -> OPTIMIZED -> IN_GAME_VALIDATED -> RELEASED

Reject any asset whose provenance or commercial rights cannot be verified.

## Per-title asset groups
- Environment: terrain, vegetation, skies/HDRIs, weather, water, buildings, roads, interiors and props.
- Characters/creatures: original or licensed models, rigs, skeletons, facial rigs, clothing and animation sets.
- Vehicles: original/unbranded or licensed models, wheels, tyres, suspension, interiors, sound and damage components.
- Gameplay: weapons/equipment/interactive props, collision meshes, physics materials, VFX and decals.
- UI: original Gamewave menus, HUD, inventory, settings, icons and accessibility controls.
- Audio: properly licensed ambience, Foley, dialogue, music and effects.
- Cinematics: original/licensed characters, environments, motion capture and audio.

## Import and quality checks
1. Verify archive integrity and scan for malware.
2. Record source and exact licence.
3. Compute SHA-256 and preserve original filename.
4. Inspect scale, topology, UVs, normals, materials, rig and animation.
5. Convert to supported engine formats without destroying source provenance.
6. Generate LODs, collision proxies, texture mipmaps and compressed runtime variants.
7. Validate frame time, memory, draw calls, shader cost and streaming.
8. Test on target browser/mobile/desktop devices.
9. Verify that asset use is inside the permitted product context.
10. Store a final evidence record and reviewer approval.

## Commercial game reference handling
Publisher pages, trailers, manuals and galleries can be used as external research references. They are not automatically licences to reproduce or redistribute the underlying game content. Gamewave must implement original game systems and art or obtain written commercial licences for the exact copied content.
