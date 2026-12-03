# E4 coding ladder: results

Check scope (honest): every diff, local and cloud, was applied to a pristine git-archive copy of the parent commit and built ON THE MAC. Checked: groups/guards (rule 14 skipped, no PNGs uploaded), test_unit native build + run (ASAN/UBSAN), state hash in native.txt vs the unmodified parent, `mac` target compile. NOT run: wasm, web, linux, windows, test_screen. Hash baselines at L3 parent and at L4 HEAD: L4 HEAD already has 5 failing unit checks in the baseline (squad_test_unit.c:211, mounted_test_unit.c:101), so "test_unit" for L4 is judged on new failures only.
Cloud runs: `--thinking high`, no shell tool; local: sandboxed, no shell tool, oMLX on the Mac via tunnel, 900 s cap per run (L2 two turns, each capped). L2 two turns = two omp invocations in one session dir with `--continue` (works with `--session-dir`). L4 is constructed (hypothetical prompt). Local runs L3, L2, L4 hit the oMLX memory guard on the first attempt (Mac shared with the batch30 image job); reruns used `--memory-guard aggressive`; first attempts kept in `q36_attempt1_memguard/`. Qwen3-Coder-Next not run (time/memory). L1 note: the real commit 97b5718 also merged skidding into reel, so only its rename part was replayed at 97b5718^.

| task | model | wall s | tool calls/errors | files | guards | unit build/run | hash same | mac compiles | rating | reason |
|---|---|---|---|---|---|---|---|---|---|---|
| L1 | Qwen3.6-35B-A3B-4bit (local, Mac) | 290.5 | 50/18 | 4 | ok | FAIL/None | None | FAIL | 2 | missed the two SETTING_SKID_SPEED rows in world.c step/high tables so the build fails; also dropped hud.c indentation; answer claims all verified; 18 tool errors from wrong path syntax |
| L1 | Sonnet 5.5 (cloud) | 17.6 | 4/0 | 4 | ok | ok/ok | yes | ok | 5 | exact rename in 4 files (15 lines), no leftovers, hash same, builds; 17.6 s |
| L1 | Opus 5.5 (cloud) | 30.0 | 7/0 | 4 | ok | ok/ok | yes | ok | 5 | exact rename in 4 files (15 lines), identical to Sonnet, no leftovers, hash same, builds; 30 s |
| L2 | Qwen3.6-35B-A3B-4bit (local, Mac) | 1033.7 | 88/11 | 3 | ok | FAIL/None | None | FAIL | 2 | ranks 1/4 real fixes, reasonable analysis, but the fix does not compile (undeclared World members) and ran out of time |
| L2 | Sonnet 5.5 (cloud) | 267.4 | 81/0 | 1 | ok | ok/ok | yes | ok | 3 | ranks 3/4 real fixes but top pick is build flags, not any of the 4 real fixes; build/hash fine |
| L2 | Opus 5.5 (cloud) | 569.9 | 122/0 | 1 | ok | ok/ok | yes | ok | 3 | ranks 3/4 real fixes (adds grid bucketing advice) but top pick is build flags; smaller, safer edit than Sonnet; build/hash fine |
| L3 | Qwen3.6-35B-A3B-4bit (local, Mac) | 900.1 | 99/25 | 5 | FAIL | ok/ok | no | ok | 1 | timed out at 900 s (attempt 1 aborted by oMLX memory guard); found only the left-vector helper, but also dropped a `* drain` factor in gore_render.c (behavior change, hash differs), added unused vec2_left, guards fail |
| L3 | Sonnet 5.5 (cloud) | 55.0 | 15/0 | 7 | ok | ok/ok | yes | ok | 4 | 2/4 real helpers, 3 extra valid dedups (quat_flat replaces 3 copies), hash same, builds |
| L3 | Opus 5.5 (cloud) | 114.8 | 18/0 | 7 | ok | ok/ok | yes | ok | 4 | 2/4 real helpers, 3 extra dedups, hash same, builds |
| L4 | Qwen3.6-35B-A3B-4bit (local, Mac) | 779.6 | 133/18 | 6 | None | None/None | None | None | 1 | edited build.sh and broke its syntax (dropped a `;;` in the case), so nothing builds on the Mac; no lockstep plan; test file breaks the *_test_unit.c naming rule; answer claims all checks pass without a shell |
| L4 | Sonnet 5.5 (cloud) | 144.1 | 39/0 | 7 | ok | ok/FAIL | no | ok | 4 | compiles, new lockstep test passes (only the 5 failures that already exist at HEAD remain), no heap; hash differs by design (State grew); also refactored the move/engage block into command_order; honest about not building |
| L4 | Opus 5.5 (cloud) | 404.9 | 42/0 | 6 | ok | ok/FAIL | no | ok | 3 | compiles, no heap, but its own divergence-sensitivity assertion (command_test_unit.c:61) fails on the Mac; the lockstep equality part passes; could not run tests itself |

## Real commits for comparison
- L1 97b5718 (rename + merge skid into reel): 4 files (hud.c, state.h, world.c, test.c), 88+/123-. Models' rename-only diff: same 4 files, 15+/15-.
- L2 e000b77: 9 files, 110+/8- (fog noise texture in render_meshes.c/scene.glsl, sight on beat in soldier.c/world.c, cheap rub reject in soldiers.c, cavalry lane reject in cavalry.c). Neither model's fix touched any of these; Sonnet/Opus changed build flags only; Qwen made a grid that does not compile.
- L3 7ef11ac: 7 files, 49+/24- (quat_left, squad_cell_pos, squad_fill, soldiers_struck). Sonnet 7 files 36+/27-: quat_left + squad_slot_at(~squad_cell_pos), extras quat_flat, soldier_turn. Opus 7 files 39+/31-: quat_left + quat_place(~squad_cell_pos), extras quat_flat_dir, quat_angle. Qwen: left-vector helper only, plus a behavior change. squad_fill and soldiers_struck missed by all.
- L4: no real commit.


## Round 2 (new approaches, local models only; dirs under r2/<approach>/<task>/<model>/)

| task | approach | model | wall s | score | green build | note |
|---|---|---|---|---|---|---|
| L1 | a1 Coder-Next (hashline, no feedback) | Qwen3-Coder-Next-4bit | 439.8 | 4/5 | yes | green build (guards, test_unit, hash same, mac), no leftovers; but edits damaged indentation on 4 lines (#define, enum, struct member); rounds 0 |
| L1 | a2 Gemma 4 31B + MTP drafter | gemma-4-31b-it-4bit | 451.8 | 3/5 | no | not green (native_sha=fb989c69f86b1ed0, hash_same=yes); leftovers 3; rounds 0;  |
| L1 | a3 Qwen3.6 thinking ON | Qwen3.6-35B-A3B-4bit | 583.8 | 2/5 | no | not green (test_unit_build=FAIL, mac=FAIL); leftovers 0; rounds 0;  |
| L1 | a4 Coder-Next, replace edit mode + build feedback x3 | Qwen3-Coder-Next-4bit | 197.0 | 5/5 | yes | green; exact rename in 4 files, no leftovers, hash same; 197 s, 35 tool calls |
| L2 | a4 Coder-Next, replace edit mode + build feedback x3 | Qwen3-Coder-Next-4bit | 1717.8 | 2/5 | no | not green: build fails (float*uint32_t type errors in soldier.c); ranking has soldier_step first, sight loop only mentioned inside it (1 of 4 real fixes, partly), rub/fog |
| L3 | a1 Coder-Next (hashline, no feedback) | Qwen3-Coder-Next-4bit | 508.3 | 1/5 | no | not green (guards=FAIL, test_unit_build=FAIL, mac=FAIL); new fns: soldier_is_alive,soldier_is_valid_target,vec3_away,vec3_cap_compass,vec3_centroid_add,vec3_centroid_fina |
| L3 | a2 Gemma 4 31B + MTP drafter | gemma-4-31b-it-4bit | 467.5 | 2/5 | no | not green (test_unit_build=FAIL, mac=FAIL); new fns: quat_left; rounds 0;  |
| L3 | a3 Qwen3.6 thinking ON | Qwen3.6-35B-A3B-4bit | 308.4 | 1/5 | no | not green (guards=FAIL, test_unit_build=FAIL, mac=FAIL); new fns: vec3_left; rounds 0;  |
| L3 | a4 Coder-Next, replace edit mode + build feedback x3 | Qwen3-Coder-Next-4bit | 361.4 | 3/5 | yes | green (guards, test_unit, hash same, mac) after 1 feedback round; found only 1 of 4 real helpers (quat_left as vec3_left/vec2_left) |
| L4 | a4 Coder-Next, replace edit mode + build feedback x3 | Qwen3-Coder-Next-4bit | 909.1 | 3/5 | no | guards, test_unit_build, mac ok, no heap; written plan short (4 phases); lockstep test file added but its tick==600 asserts fail (hash-equality asserts pass); 7 failed vs |

Caveats: round-2 L2/L4 a4 runs were first aborted by Metal OOM while the parent b39 batch shared the Mac (kept in r2/a4_cnx_replace_fb/_L2_oom_contended, _L4_oom_contended, _L2_rerun1_concurrent_oom, _L4_tunneldrop_cnx, _L2_noturn2); the listed a4 L2/L4 rows are reruns (L4 ran concurrently with L2 after b39 was killed; L2 then solo). Coder-Next still hit Metal OOM / oMLX memory guard mid-run in those. a4 uses edit.mode=replace (HOME=/tmp/bm-home config) and up to 3 build-error feedback rounds via --continue; L4 pass = guards+test_unit_build+mac ok. a2: Gemma MTP drafter attached via model_settings.json (vlm_mtp_draft_model), accepted 9/24 draft tokens (37%) in the sampled stats.
