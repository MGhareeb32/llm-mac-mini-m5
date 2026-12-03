## Turn 1 final answer

I couldn't run a profiler or build anything here (no shell), so this ranking comes from reading the code and counting operations. The order of #2–#4 is an estimate and needs a profile to confirm.

## Ranking

**1. Every build is a debug build, and so is the one on itch**
- `build.sh:40` sets `FLAGS=(-std=c11 -O0 -g3 ...)` for every target, including sokol, clay and cgltf through `third.c`.
- The mac build (`build.sh:481`) adds `-fsanitize=address,undefined`.
- The web build (`build.sh:541`) adds `-sASSERTIONS=2 -sSAFE_HEAP=1 -sSTACK_OVERFLOW_CHECK=2 --profiling-funcs`. `publish.sh` runs `./build.sh web` and pushes that to itch.
- At `-O0`, every `HMM_AddV3`/`HMM_LenV3` is a real function call that copies structs, and nearly all the game's math goes through HMM. `SAFE_HEAP` adds a check to every wasm load and store.
- This multiplies the cost of everything below it, likely by several times. Typical overhead for these settings; not measured here.

**2. Simulation loops that compare every soldier with every other, every tick** (`world_step`, 20 Hz)
```
N = MAX_SOLDIERS = 2 teams · 8 squads · 21 = 336
soldier_sight   (soldier_look, every soldier, both phases)  N²       = 112,896
soldiers_rub    (pairwise push, both phases)                N(N−1)/2 =  56,280
soldiers_test   (combat: live volumes × bodies)             L·N      ≤ 112,896
soldiers_aim    (volley ticks: soldiers_mark + soldiers_clear loop)   archers·(1+k)·N
squad_locked ×2 per soldier                                 2·N·21   ≈  14,000
```
- Ticks run at 20 Hz and frames at 60, so roughly every third frame pays for a whole tick. That shows up as stutter rather than a steady low fps.
- `MAX_FRAME_SECONDS 0.25` allows up to 0.25/0.05 = 5 ticks in one frame, so a slow frame triggers more ticks and gets slower still.
- Only combat adds `soldiers_test` and `soldiers_aim`. When moving squads meet, `soldiers_rub` takes its more expensive `pen > 0` branch.

**3. Ground stains rebuilt and uploaded every frame** (`gore_render_stains`, `render.c:209`)
```
STAIN_CELLS² = 256² = 65,536 cells/frame, frame_sink() on every stained cell
256 KiB written to frame->stains + 256 KiB sg_write_image_transient, every frame
```
- This happens even when no new blood has landed. The CPU cost grows as more ground gets stained during combat.

**4. HUD layout every frame** (`render_hud_layout` → Clay)
- Clay is compiled at `-O0` (plus the sanitizers on mac). The squad cards (`card_hud_cards`, up to 16 squads, with `snprintf`) are laid out from scratch every frame.
- Opening the console adds the large panel and also turns on the collision view by default (`CONSOLE_VIEWS_START = 1u << VIEW_COLLISION`). That adds `debug_render_lines` and extra wire and fill draw passes.

**5. Blood bursts** (combat only, grows with the number of dead)
```
vertices/frame = bursts · 6 · BLOOD_DROPS = bursts · 336     (MAX_BURSTS = 8·336 = 2688 → ≤ 903k)
each dead soldier: SPRAY_PULSES = 4 bursts for GUSH_TICKS + DRAIN_TICKS = 100 ticks (5 s)
```
- Drops that aren't shown are collapsed to zero size in the vertex shader, but their vertices are still processed. Drawing them is alpha-blended with `discard`.

**6. Stuck arrows** (`arrow_render_arrows`)
- Up to `MAX_ARROWS = 2048` instances per frame. Each one recomputes 2× `HMM_ATan2F`, 2× `HMM_QFromAxisAngle_RH` and 1× `HMM_MulQ`, even though a stuck arrow never moves.
- The count only grows during a fight, so fps gets worse the longer the fight lasts.

**7. Per-pixel GPU cost at retina resolution** (the same in every phase)
- The scene target is full pixel size. The floor quad covers the whole screen, and each pixel runs fog (2× `fbm` = 8 `value_noise` calls), a shadow-map comparison and a stain-texture read, plus another `fbm` on wet pixels.
- Tilt-shift is on by default and takes 24 extra blur taps (25 reads), with `cos`/`sin` each, in the top and bottom bands, which is about a third of the screen:
```
radius = 9pt·density · smoothstep(0.3, 0.7, |y − 0.5|)  ≥ 0.5 when |y − 0.5| ≳ 0.33
```
- This mainly matters on web or integrated GPUs.

**8. Minor**
- `render_portraits_draw` redraws 6 static portraits in their own pass every frame.
- The 2048² shadow pass.
- Interactive runs set `SDL_LOG_PRIORITY_VERBOSE` and `SDL_HINT_EVENT_LOGGING "1"`, which logs every key and button event but not mouse motion.

**Ruled out:** `state_hash` and `frame_hash` are never called at runtime. Outline and debug-box meshes are cached after first use. Hover picking (`soldier_under`) is one pass over the soldiers per frame.

## Suggested order of fixes
1. **Add a release build** with `-O2`, no sanitizers, and on web no `SAFE_HEAP`/`ASSERTIONS`. Profile that build first (Instruments Time Profiler on mac, the Chrome Performance panel on web), since #1 hides the real ranking of everything else.
2. **Bucket soldiers by position** (a grid of cells at least `2·SOLDIER_RADIUS` wide, rebuilt once per tick from `pos`) so `soldiers_rub`, `soldier_sight` and `soldiers_test` only check nearby soldiers. Rough cost: N·k, with k neighbours, instead of N².
3. **Skip stain work when nothing changed.** Only rebuild and upload stains on ticks when `gore_stain` ran, or move the sinking into the shader so the texture rarely needs re-uploading.
4. **Store stuck-arrow rotations.** Compute the rotation in `arrow_stick` and keep it with the arrow, instead of recomputing it every frame.
5. **Shrink the blood draw.** Draw only the drops that are actually shown instead of a fixed 56 per burst.

Say which ones you want and I'll make the changes. #1 is a `build.sh` change, and I'd start there.

## Turn 2 final answer

I changed the build flags in `build.sh`, but nothing has been built or tested: there's no shell here, so the fps gain and the screen results are unconfirmed.

**What changed**
- **Game builds (mac, linux, win, winarm, web)** are now compiled with `-O2` instead of `-O0`. They keep `-g3` and `-ffp-contract=off`. The `-O0` came out of the shared `FLAGS` and went into the `build()` compile line as `-O2`.
- **Web**: the link step drops `-sASSERTIONS=2 -sSAFE_HEAP=1 -sSTACK_OVERFLOW_CHECK=2` and adds `-O2`. It keeps `--profiling-funcs`, so browser profiles still show function names. `publish.sh` runs `./build.sh web`, so the itch build gets this with no change to `publish.sh`.
- **Unit tests** (`test_unit_native`, `test_unit_wasm`) now set `-O0` themselves and keep their sanitizers. The state hash in `build/test_unit/native.txt` and the native-vs-wasm comparison work the same as before.
- **`test_scenario`** was already `-O2` and is unchanged.

**Tradeoffs**
- **Mac still runs AddressSanitizer and UBSan.** `test_screen` runs the mac binary, and it's the only memory checking on the rendering, HUD and UI code. That makes a local mac build roughly 2× slower than a clean release. Web and itch have no sanitizers at all.
- **No separate release build.** Object files are cached in `build/obj/<target>/` and only rebuilt when sources or `build.sh` change, not when flags change. A release mode next to the dev build would need its own object and output folders, plus changes to `serve` and `test_screen`. I avoided that; ask if you want a sanitizer-free mac build.
- **Web loses `SAFE_HEAP`.** Memory errors in web-only code (`gpu_gl.c`, the emscripten paths) are no longer checked. Shared code is still covered by the mac and unit-test sanitizers.

**Risks**
- **Screens may change slightly.** With `-ffp-contract=off` and no fast-math, `-O2` should give the same float results. But the compiler can work out some math-library calls at compile time, which could shift a few values by the smallest step and change pixels.
- **New warnings at `-O2`.** Clang could raise warnings it didn't at `-O0`, and `-Werror` would fail the build. I think this is unlikely.

**To check it**
- Run `./build.sh`. It rebuilds everything, since `build.sh` changed, then runs `test_unit`, `test_screen` and `serve`.
- `test_screen` should report `0/N failed`.
- `native.txt` should be unchanged.
- For speed, compare the HUD fps before and after on the getbb link during a fight.

