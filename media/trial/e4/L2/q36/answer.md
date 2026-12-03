## Turn 1 final answer

Now I have all the data I need. Here is the performance analysis:

---

## Performance Analysis — FPS Bottleneck Rankings

### Constants (from `src/squad/squad.h`)

- `SQUAD_COLUMNS = 7`, `SQUAD_ROWS = 3`
- `SQUAD_SOLDIERS = 21` per squad
- `SQUADS_PER_TEAM = 8`
- `TEAM_COUNT = 2`
- **`MAX_SOLDIERS = 336`** (2 × 8 × 21)
- **`MAX_SQUADS = 16`** (2 × 8)

### Full Render Pipeline per Frame

`render_frame()` (line 131-334) calls:
1. `frame_build()` — builds all instances
2. Shadow pass (soldier mesh batch 1)
3. Scene pass (soldier + arrows + open + blood + markers + outlines + ground + wireframe debug)
4. Post pass (fullscreen quad)
5. UI pass

---

### Rank 1: `soldiers_test()` — **O(N²) volume-vs-soldier check**
**File:** `src/soldier/soldiers.c:109-133`

```c
for (uint32_t i = 0; i < world->soldier_count * ABILITY_SLOTS; i++) {   // up to 336
    if (!volume_live(volume, world->tick)) { continue; }
    for (uint32_t j = 0; j < world->soldier_count; j++) {               // up to 336
        // hash_bytes(), soldier_down(), soldier_reeling(), volume_inside(), volume_check()
    }
}
```

**Worst case:** 336 soldiers × 336 soldiers = **112,896 iterations per tick**, each doing:
- `soldier_down()`: trivial (one field check)
- `soldier_reeling()`: reads 2 fields
- `volume_inside()`: **`HMM_LenV2()` (sqrt!) + dot product + angle check**
- `volume_check()`: bitwise ops
- `hash_bytes()`: **full 3-byte integer hash** (from `hash.c`) — this is called on every soldier-vol pair in range!

**Impact:** Called every combat tick (every `TICK_SECONDS`). With 336 soldiers fully engaged, this is the #1 CPU bottleneck. The volume check loop also calls `hash_bytes()` per hit check.

### Rank 2: `soldier_step()` — **O(N) per soldier with O(N) sight search**
**File:** `src/soldier/soldier.c:186-232`

Each soldier does:
- `soldier_reeling()`: trivial
- `soldier_animate()`: anim clock + blend check
- `soldier_fall()` if down: trivial
- `soldier_look()`: calls **`soldier_sight()`** which is **O(M)** where M = `world->soldier_count`

```c
static HMM_Vec2 soldier_sight(const Soldier* soldier, const World* world) {
    for (uint32_t i = 0; i < world->soldier_count; i++) {   // 336 max
        // HMM_LenSqrV2(), HMM_DotV2() — sqrt-free but still N iterations
    }
}
```

**Worst case:** 336 soldiers × 336 sight check = **112,896 dot/len operations** per tick.

Also: `soldier_steer()` per soldier (HMM_LenV3 + cross-product rotation + lerp).

### Rank 3: `world_advance()` — **O(S²) squad engagement**
**File:** `src/game/world.c:121-163`

```c
for each squad i (up to 16):
    for each enemy squad j (up to 16):
        Squad trial = *squad;          // struct copy
        squad_engage(&trial, &world->rules, other, centroid);  // deep
        HMM_LenV3(HMM_SubV3(trial.pos, squad->pos));          // sqrt!
```

16 × 15 = 240 iterations of `squad_engage()` — less severe due to low count, but each involves significant computation.

### Rank 4: `soldier_render_soldiers()` — **O(N) instance building**
**File:** `src/soldier/soldier_render.c:154-227`

Per soldier:
- `gore_render_hit_burst()` if spray_on: adds to `frame->bursts` (pushes to a dynamic array)
- `soldier_render_at()`: lerp (cheap)
- `soldier_render_rot()`: interp (cheap)
- `soldier_render_flash()`: reads state (cheap)
- `soldier_render_clip_pose()`: **`HMM_MIN(floorf(frame) * clip.fps)`** — anim lookup
- `soldier_render_pose()`: calls `soldier_render_clip_pose()` + blend
- `soldier_render_sink()`: frame math
- **Morph loop:** `for (uint32_t morph = 0; morph < MORPH_COUNT; morph++)` — writes 4 fields
- `soldier_render_dropping()` check

336 soldiers × ~10 ops each = ~3,360 ops per frame. Minor compared to #1-#2 but adds up.

### Rank 5: `frame_build()` — **render setup overhead**
**File:** `src/rendering/frame.c:30-67`

Sequential calls (each iterating independently):
- `ground_render_floor(frame)`
- `soldier_render_soldiers(frame, state, picked_soldier)` — see #4
- `gore_render_stains(frame, state)`
- `squad_render_slot_markers(...)`
- `squad_render_outlines(...)`
- `deployment_render_invalid_markers(...)`
- `ground_render_grid(...)`
- `debug_render_lines(...)`
- `arrow_render_arrows(...)`
- `soldier_render_shadows(...)`

All these build up `frame->instances[]`. The total instance count: `FIRST_SOLDIER_INSTANCE + counts->soldiers + counts->open + counts->soldier_shadows + markers + arrows + ground tiles`.

At MAX: 336 soldiers + 672 open + 336 shadows + ~100 markers + arrows + ground = potentially **1,800+ instances** per frame.

### Rank 6: GPU — **shadow pass + double soldier draw**
**File:** `src/rendering/render.c:222-236`

Two full soldier passes (shadow + scene), plus open pipeline, plus blood, markers, outlines, ground. The shadow pass alone is a full soldier draw. Blood is per-burst (up to 8×336).

---

## Summary Table

| Rank | Code | Complexity | Max Operations/Tick | Cost |
|------|------|-----------|-------------------|------|
| **1** | `soldiers_test()` | O(Soldiers²) | ~113K (volume hits + hash_bytes + sqrt) | **HIGH** — every tick, heavy hashing + sqrt |
| **2** | `soldier_sight()` (inside `soldier_step()`) | O(Soldiers²) | ~113K (dot + lenSq) | **HIGH** — every soldier, every tick |
| **3** | `world_advance()` | O(Squads²) | ~240 (struct copy + len + engage) | **MEDIUM** — low count but expensive per iter |
| **4** | `soldier_render_soldiers()` | O(Soldiers) | ~3.4K | **LOW** — per-frame, cheap per-soldier |
| **5** | `frame_build()` setup | O(Ground + Markers + Arrows) | ~1K | **LOW** — constant-ish |
| **6** | GPU passes | 2-4 full meshes + UI | ~3-5 draw calls each | **VARIABLE** — GPU-bound, likely fine |

## Top Fix Targets

1. **`soldiers_test()`** — Replace O(N²) brute-force with spatial hashing/grid. The inner loop iterates ALL soldiers for EVERY live volume. A spatial grid (even a simple 1D bucketing by X coordinate) would reduce this to O(N log N) or O(N).

2. **`soldier_sight()`** — Replace O(N) per-soldier with spatial queries. Only need to find the nearest enemy within field-of-view. Spatial grid or k-d tree.

3. **`hash_bytes()` in hit path** — Called per potential hit pair. If volumes are spatially bounded (they are), the hash call is waste when most soldiers are far outside the volume. Spatial indexing avoids both the hash and the volume_inside() call.

## Turn 2 final answer

Now update `world.c` to match:



