## Turn 1 final answer

I couldn't run or profile anything: there's no shell in this session. The ranking below comes from reading the code and counting operations, so the order is an estimate, not a measurement. The one exception is #1, where the build flags are plain in `build.sh`.

## Ranking

| # | Contributor | Where | Scales with |
|---|---|---|---|
| 1 | Every shipped build is unoptimized | `build.sh:40`, `:461`, `:481`, `:541-543`, `publish.sh:9` | everything CPU-side, constant multiplier |
| 2 | O(N²) soldier simulation, up to 5 ticks per frame | `soldiers.c`, `soldier.c`, `state.c:141` | soldier count and combat |
| 3 | Full stain-texture pass and upload every frame | `gore_render.c:106-120`, `render.c:209` | fixed, grows with pools |
| 4 | Whole HUD rebuilt every frame, plus portrait pass | `card_hud.c`, `render_portraits.c:63` | squad count |
| 5 | Verbose SDL event logging in interactive runs | `main.c:76-77` | mouse movement and drags |
| 6 | GPU: fog and noise fragment cost, blur, shadow and skinning | `scene.glsl`, `post.glsl`, `common.glsl` | resolution and soldier count |

### 1. Unoptimized builds
- `FLAGS` is `-O0 -g3`, and `build()` uses it for the mac, linux, win and web targets. Only `test_scenario` gets `-O2` (`build.sh:597`).
- `assert` is live because `NDEBUG` is never set.
- The mac build also links `-fsanitize=address,undefined`.
- The web build adds `-sASSERTIONS=2 -sSAFE_HEAP=1 -sSTACK_OVERFLOW_CHECK=2`, and `publish.sh` ships exactly that.
- At `-O0`, every `HMM_*` call is a real function call. The correctly-rounded `cr_atan2f`, `cr_exp2f`, `cr_sinf` and `cr_cosf` run unoptimized too.
- This multiplies every cost below, so it outranks all of them.

### 2. Simulation, up to 336 soldiers at 20 Hz
- **`soldiers_rub` (`soldiers.c:169`):** about 56k pair checks per tick, each with a `sqrt` through several unoptimized calls. It runs every tick, in deployment as well.
- **`soldier_sight` (`soldier.c:146`):** each living soldier scans all soldiers every tick via `soldier_look`, about 113k iterations per tick.
- **`soldiers_test` (`soldiers.c:109`):** live volumes × all soldiers, so it only runs hot in combat.
- **Volley hitch (`soldiers.c:65`):** `while (!soldiers_clear(...))` is an O(N) scan repeated as the aim point steps past friendly soldiers. Up to 168 archers fire in the same tick, so volleys hitch once per measure.
- **Tick catch-up (`state.c:141`):** `while (since_tick >= TICK_SECONDS)` allows up to 5 ticks per frame, since `MAX_FRAME_SECONDS` is 0.25. A slow frame runs more ticks, which makes the next frame slower. This is why "bad, then worse" is most visible in combat.

### 3. Stains
- `gore_render_stains` walks all 65,536 texels every frame. It calls `frame_sink` for each stained one and writes a 256 KB `Frame.stains`.
- `render.c:209` then re-uploads those 256 KB every frame.
- The cost grows as pools accumulate during combat. It would be nearly free if it only ran when stains change or sink in time.

### 4. HUD
- `card_hud_cards` rebuilds a Clay tree for each of up to 16 squads every frame, near the 1024-element cap (`ui.c:10`).
- Each element converts a color from OKLCH to linear, and each text element is re-shaped and re-measured, with no cache in `text.c`.
- `render_portraits_draw` renders 6 offscreen soldier meshes every frame, even though they never change.

### 5. Event logging
- `SDL_HINT_EVENT_LOGGING=1` plus `SDL_LOG_PRIORITY_VERBOSE` is set whenever the game isn't launched with test-screen arguments.
- Every mouse-motion event writes a log line, so it hurts while dragging or issuing orders.
- It's a one-line fix, so it's worth doing early despite the low rank.

### 6. GPU, likely secondary unless you're GPU-bound
- `mesh_fs` runs on the full-screen floor with two `fbm` calls for fog, and a third in wet pools. `fbm` is 4 octaves of value noise.
- The post pass runs a 24-tap blur outside the focus band at full resolution.
- The soldier vertex shader does about 30 `texelFetch` calls per vertex, and the arm parts redo the torso pose. It runs three times per frame: the 2048² shadow pass, the scene pass, and the open pass for severed bodies.
- Blood draws up to `bursts × 56 × 6` vertices. Corpse sprays emit 4 pulses per corpse for 100 ticks, so late-combat burst counts are high.

## Next steps
- **Highest value:** add an `-O2` profile with no sanitizers, no `ASSERTIONS`/`SAFE_HEAP`, and `NDEBUG`. Keep the debug profile for `test_screen` and `test_unit`.
- **Then:** cut the sim's O(N²) loops down to per-squad or spatial-grid loops, cap the catch-up ticks per frame, and bound the `soldiers_aim` loop.
- **Last:** dirty-flag the stain upload, cache the portraits, and drop the verbose logging.

I haven't changed any code. Do you want me to start with the build flags?

## Turn 2 final answer

I changed the build flags in `build.sh` so the builds you play are optimized. I haven't run any build or test, since this session has no shell, so none of it is verified.

**What changed**
- **Release flags:** `RELEASE_FLAGS` is `-O2 -g -DNDEBUG` with the same warning and `-ffp-contract=off` flags as before.
- **Where they apply:** `BUILD_FLAGS` defaults to the release flags. `build()` uses it for mac, linux, win, winarm and web.
- **`-DNDEBUG`:** this also turns off sokol_gfx's built-in validation, which otherwise checks every bind and draw call. It is probably a noticeable part of the win.
- **mac:** the sanitizers (`-fsanitize=address,undefined`) are gone from `mac`.
- **web:** it now links with `-O2`. I removed `-sASSERTIONS=2`, `-sSAFE_HEAP=1` and `-sSTACK_OVERFLOW_CHECK=2`. `publish.sh` ships this build.
- **New `mac_debug` target:** it is the old unoptimized, sanitized mac build, with its own output and object folders so it can coexist with release.
  - `test_screen` now builds and runs `build/out/mac_debug/game`.
  - Screenshots keep the old flags and the Metal validation layers.
  - `compile_commands` also scans `build/obj/mac_debug`.
- **test_unit:** it still uses `-O0` and sanitizers, so the native vs wasm state-hash comparison is untouched.

**Risks**
- **`-Werror` under `-O2 -DNDEBUG`:** an unused-variable warning would now fail the build. I checked the `assert` sites and none looks like it would.
- **Moved binary:** the mac debug binary is now `build/out/mac_debug/game`. I found no other script that references the old path.
- **Not changed:** SDL is still built RelWithDebInfo with assertions enabled (`SDL_ASSERTIONS=enabled`), and `-ffp-contract=off` is kept.

Run `./build.sh mac test_unit` to check it. That builds the release mac binary and confirms test_unit still passes. After that, `./build.sh test_screen` builds the debug mac binary and confirms the screenshots are unchanged.

