const study = {"models":[{"id":"q36","where":"local","label":"Qwen3.6 35B"},{"id":"cnx","where":"local","label":"Coder-Next"},{"id":"q38","where":"local","label":"Qwen3.8 27B"},{"id":"q38-8","where":"local","label":"Qwen3.8 27B 8b"},{"id":"g31","where":"local","label":"Gemma 31B"},{"id":"g31-mtp","where":"local","label":"Gemma 31B+MTP"},{"id":"g26","where":"local","label":"Gemma 26B"},{"id":"ink","where":"local","label":"Inkling Mini"},{"id":"klein","where":"local","label":"Klein 4B"},{"id":"zimg","where":"local","label":"Z-Image"},{"id":"qimg","where":"local","label":"Qwen-Image"},{"id":"qimg-edit","where":"local","label":"Qwen-Image-Edit"},{"id":"hy3d","where":"local","label":"Hunyuan3D mini"},{"id":"hy3d21","where":"local","label":"Hunyuan3D 2.1"},{"id":"sa3","where":"local","label":"Stable Audio"},{"id":"ltx","where":"local","label":"LTX 2.3"},{"id":"wan","where":"local","label":"Wan 2.2"},{"id":"rembg","where":"local","label":"rembg"},{"id":"haiku","where":"cloud","label":"Haiku"},{"id":"sonnet","where":"cloud","label":"Sonnet"},{"id":"opus","where":"cloud","label":"Opus"},{"id":"gptimg","where":"cloud","label":"gpt-image-2"},{"id":"hf-rmbg","where":"hosted","label":"BRIA hosted"},{"id":"hf-hy3d","where":"hosted","label":"Hunyuan3D hosted"},{"id":"hf-sa3","where":"hosted","label":"Stable Audio hosted"},{"id":"hf-ltx","where":"hosted","label":"LTX hosted"},{"id":"hf-wan","where":"hosted","label":"Wan hosted"}],"machines":{"machines":[{"id":"mini16","decode_x":"1","prefill_x":"1"},{"id":"mini20","decode_x":"1","prefill_x":"1.25"},{"id":"studio","decode_x":"1.4-2","prefill_x":"2.5"},{"id":"m6","decode_x":"0.55-0.7","prefill_x":"0.75"}],"scaled":[{"model":"q36","workload":"Qwen3.6 MoE decode (tok/s)","m6":"0.70x = 59","mini16":"84","mini20":"84","studio":"1.36x = 114"},{"model":"g31","workload":"Gemma 31B dense decode (tok/s)","m6":"0.56x = 8.3","mini16":"14.9","mini20":"14.9","studio":"1.95x = 29"},{"model":"q36","workload":"Qwen3.6 prefill (tok/s)","m6":"0.75x = 1,585","mini16":"2,113","mini20":"1.25x = 2,641","studio":"2.5x = 5,283"},{"model":"ltx","workload":"LTX 5 s clip (s)","m6":"1.33x = 105","mini16":"79","mini20":"0.8x = 63","studio":"0.4x = 32"}]},"areas":[{"id":"gameplay","title":"Gameplay code","verdict":"split","conclusion":"Local ties cloud on one-file edits; repo-wide agent edits stay cloud.","tasks":[{"id":"p3-ring","title":"P3 C99 ring buffer from spec","experiment":"Write a C99 ring buffer from a spec; pass = cc -std=c99 -Wall -Werror plus its own asserts, run locally.","local":{"model":"q36","score":"5/5"},"cloud":{"model":"haiku","score":"5/5"},"winner":"tie","why":"both pass the check at similar wall time; local passes 3 of 5 reruns, cloud 1 of 1","attempts":[{"model":"q36","score":"5/5","setup":"mlx-vlm, no-think, T0.2, max 1500 tok","result":"cc -Werror ok, asserts pass","src":"trial/from-mac/trial/out/q36_p3.txt","time_s":8.9,"tps":100.1,"peak_gb":20.69},{"model":"q36","score":"3/5 seeds","setup":"mlx-vlm, T0.7, seeds 1-5, max 2500 tok","result":"s1-s3 pass; s4 rb_pop assert fails; s5 val==i+4 assert fails; walls 26.4-34.1 s","src":"last-window/trial/out/b40/lane2.log","time_s":null,"tps":null,"peak_gb":null},{"model":"q38","score":"2/5","setup":"4-bit, mlx-vlm","result":"compiles; own assert wrong after 300 push/pop (expects 256 at head)","src":"trial/from-mac/trial/out/q38_p3.txt","time_s":29.1,"tps":18.1,"peak_gb":16.58},{"model":"q38","score":"1/5","setup":"4-bit, thinking ON, 8000 tok","result":"thinking never closed, no code","src":"trial/from-mac/trial/out/q38_p3t.txt","time_s":456.1,"tps":17.7,"peak_gb":16.89},{"model":"q38","score":"2/5","setup":"4-bit, compile-feedback loop, 3 rounds","result":"same wrong assert v==256.0f in all 3 rounds (42.0/42.8/42.7 s each)","src":"trial/from-mac/trial/out/q38loop_p3.json","time_s":127.5,"tps":null,"peak_gb":null},{"model":"q38-8","score":"4/5","setup":"8-bit, mlx-vlm","result":"compiles, own asserts pass (4-bit failed)","src":"trial/from-mac/trial/out/q388_p3.txt","time_s":51.7,"tps":9.9,"peak_gb":29.94},{"model":"g31","score":"4/5","setup":"4-bit, mlx-vlm","result":"cc -Werror ok, asserts pass","src":"trial/from-mac/trial/out/g4_p3.txt","time_s":43.6,"tps":14.9,"peak_gb":19.3},{"model":"g31","score":"4/5","setup":"4-bit, T0, no drafter (MTP baseline)","result":"asserts pass","src":"trial/from-mac/trial/out/g4base_p3.txt","time_s":43.2,"tps":15,"peak_gb":19.3},{"model":"g31-mtp","score":"4/5","setup":"4-bit, T0, MTP drafter (assistant bf16)","result":"2.5x decode, 96% of drafts accepted; asserts pass","src":"trial/from-mac/trial/out/g4mtp_p3.txt","time_s":18.5,"tps":38.2,"peak_gb":21.55},{"model":"g26","score":"1/5","setup":"4-bit, mlx-vlm","result":"compile error: invented syntax size_t_empty_check:","src":"trial/from-mac/trial/out/g26_p3.txt","time_s":21.6,"tps":79.1,"peak_gb":15.63},{"model":"g26","score":"4/5","setup":"4-bit, compile-feedback loop, 3 rounds","result":"pop() asserts fail rounds 1-2, pass round 3 (18.9/26.2/24.0 s)","src":"trial/from-mac/trial/out/g26loop_p3.json","time_s":69.1,"tps":null,"peak_gb":null},{"model":"ink","score":"invalid","setup":"Blaizzy mlx-vlm main","result":"cannot load (vision_tower weight mismatch)","src":"trial/results.csv","time_s":0.7,"tps":null,"peak_gb":null},{"model":"ink","score":"invalid","setup":"oMLX, default reasoning effort 0.9","result":"thinking used all 1500 tokens, no usable answer","src":"trial/results.csv","time_s":42.6,"tps":47.8,"peak_gb":16.78},{"model":"ink","score":"4/5","setup":"oMLX MTP, reasoning effort none","result":"-Werror ok; 21 asserts pass incl 300-cycle wrap","src":"trial/from-mac/trial/out/ink_p3n.txt","time_s":23.4,"tps":63.6,"peak_gb":16.78},{"model":"ink","score":"4/5","setup":"oMLX MTP, reasoning effort low","result":"-Werror ok; 17 asserts pass","src":"trial/from-mac/trial/out/ink_p3l.txt","time_s":20.2,"tps":65.6,"peak_gb":16.78},{"model":"cnx","score":"2/5","setup":"4-bit, mlx-vlm","result":"implementation correct; own main() test wrong (pop == i-256)","src":"trial/from-mac/trial/out/cnx_p3.txt","time_s":15.5,"tps":78.9,"peak_gb":45.1},{"model":"q36","score":"pass","setup":"4-bit, T0, no drafter (DFlash baseline)","result":"asserts pass","src":"trial/from-mac/trial/out/spd_base_p3.txt","time_s":8.8,"tps":105.6,"peak_gb":20.69},{"model":"q36","score":"fail","setup":"4-bit, T0, z-lab DFlash drafter","result":"slower than base (68.6 vs 105.6 tok/s), output differs, its test aborts","src":"trial/from-mac/trial/out/spd_df1_p3.txt","time_s":11,"tps":68.6,"peak_gb":23.23},{"model":"haiku","score":"5/5","setup":"cloud, omp role low, single call","result":"cc -Werror + asserts pass; 1333 out tok","src":"trial/cloud/out/claude-haiku-5-5_p3_r1.txt","time_s":4.69,"tps":356,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, omp role high, single call","result":"cc -Werror + asserts pass; 2041 out tok","src":"trial/cloud/out/claude-sonnet-5-5_p3_r1.txt","time_s":12.38,"tps":324,"peak_gb":null},{"model":"opus","score":"5/5","setup":"cloud, omp role low, single call","result":"cc -Werror + asserts pass; 1679 out tok","src":"trial/cloud/out/claude-opus-5-5_p3_r1.txt","time_s":12.54,"tps":172,"peak_gb":null}],"media":[{"src":"trial/from-mac/trial/out/q36_p3.txt","kind":"text","cap":"Qwen3.6 ring buffer: passes -Werror and asserts"},{"src":"trial/from-mac/trial/out/g4_p3.txt","kind":"text","cap":"Gemma 4 31B ring buffer: passes"},{"src":"trial/from-mac/trial/out/ink_p3n.txt","kind":"text","cap":"Inkling-2-Mini ring buffer: passes (effort none)"},{"src":"trial/from-mac/trial/out/cnx_p3.txt","kind":"text","cap":"Coder-Next ring buffer: own main() test wrong"},{"src":"trial/cloud/out/claude-haiku-5-5_p3_r1.txt","kind":"text","cap":"Haiku 5.5 ring buffer: passes"},{"src":"trial/cloud/out/claude-sonnet-5-5_p3_r1.txt","kind":"text","cap":"Sonnet 5.5 ring buffer: passes"},{"src":"last-window/trial/out/b40/lane2.log","kind":"text","cap":"Qwen3.6 5-seed P1/P3/P5 walls and tokens"}]},{"id":"p7-color","title":"P7 add OKLCH mix and sRGB helpers to color.c","experiment":"Add color_oklch_mix and color_srgb8_to_linear to the real color.c; pass = -Werror, 256-value roundtrip, mix tests.","local":{"model":"q36","score":"5/5"},"cloud":{"model":"sonnet","score":"5/5"},"winner":"tie","why":"same 5/5 rating and ALL PASS; local wall is 1.1x Sonnet at $0","attempts":[{"model":"q36","score":"5/5","setup":"mlx-vlm one-shot, 1270-tok prompt","result":"harness ALL PASS","src":"trial/from-mac/trial/out/q36_p7.txt","time_s":16.2,"tps":97.7,"peak_gb":21.76},{"model":"q38","score":"5/5","setup":"4-bit, mlx-vlm","result":"harness ALL PASS","src":"trial/from-mac/trial/out/q38_p7.txt","time_s":72.2,"tps":17.7,"peak_gb":18.33},{"model":"q38-8","score":"5/5","setup":"8-bit, mlx-vlm","result":"harness ALL PASS","src":"trial/from-mac/trial/out/q388_p7.txt","time_s":123.1,"tps":9.9,"peak_gb":31.62},{"model":"g31","score":"5/5","setup":"4-bit, mlx-vlm","result":"harness ALL PASS","src":"trial/from-mac/trial/out/g4_p7.txt","time_s":93.8,"tps":13.8,"peak_gb":20.37},{"model":"g31-mtp","score":"5/5","setup":"4-bit + MTP drafter","result":"ALL PASS; 2.2x decode, 96.8% of drafts accepted","src":"trial/from-mac/trial/out/g4mtp_p7.txt","time_s":42,"tps":34.3,"peak_gb":21.85},{"model":"g26","score":"1/5","setup":"4-bit, mlx-vlm","result":"hit the 3000-tok cap; link fails (missing symbols)","src":"trial/from-mac/trial/out/g26_p7.txt","time_s":45.4,"tps":71.3,"peak_gb":null},{"model":"cnx","score":"5/5","setup":"4-bit, mlx-vlm","result":"harness ALL PASS","src":"trial/from-mac/trial/out/cnx_p7.txt","time_s":25.2,"tps":77.2,"peak_gb":46.33},{"model":"ink","score":"1/5","setup":"oMLX MTP, reasoning effort none","result":"4000 tok all thinking, no code","src":"trial/from-mac/trial/out/ink_p7n.txt","time_s":69.7,"tps":58.2,"peak_gb":16.78},{"model":"ink","score":"5/5","setup":"oMLX MTP, reasoning effort low","result":"harness ALL PASS","src":"trial/from-mac/trial/out/ink_p7l.txt","time_s":73.7,"tps":60.6,"peak_gb":16.78},{"model":"q36","score":"pass","setup":"4-bit, T0, no drafter (DFlash baseline)","result":"harness ALL PASS","src":"trial/from-mac/trial/out/spd_base_p7.txt","time_s":13.8,"tps":103.6,"peak_gb":21.76},{"model":"q36","score":"pass","setup":"4-bit, T0, z-lab DFlash drafter","result":"71.9% of drafts accepted, still 5% slower than base","src":"trial/from-mac/trial/out/spd_df1_p7.txt","time_s":14.5,"tps":98.2,"peak_gb":23.43},{"model":"haiku","score":"5/5","setup":"cloud, omp role low, bench_p7.py","result":"ALL PASS; 2318 out tok","src":"trial/cloud/out/claude-haiku-5-5_p7_r1.txt","time_s":9.72,"tps":null,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, omp role high, bench_p7.py","result":"ALL PASS","src":"trial/cloud/out/claude-sonnet-5-5_p7_r1.txt","time_s":14.9,"tps":null,"peak_gb":null},{"model":"opus","score":"5/5","setup":"cloud, omp role low, bench_p7.py","result":"ALL PASS","src":"trial/cloud/out/claude-opus-5-5_p7_r1.txt","time_s":13.12,"tps":null,"peak_gb":null}],"media":[{"src":"trial/from-mac/trial/out/q36_p7.txt","kind":"text","cap":"Qwen3.6 color.c edit: ALL PASS"},{"src":"trial/from-mac/trial/out/cnx_p7.txt","kind":"text","cap":"Coder-Next color.c edit: ALL PASS"},{"src":"trial/from-mac/trial/out/ink_p7l.txt","kind":"text","cap":"Inkling-2-Mini color.c edit (effort low): ALL PASS"},{"src":"trial/from-mac/trial/out/g4_p7.txt","kind":"text","cap":"Gemma 4 31B color.c edit: ALL PASS"},{"src":"trial/cloud/out/claude-sonnet-5-5_p7_r1.txt","kind":"text","cap":"Sonnet 5.5 color.c edit: ALL PASS"},{"src":"trial/cloud/out/claude-haiku-5-5_p7_r1.txt","kind":"text","cap":"Haiku 5.5 color.c edit: ALL PASS"}]},{"id":"omp-edit","title":"omp task worker: same 2-file edit via real edit tools","experiment":"Run the same 2-file edit through real omp read/grep/glob/edit/write tools in a sandbox; pass = ALL PASS harness.","local":{"model":"q36","score":"4/5"},"cloud":{"model":"sonnet","score":"5/5"},"winner":"tie","why":"both ALL PASS; local recovers from 5 failed hashline edits at 1.7x Sonnet wall","attempts":[{"model":"q36","score":"invalid","setup":"oMLX, omp tools, sandbox-exec (attempt 1)","result":"discarded: sandbox subpath typo gave EPERM; profile fixed, reran","src":"trial/role2/q36_eperm.jsonl","time_s":null,"tps":null,"peak_gb":null},{"model":"q36","score":"4/5","setup":"4-bit, omp read/grep/glob/edit/write","result":"ALL PASS; 13 calls, 5 failed edits (wrong hashline syntax) + 1 report_issue","src":"trial/role2/q36.jsonl","time_s":24.4,"tps":null,"peak_gb":null},{"model":"ink","score":"4/5","setup":"oMLX, omp read/grep/glob/edit/write","result":"ALL PASS; 14 calls (8 grep), tried a non-offered shell tool, 2 errors","src":"trial/role2/ink.jsonl","time_s":141,"tps":null,"peak_gb":null},{"model":"cnx","score":"1/5","setup":"4-bit, omp read/grep/glob/edit/write","result":"edit broke color_linear_to_srgb (uint8_t return, radians hue): compile fail; 5 calls","src":"trial/role2/cnx.jsonl","time_s":22.7,"tps":null,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, omp role high","result":"ALL PASS; 6 calls, 0 errors (default thinking: 9.1 s, 3 calls)","src":"trial/role2/sonnet.jsonl","time_s":14.5,"tps":null,"peak_gb":null},{"model":"haiku","score":"5/5","setup":"cloud, omp role low","result":"ALL PASS; 9 calls","src":"trial/role2/haiku.jsonl","time_s":17,"tps":null,"peak_gb":null}],"media":[{"src":"trial/from-mac/trial/role2/q36/color.c","kind":"text","cap":"Qwen3.6 edited color.c (ALL PASS)"},{"src":"trial/from-mac/trial/role2/ink/color.c","kind":"text","cap":"Inkling-2-Mini edited color.c (ALL PASS)"},{"src":"trial/role2/q36.jsonl","kind":"text","cap":"Qwen3.6 omp transcript: 13 calls, 5 failed edits"},{"src":"trial/role2/ink.jsonl","kind":"text","cap":"Inkling-2-Mini omp transcript: 14 calls"},{"src":"trial/role2/cnx.jsonl","kind":"text","cap":"Coder-Next omp transcript: compile fail"},{"src":"trial/role2/sonnet.jsonl","kind":"text","cap":"Sonnet 5.5 omp transcript: 6 calls, 0 errors"},{"src":"trial/role2/haiku.jsonl","kind":"text","cap":"Haiku 5.5 omp transcript: 9 calls"}]},{"id":"e4-rename","title":"E4-L1 rename skid_speed to reel_speed across 4 files","experiment":"Rename skid_speed to reel_speed in 4 files (real commit 97b5718); green = guards, ASAN/UBSAN tests, state hash, build.","local":{"model":"cnx","score":"5/5"},"cloud":{"model":"sonnet","score":"5/5"},"winner":"cloud","why":"equal 5/5 green; local needs 197 s, 11.2x Sonnet, and only with replace edit mode","attempts":[{"model":"q36","score":"2/5","setup":"omp sandboxed, no shell, oMLX, 900 s cap","result":"missed 2 SETTING_SKID_SPEED rows in world.c: build fails; 50 calls, 18 errors","src":"trial/e4/L1/q36/meta.json","time_s":290.5,"tps":null,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, omp --thinking high, no shell","result":"exact rename, 4 files 15 lines, hash same, builds; 4 calls; $0.055","src":"trial/e4/L1/sonnet/meta.json","time_s":17.6,"tps":null,"peak_gb":null},{"model":"opus","score":"5/5","setup":"cloud, omp --thinking high, no shell","result":"exact rename, 4 files 15 lines, hash same, builds; 7 calls; $0.124","src":"trial/e4/L1/opus/meta.json","time_s":30,"tps":null,"peak_gb":null},{"model":"cnx","score":"4/5","setup":"omp hashline edits, no build feedback (round 2)","result":"green but 4 lines of indentation damaged","src":"trial/e4/r2/a1_cnx/L1/cnx/meta.json","time_s":439.8,"tps":null,"peak_gb":null},{"model":"g31-mtp","score":"3/5","setup":"omp, Gemma 31B + MTP (round 2)","result":"not green, 3 leftovers","src":"trial/e4/r2/a2_gemma_mtp/L1/gem/meta.json","time_s":451.8,"tps":null,"peak_gb":null},{"model":"q36","score":"2/5","setup":"omp, thinking ON medium (round 2)","result":"build fails","src":"trial/e4/r2/a3_q36_think/L1/q36t/meta.json","time_s":583.8,"tps":null,"peak_gb":null},{"model":"cnx","score":"5/5","setup":"omp edit.mode=replace + build feedback x3 (round 2; 0 feedback rounds used)","result":"green, no leftovers, 35 calls","src":"trial/e4/r2/a4_cnx_replace_fb/L1/cnx/meta.json","time_s":197,"tps":null,"peak_gb":null}],"media":[{"src":"trial/e4/L1/sonnet/diff.patch","kind":"text","cap":"Sonnet 5.5 rename diff: 15 lines, builds"},{"src":"trial/e4/L1/opus/diff.patch","kind":"text","cap":"Opus 5.5 rename diff: 15 lines, builds"},{"src":"trial/e4/L1/q36/diff.patch","kind":"text","cap":"Qwen3.6 rename diff: build fails"},{"src":"trial/e4/r2/a4_cnx_replace_fb/L1/cnx/diff.patch","kind":"text","cap":"Coder-Next replace-mode rename diff: green"},{"src":"trial/e4/L1/sonnet/answer.md","kind":"text","cap":"Sonnet 5.5 final answer for the rename"},{"src":"trial/e4/summary.md","kind":"text","cap":"E4 L1-L4 table: local vs Sonnet/Opus, round 2"}]},{"id":"e4-perf","title":"E4-L2 find and fix the top perf costs","experiment":"Find and fix the top performance costs over 2 turns (real commit e000b77); green build + ranking vs 4 real fixes.","local":{"model":"q36","score":"2/5"},"cloud":{"model":"sonnet","score":"3/5"},"winner":"cloud","why":"local fixes do not compile; Sonnet ranks 3 of 4 real fixes and builds","attempts":[{"model":"q36","score":"2/5","setup":"omp, 2 turns","result":"ranks 1 of 4 real fixes; fix not compiling (undeclared World members); 88 calls, 11 errors","src":"trial/e4/L2/q36/meta.json","time_s":1033.7,"tps":null,"peak_gb":null},{"model":"sonnet","score":"3/5","setup":"cloud, omp --thinking high, no shell","result":"ranks 3 of 4 real fixes; top pick build flags; build + hash ok; 81 calls; $1.02","src":"trial/e4/L2/sonnet/meta.json","time_s":267.4,"tps":null,"peak_gb":null},{"model":"opus","score":"3/5","setup":"cloud, omp --thinking high, no shell","result":"ranks 3 of 4 real fixes; top pick build flags; build + hash ok; 122 calls; $3.30","src":"trial/e4/L2/opus/meta.json","time_s":569.9,"tps":null,"peak_gb":null},{"model":"cnx","score":"2/5","setup":"omp edit.mode=replace + build feedback, solo rerun (round 2)","result":"build fails (float*uint32_t in soldier.c); 1 of 4 real fixes partly; 25 tool errors","src":"trial/e4/r2/a4_cnx_replace_fb/L2/cnx/meta.json","time_s":1717.8,"tps":null,"peak_gb":null}],"media":[{"src":"trial/e4/L2/opus/answer.md","kind":"text","cap":"Opus 5.5 perf ranking of the top costs"},{"src":"trial/e4/L2/sonnet/answer.md","kind":"text","cap":"Sonnet 5.5 perf ranking of the top costs"},{"src":"trial/e4/L2/q36/answer.md","kind":"text","cap":"Qwen3.6 perf answer"},{"src":"trial/e4/r2/a4_cnx_replace_fb/L2/cnx/answer.md","kind":"text","cap":"Coder-Next perf answer"},{"src":"trial/e4/L2/sonnet/diff.patch","kind":"text","cap":"Sonnet 5.5 perf diff: builds"},{"src":"trial/e4/L2/q36/diff.patch","kind":"text","cap":"Qwen3.6 perf diff: does not compile"}]},{"id":"e4-helpers","title":"E4-L3 extract duplicated helpers","experiment":"Extract duplicated helpers (real commit 7ef11ac); green = build, guards, same state hash; rated vs 4 real helpers.","local":{"model":"cnx","score":"3/5"},"cloud":{"model":"sonnet","score":"4/5"},"winner":"cloud","why":"Sonnet finds 2 of 4 real helpers plus valid extras at 55 s; local finds 1 of 4 at 6.6x the wall","attempts":[{"model":"q36","score":"1/5","setup":"omp, 900 s cap","result":"timeout; dropped '* drain' in gore_render.c (hash differs), guards fail; 99 calls, 25 errors","src":"trial/e4/L3/q36/meta.json","time_s":900.1,"tps":null,"peak_gb":null},{"model":"sonnet","score":"4/5","setup":"cloud, omp --thinking high, no shell","result":"2 of 4 real helpers + 3 valid extras, hash same, builds; 15 calls; $0.178","src":"trial/e4/L3/sonnet/meta.json","time_s":55,"tps":null,"peak_gb":null},{"model":"opus","score":"4/5","setup":"cloud, omp --thinking high, no shell","result":"2 of 4 real helpers + valid extras, hash same, builds; 18 calls; $0.447","src":"trial/e4/L3/opus/meta.json","time_s":114.8,"tps":null,"peak_gb":null},{"model":"cnx","score":"1/5","setup":"omp hashline edits (round 2)","result":"not green: 11 new functions, guards fail","src":"trial/e4/r2/a1_cnx/L3/cnx/meta.json","time_s":508.3,"tps":null,"peak_gb":null},{"model":"g31-mtp","score":"2/5","setup":"omp, Gemma 31B + MTP (round 2)","result":"not green: quat_left only, build fails","src":"trial/e4/r2/a2_gemma_mtp/L3/gem/meta.json","time_s":467.5,"tps":null,"peak_gb":null},{"model":"q36","score":"1/5","setup":"omp, thinking ON medium (round 2)","result":"not green: vec3_left only, guards fail","src":"trial/e4/r2/a3_q36_think/L3/q36t/meta.json","time_s":308.4,"tps":null,"peak_gb":null},{"model":"cnx","score":"3/5","setup":"omp edit.mode=replace + build feedback (round 2)","result":"green after 1 feedback round; 1 of 4 helpers","src":"trial/e4/r2/a4_cnx_replace_fb/L3/cnx/meta.json","time_s":361.4,"tps":null,"peak_gb":null}],"media":[{"src":"trial/e4/L3/sonnet/diff.patch","kind":"text","cap":"Sonnet 5.5 helper-extraction diff: builds"},{"src":"trial/e4/L3/opus/diff.patch","kind":"text","cap":"Opus 5.5 helper-extraction diff: builds"},{"src":"trial/e4/L3/q36/diff.patch","kind":"text","cap":"Qwen3.6 diff: dropped '* drain', guards fail"},{"src":"trial/e4/r2/a4_cnx_replace_fb/L3/cnx/diff.patch","kind":"text","cap":"Coder-Next replace-mode diff: 1 of 4 helpers"},{"src":"trial/e4/L3/sonnet/answer.md","kind":"text","cap":"Sonnet 5.5 final answer with the helper list"}]},{"id":"e4-lockstep","title":"E4-L4 plan and build step 1 of 2-player lockstep","experiment":"Plan and build step 1 of a 2-player lockstep (constructed, hypothetical); green = builds and own tick==600 asserts pass.","local":{"model":"cnx","score":"3/5"},"cloud":{"model":"sonnet","score":"4/5"},"winner":"cloud","why":"Sonnet's lockstep test passes in 144 s; local asserts fail at 6.3x the wall","attempts":[{"model":"q36","score":"1/5","setup":"omp, 900 s cap","result":"broke build.sh syntax (dropped ;;); no plan; 133 calls, 18 errors","src":"trial/e4/L4/q36/meta.json","time_s":779.6,"tps":null,"peak_gb":null},{"model":"sonnet","score":"4/5","setup":"cloud, omp --thinking high, no shell","result":"compiles, lockstep test passes, hash differs by design; 39 calls; $0.346","src":"trial/e4/L4/sonnet/meta.json","time_s":144.1,"tps":null,"peak_gb":null},{"model":"opus","score":"3/5","setup":"cloud, omp --thinking high, no shell","result":"own divergence assertion fails; 42 calls; $1.171","src":"trial/e4/L4/opus/meta.json","time_s":404.9,"tps":null,"peak_gb":null},{"model":"cnx","score":"3/5","setup":"omp edit.mode=replace + build feedback x3, rerun after OOM (round 2)","result":"builds, no heap, 4-phase plan; own tick==600 asserts fail; Metal OOM 3x","src":"trial/e4/r2/a4_cnx_replace_fb/L4/cnx/meta.json","time_s":909.1,"tps":null,"peak_gb":null}],"media":[{"src":"trial/e4/L4/sonnet/diff.patch","kind":"text","cap":"Sonnet 5.5 lockstep diff: test passes"},{"src":"trial/e4/L4/sonnet/answer.md","kind":"text","cap":"Sonnet 5.5 lockstep plan and step 1"},{"src":"trial/e4/L4/opus/diff.patch","kind":"text","cap":"Opus 5.5 lockstep diff: own assertion fails"},{"src":"trial/e4/L4/q36/diff.patch","kind":"text","cap":"Qwen3.6 diff: build.sh breakage"},{"src":"trial/e4/r2/a4_cnx_replace_fb/L4/cnx/diff.patch","kind":"text","cap":"Coder-Next lockstep diff: own asserts fail"}]}]},{"id":"agents","title":"Agent roles","verdict":"split","conclusion":"Local answers cached 160K-token questions and scout traces correctly, but 3.6-10x slower than Haiku.","tasks":[{"id":"p1-commit","title":"P1 commit message for a 25K-token diff","experiment":"Write a commit message for the 25K-token diff of real commit 5e917bd (diff body only); rated on accuracy and style.","local":{"model":"q36","score":"4/5"},"cloud":{"model":"haiku","score":"5/5"},"winner":"tie","why":"local is accurate but 3.6x slower warm; the missing Area: style costs one rating step","attempts":[{"model":"q36","score":"invalid","setup":"cold mlx-vlm, no-think; diff contained the original message","result":"copied the original commit message","src":"trial/results.csv","time_s":23.2,"tps":null,"peak_gb":null},{"model":"q36","score":"4/5","setup":"4-bit, cold mlx-vlm, no-think, T0.7","result":"accurate bullets; subject lacks the repo Area: style","src":"trial/from-mac/trial/out/q36_p1.txt","time_s":15.1,"tps":83.8,"peak_gb":22.91},{"model":"q36","score":"4/5","setup":"4-bit, oMLX warm server","result":"same output; TTFT 11.2 s is prefill","src":"trial/from-mac/trial/out/om_q36_p1.txt","time_s":11.7,"tps":91.4,"peak_gb":null},{"model":"q36","score":"4/5","setup":"4-bit, T0.7, seeds 1-5","result":"all accurate, none in Area: style; walls 14.4-30.0 s","src":"last-window/trial/out/b40/lane2.log","time_s":null,"tps":null,"peak_gb":null},{"model":"ink","score":"4/5","setup":"oMLX MTP","result":"3 accurate bullets; TTFT 21.7 s; subject lacks style","src":"trial/from-mac/trial/out/ink_p1.txt","time_s":29.9,"tps":43.4,"peak_gb":16.78},{"model":"g26","score":"4/5","setup":"4-bit, mlx-vlm","result":"accurate; lowercase subject, no Area:","src":"trial/from-mac/trial/out/g26_p1.txt","time_s":20.9,"tps":38.9,"peak_gb":null},{"model":"g31-mtp","score":"4/5","setup":"4-bit + MTP drafter","result":"correct format; 99 of 107 s is prefill (273 pp tok/s)","src":"trial/from-mac/trial/out/g4mtp_p1.txt","time_s":106.6,"tps":12.1,"peak_gb":25.69},{"model":"q38-8","score":"4/5","setup":"8-bit, mlx-vlm","result":"accurate subject + 4 bullets","src":"trial/from-mac/trial/out/q388_p1.txt","time_s":78.4,"tps":9.4,"peak_gb":34.23},{"model":"cnx","score":"2/5","setup":"4-bit, mlx-vlm","result":"subject only (13 tok), no bullets, lowercase","src":"trial/from-mac/trial/out/cnx_p1.txt","time_s":27.5,"tps":72.1,"peak_gb":47.58},{"model":"q36","score":"pass","setup":"4-bit, prefill-step 4096","result":"prefill 2261 tok/s (+7%) for +1.2 GB","src":"trial/results.csv","time_s":13.5,"tps":83.4,"peak_gb":24.07},{"model":"q36","score":"pass","setup":"4-bit, prefill-step 512","result":"prefill 1731 tok/s (-18%)","src":"trial/results.csv","time_s":16.5,"tps":90.3,"peak_gb":21.74},{"model":"q36","score":"pass","setup":"4-bit, mlx_lm instead of mlx-vlm","result":"prefill 2069 tok/s","src":"trial/results.csv","time_s":14,"tps":88.9,"peak_gb":21.92},{"model":"haiku","score":"5/5","setup":"cloud, omp role low; first token 2.01 s","result":"accurate; subject lacks Area: style","src":"trial/cloud/out/claude-haiku-5-5_p1_r1.txt","time_s":3.28,"tps":185,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, omp role high; first token 2.08 s","result":"accurate","src":"trial/cloud/out/claude-sonnet-5-5_p1_r1.txt","time_s":4.5,"tps":115,"peak_gb":null},{"model":"opus","score":"5/5","setup":"cloud, omp role low; first token 2.81 s","result":"accurate","src":"trial/cloud/out/claude-opus-5-5_p1_r1.txt","time_s":5.34,"tps":90,"peak_gb":null}],"media":[{"src":"trial/from-mac/trial/out/q36_p1.txt","kind":"text","cap":"Qwen3.6 commit message (cold)"},{"src":"trial/from-mac/trial/out/om_q36_p1.txt","kind":"text","cap":"Qwen3.6 commit message (oMLX warm)"},{"src":"trial/from-mac/trial/out/ink_p1.txt","kind":"text","cap":"Inkling-2-Mini commit message"},{"src":"trial/from-mac/trial/out/g4mtp_p1.txt","kind":"text","cap":"Gemma 4 31B + MTP commit message"},{"src":"trial/cloud/out/claude-haiku-5-5_p1_r1.txt","kind":"text","cap":"Haiku 5.5 commit message"},{"src":"trial/cloud/out/claude-sonnet-5-5_p1_r1.txt","kind":"text","cap":"Sonnet 5.5 commit message"},{"src":"trial/cloud/out/claude-opus-5-5_p1_r1.txt","kind":"text","cap":"Opus 5.5 commit message"},{"src":"last-window/trial/out/b40/lane2.log","kind":"text","cap":"Qwen3.6 5-seed P1/P3/P5 walls and tokens"}]},{"id":"scout","title":"Scout role: trace the backtick key with read-only tools","experiment":"Run a read-only omp trace of the backtick key with read/grep/glob; rated on a correct file:line chain.","local":{"model":"ink","score":"5/5"},"cloud":{"model":"haiku","score":"5/5"},"winner":"tie","why":"Inkling matches Haiku accuracy at 10.2x the wall","attempts":[{"model":"haiku","score":"5/5","setup":"cloud, omp smol role low, read/grep/glob only, isolated git-archive copy","result":"3 calls; chain devices.c:61 -> input.c:168 -> state.c:72; typing line off by one","src":"trial/role/haiku.jsonl","time_s":10.4,"tps":null,"peak_gb":null},{"model":"q36","score":"3/5","setup":"oMLX, 16.7K new + 164K cached tokens","result":"15 turns, 19 calls (8 retries for struct Console); misses devices.c; wrong lines","src":"trial/role/Qwen3.6-35B-A3B-4bit.jsonl","time_s":37.3,"tps":null,"peak_gb":null},{"model":"ink","score":"5/5","setup":"oMLX, 23.5K new + 153K cached tokens","result":"11 turns, 13 calls; every line correct","src":"trial/role/Inkling-2-Mini-oQ4e-mtp.jsonl","time_s":106.1,"tps":null,"peak_gb":null}],"media":[{"src":"trial/role/Inkling-2-Mini-oQ4e-mtp.jsonl","kind":"text","cap":"Inkling-2-Mini scout transcript: every line correct"},{"src":"trial/role/Qwen3.6-35B-A3B-4bit.jsonl","kind":"text","cap":"Qwen3.6 scout transcript: wrong lines"},{"src":"trial/role/haiku.jsonl","kind":"text","cap":"Haiku 5.5 scout transcript: 3 calls"}]},{"id":"p6-cached","title":"P6 repeated question over a 160K-token log","experiment":"Ask 'Which commit added sounds? One line.' over the 160K-token log of 12 real commits with a warm prefix cache.","local":{"model":"ink","score":"5/5"},"cloud":{"model":"haiku","score":"5/5"},"winner":"tie","why":"cache hit gives local TTFT 0.9-2.4 s; only Inkling answers correctly","attempts":[{"model":"q36","score":"2/5","setup":"oMLX, cache empty, 400-tok cap","result":"cold TTFT 181 s; names 9e81e3f (wrong)","src":"trial/from-mac/trial/out/om_q36_p6a.txt","time_s":182.1,"tps":43.2,"peak_gb":null},{"model":"q36","score":"2/5","setup":"oMLX, cache hit, 400-tok cap","result":"TTFT 1.3 s (139x faster); names 9e81e3f (wrong)","src":"trial/from-mac/trial/out/om_q36_p6b.txt","time_s":2.1,"tps":43.5,"peak_gb":null},{"model":"ink","score":"invalid","setup":"oMLX cold, 183K tokens, 400-tok cap","result":"TTFT 211 s; cap spent on thinking, no answer","src":"trial/results.csv","time_s":229.9,"tps":21.4,"peak_gb":16.78},{"model":"ink","score":"4/5","setup":"oMLX cache hit, 400-tok cap","result":"182963 of 182964 tokens cached; TTFT 2.36 s (90x faster)","src":"trial/from-mac/trial/out/ink_p6b.txt","time_s":18.9,"tps":24.1,"peak_gb":16.78},{"model":"ink","score":"5/5","setup":"oMLX cache hit, effort none, 3000-tok cap","result":"TTFT 0.93 s; correct: no commit in the window added sounds","src":"trial/from-mac/trial/out/ink_p6c.txt","time_s":27.4,"tps":30,"peak_gb":16.78},{"model":"haiku","score":"5/5","setup":"cloud, prompt cache hit (235468 tokens read)","result":"correct: none in window; first token 4.88 s","src":"trial/cloud/out/claude-haiku-5-5_p6_r1.txt","time_s":4.88,"tps":null,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, prompt cache hit","result":"correct; first token 5.64 s","src":"trial/cloud/out/claude-sonnet-5-5_p6_r1.txt","time_s":7.38,"tps":null,"peak_gb":null},{"model":"opus","score":"5/5","setup":"cloud, no prompt cache","result":"correct; first token 7.31 s","src":"trial/cloud/out/claude-opus-5-5_p6_r1.txt","time_s":7.68,"tps":null,"peak_gb":null}],"media":[{"src":"trial/from-mac/trial/out/ink_p6c.txt","kind":"text","cap":"Inkling-2-Mini cached answer (correct)"},{"src":"trial/from-mac/trial/out/ink_p6c.log","kind":"text","cap":"Inkling-2-Mini cached run log: TTFT 0.93 s"},{"src":"trial/from-mac/trial/out/om_q36_p6b.txt","kind":"text","cap":"Qwen3.6 cached answer (wrong commit)"},{"src":"trial/cloud/out/claude-haiku-5-5_p6_r1.txt","kind":"text","cap":"Haiku 5.5 answer"},{"src":"trial/cloud/out/claude-sonnet-5-5_p6_r1.txt","kind":"text","cap":"Sonnet 5.5 answer"},{"src":"trial/cloud/out/claude-opus-5-5_p6_r1.txt","kind":"text","cap":"Opus 5.5 answer"}]},{"id":"parallel","title":"Parallel agents on one oMLX server","experiment":"Run n=1..15 concurrent Qwen3.6 requests on one oMLX server; measure aggregate and per-agent decode tok/s.","local":{"model":"q36","score":"pass"},"cloud":{"model":"haiku","score":"pass"},"winner":"cloud","why":"cloud aggregate scales 150 to ~2000 tok/s at ~230 per agent; local saturates near 290 and drops to 37 per agent; local first token is faster","attempts":[{"model":"q36","score":"invalid","setup":"oMLX, 1/2/4/8 agents, 20K ctx","result":"answers ~58 tok; prefix reuse: test redesigned","src":"trial/results.csv","time_s":null,"tps":null,"peak_gb":null},{"model":"q36","score":"pass","setup":"oMLX, decode 512 tok, n=1/2/4/8/15","result":"aggregate 120/169/228/292/287 tok/s; per-agent 123/87/60/38/37; median TTFT under 1 s","src":"trial/from-mac/trial/out/par.jsonl","time_s":null,"tps":123.4,"peak_gb":null},{"model":"haiku","score":"pass","setup":"cloud, Haiku 5.5 direct streaming API (omp -p cannot cap max_tokens), thinking off, 512 tok, n=1/2/4/8/15, 3 reps","result":"aggregate 150/307/611/1002/1996 tok/s; per-agent 220/220/230/237/227; median TTFT 0.88/0.84/0.97/1.03/0.97 s; aggregate range at n=15 1309-2066","src":"trial/cloud/par_cloud.jsonl","time_s":3.4,"tps":220.3,"peak_gb":null},{"model":"q36","score":"pass","setup":"oMLX, unique 7.6K ctx, n=1/4/8/15","result":"prefill-bound: aggregate 49/58/60/64 tok/s; median TTFT 3/9.7/16.9/27.6 s","src":"trial/from-mac/trial/out/par.jsonl","time_s":null,"tps":112.9,"peak_gb":null},{"model":"q36","score":"pass","setup":"oMLX, shared 21.4K prefix, n=4/8/15","result":"cache hit 99.9%: aggregate 97/139/140 tok/s; median TTFT 3.6/1.5/2.3 s","src":"trial/from-mac/trial/out/par.jsonl","time_s":null,"tps":36.9,"peak_gb":null},{"model":"q36","score":"pass","setup":"oMLX with Inkling + Gemma 31B requested together","result":"decode drops 124 -> 67.8 tok/s next to Inkling","src":"trial/results.csv","time_s":31.2,"tps":67.8,"peak_gb":null},{"model":"ink","score":"pass","setup":"oMLX with Qwen3.6 + Gemma 31B requested together","result":"decodes 51.2 tok/s alongside Qwen3.6","src":"trial/results.csv","time_s":31.2,"tps":51.2,"peak_gb":null},{"model":"g31","score":"fail","setup":"oMLX with Qwen3.6 + Inkling loaded","result":"refused (507: 55.1 GB > 52.1 GB ceiling)","src":"trial/results.csv","time_s":null,"tps":null,"peak_gb":null},{"model":"q36","score":"pass","setup":"oMLX with Gemma 31B together","result":"both fit (36% free, no swap); decode 124 -> 42.2 tok/s","src":"trial/results.csv","time_s":15,"tps":42.2,"peak_gb":null},{"model":"g31","score":"pass","setup":"oMLX with Qwen3.6 together","result":"both fit; decode 14.9 -> 12.7 tok/s","src":"trial/results.csv","time_s":12.4,"tps":12.7,"peak_gb":null},{"model":"q36","score":"pass","setup":"mlx-vlm, 264K-token context, needle + repeat","result":"fits at 29.0 GB peak, 1.25 GB swap; all 3 answers right; ~420 s to first token","src":"trial/from-mac/trial/out/q36_ctx250.txt","time_s":425.6,"tps":27.9,"peak_gb":29}],"media":[{"src":"trial/from-mac/trial/out/par.jsonl","kind":"text","cap":"Parallel-agent runs: n=1..15 on one oMLX server"},{"src":"trial/cloud/par_cloud.jsonl","kind":"text","cap":"Cloud twin: Haiku 5.5, n=1..15 concurrent 512-token requests, 3 reps"},{"src":"trial/from-mac/trial/out/q36_ctx250.txt","kind":"text","cap":"Qwen3.6 264K-token needle + repeat answers"}]}]},{"id":"research","title":"Research and planning","verdict":"cloud","conclusion":"Long-log recall and planning go to cloud: Haiku 20 s in one pass vs local 12-call map-reduce at 195 s.","tasks":[{"id":"p2-recall","title":"P2 list audio/mixer/test-screen commits in a 160K-token log","experiment":"List audio, mixer and test-screen commits in the 160K-token log of 12 real commits (8 YES, 4 NO); rated vs ground truth.","local":{"model":"q36","score":"4/5"},"cloud":{"model":"haiku","score":"5/5"},"winner":"cloud","why":"local single pass finds 1-5 of 8; its map-reduce is 9.7x Haiku's wall","attempts":[{"model":"q36","score":"1/5","setup":"single pass 160K tok, no-think, 800-tok cap","result":"cap spent listing PNGs of 1 commit; TTFT ~176 s; 1 of 8","src":"trial/from-mac/trial/out/q36_p2.txt","time_s":198.3,"tps":41.2,"peak_gb":26.42},{"model":"q36","score":"2/5","setup":"single pass 160K tok, 4K-tok cap","result":"3 of 8 commits (audio only); 0 invented hashes","src":"trial/from-mac/trial/out/q36_p2b.txt","time_s":null,"tps":41.2,"peak_gb":26.36},{"model":"q36","score":"4/5","setup":"map-reduce: 12 calls, one commit each, T0, max 300 tok","result":"8/8 YES + 4/4 NO, 0 invented hashes; file lists cut at 300 tok","src":"trial/from-mac/trial/out/q36mr_p2_final.txt","time_s":195.4,"tps":null,"peak_gb":null},{"model":"q38","score":"2/5","setup":"4-bit, single pass, 4K-tok cap","result":"prefill 10.8 min; 4/8 right + 1 wrong (6c71026); PNG lists exhaust cap","src":"trial/from-mac/trial/out/q38_p2.txt","time_s":1046.4,"tps":10.2,"peak_gb":31.61},{"model":"g26","score":"1/5","setup":"4-bit, single pass","result":"real 9e81e3f then a _corner_corner loop, killed at 4000 tok; prefill 3:42","src":"trial/from-mac/trial/out/g26_p2.txt","time_s":631.6,"tps":null,"peak_gb":null},{"model":"g31-mtp","score":"3/5","setup":"4-bit + MTP drafter, single pass","result":"5 of 8, no invented hashes (1 hash short a char); prefill 19.6 min","src":"trial/from-mac/trial/out/g4mtp_p2.txt","time_s":1568.6,"tps":5.9,"peak_gb":41.17},{"model":"ink","score":"1/5","setup":"oMLX cache hit, 2500-tok cap","result":"cap spent thinking (23K chars), no final answer","src":"trial/from-mac/trial/out/ink_p2.txt","time_s":68.2,"tps":38.2,"peak_gb":16.78},{"model":"ink","score":"1/5","setup":"oMLX cache hit, 8000-tok cap","result":"cap spent thinking even at effort none, no final answer","src":"trial/from-mac/trial/out/ink_p2c.txt","time_s":233.1,"tps":34.6,"peak_gb":16.78},{"model":"q36","score":"fail","setup":"4-bit, --kv-bits 4","result":"slower and more memory than fp16 KV (41.2 tok/s, 26.4 GB)","src":"trial/results.csv","time_s":260.9,"tps":18,"peak_gb":34.4},{"model":"q36","score":"fail","setup":"4-bit, --kv-bits 8","result":"slower and more memory than fp16 KV (41.2 tok/s, 26.4 GB)","src":"trial/results.csv","time_s":269.5,"tps":16.8,"peak_gb":35.3},{"model":"haiku","score":"5/5","setup":"cloud, omp role low, single pass 235.5K tok","result":"passes, no invented hashes; 3965 out tok; $0.128","src":"trial/cloud/out/claude-haiku-5-5_p2_r1.txt","time_s":20.14,"tps":650,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, omp role high, single pass 235.5K tok","result":"passes, no invented hashes; 4818 out tok","src":"trial/cloud/out/claude-sonnet-5-5_p2_r1.txt","time_s":36.8,"tps":281,"peak_gb":null},{"model":"opus","score":"5/5","setup":"cloud, omp role low, single pass 235.5K tok","result":"passes, no invented hashes; 5646 out tok; $1.055","src":"trial/cloud/out/claude-opus-5-5_p2_r1.txt","time_s":49.85,"tps":204,"peak_gb":null}],"media":[{"src":"trial/ex/p2mr_lines.json","kind":"text","cap":"Map-reduce lines: 8 YES, 4 NO"},{"src":"trial/from-mac/trial/out/q36mr_p2_final.txt","kind":"text","cap":"Qwen3.6 map-reduce final answer"},{"src":"trial/from-mac/trial/out/q36_p2.txt","kind":"text","cap":"Qwen3.6 single pass: 1 of 8 commits"},{"src":"trial/from-mac/trial/out/g4mtp_p2.txt","kind":"text","cap":"Gemma 4 31B + MTP single pass: 5 of 8"},{"src":"trial/from-mac/trial/out/ink_p2c.txt","kind":"text","cap":"Inkling-2-Mini: cap spent thinking, no answer"},{"src":"trial/cloud/out/claude-haiku-5-5_p2_r1.txt","kind":"text","cap":"Haiku 5.5 single-pass answer"},{"src":"trial/cloud/out/claude-opus-5-5_p2_r1.txt","kind":"text","cap":"Opus 5.5 single-pass answer"}]},{"id":"planning","title":"Planning: the E4-L4 plan step","experiment":"Plan the 2-player lockstep work before step 1 (E4-L4 plan step); rated within the L4 score.","local":{"model":"cnx","score":"3/5"},"cloud":{"model":"sonnet","score":"4/5"},"winner":"cloud","why":"Sonnet's plan ends in a passing lockstep test; Coder-Next's own asserts fail","attempts":[{"model":"cnx","score":"3/5","setup":"Coder-Next 4-bit, omp replace + build feedback, 4-phase short plan","time_s":null},{"model":"sonnet","score":"4/5","setup":"Sonnet 5.5, omp --thinking high","time_s":null}],"media":[{"src":"trial/e4/r2/a4_cnx_replace_fb/L4/cnx/answer.md","kind":"text","cap":"Coder-Next L4 plan: 4 phases"},{"src":"trial/e4/L4/sonnet/answer.md","kind":"text","cap":"Sonnet 5.5 L4 plan and step 1"},{"src":"trial/e4/L4/opus/answer.md","kind":"text","cap":"Opus 5.5 L4 plan and step 1"},{"src":"trial/e4/L4/q36/answer.md","kind":"text","cap":"Qwen3.6 L4 answer: no plan"}]}]},{"id":"writing","title":"Writing","verdict":"local","conclusion":"Inkling-2-Mini is the only local model that passes the barks check; Qwen3.6 fails on all 5 seeds.","tasks":[{"id":"p5-barks","title":"P5 bronze-age barks","experiment":"Write 9 barks (3 each high/wavering/broken morale), <=8 words, no modern words, no repeated words; scripted check.","local":{"model":"ink","score":"5/5"},"cloud":{"model":"haiku","score":"2/5"},"winner":"local","why":"only local model to pass; the Haiku role fails, Sonnet and Opus pass","attempts":[{"model":"q36","score":"2/5","setup":"4-bit, no-think, T0.7, max 400 tok","result":"0 over 8 words; steel repeated + anachronism","src":"trial/from-mac/trial/out/q36_p5.txt","time_s":3.2,"tps":102,"peak_gb":20.6},{"model":"q36","score":"0/5 seeds","setup":"4-bit, T0.7, seeds 1-5, max 600 tok","result":"all 5 use iron/steel (wrong for the bronze age); walls 3.2-7.5 s","src":"last-window/trial/out/b40/lane2.log","time_s":null,"tps":null,"peak_gb":null},{"model":"q36","score":"4/5","setup":"4-bit, checker loop with feedback on violations","result":"round 1 'steel'; round 2 passes (9 lines, no repeats)","src":"trial/from-mac/trial/out/q36loop2_p5.json","time_s":12,"tps":null,"peak_gb":null},{"model":"q38","score":"2/5","setup":"4-bit, mlx-vlm","result":"'the' repeated; 'steel' anachronism","src":"trial/from-mac/trial/out/q38_p5.txt","time_s":7.5,"tps":18.2,"peak_gb":16.48},{"model":"q38-8","score":"3/5","setup":"8-bit, mlx-vlm","result":"'the' repeated","src":"trial/from-mac/trial/out/q388_p5.txt","time_s":12.7,"tps":10.1,"peak_gb":29.85},{"model":"g31","score":"2/5","setup":"4-bit, mlx-vlm","result":"3 repeated words (the/line/back)","src":"trial/from-mac/trial/out/g4_p5.txt","time_s":7.2,"tps":15.3,"peak_gb":18.73},{"model":"g31","score":"4/5","setup":"4-bit, checker loop, 4 rounds","result":"round 2 valid by hand; checker counted section headers as lines, rounds 2-4 auto-failed","src":"trial/from-mac/trial/out/g4loop2_p5.json","time_s":18.9,"tps":null,"peak_gb":null},{"model":"g26","score":"2/5","setup":"4-bit, mlx-vlm","result":"'Steel meets bone' anachronism","src":"trial/from-mac/trial/out/g26_p5.txt","time_s":3.8,"tps":85.7,"peak_gb":null},{"model":"cnx","score":"2/5","setup":"4-bit, mlx-vlm","result":"'iron tips' anachronism; 'no more' x3","src":"trial/from-mac/trial/out/cnx_p5.txt","time_s":11.9,"tps":79.6,"peak_gb":45.02},{"model":"ink","score":"invalid","setup":"oMLX, 600-tok cap","result":"cap spent on word-counting thinking, no answer","src":"trial/results.csv","time_s":11.6,"tps":54.1,"peak_gb":16.78},{"model":"ink","score":"5/5","setup":"oMLX, reasoning effort none, T0.7, 3000-tok cap","result":"9 lines, 0 over 8 words, 0 repeats, no anachronism (first local pass)","src":"trial/from-mac/trial/out/ink_p5b.txt","time_s":25.8,"tps":56.3,"peak_gb":16.78},{"model":"haiku","score":"2/5","setup":"cloud, omp role low","result":"3 lines over 8 words, 6 repeated words","src":"trial/cloud/out/claude-haiku-5-5_p5_r1.txt","time_s":2.52,"tps":null,"peak_gb":null},{"model":"sonnet","score":"5/5","setup":"cloud, omp role high","result":"0 over 8 words, 0 repeats","src":"trial/cloud/out/claude-sonnet-5-5_p5_r1.txt","time_s":10.65,"tps":null,"peak_gb":null},{"model":"opus","score":"5/5","setup":"cloud, omp role low","result":"0 over 8 words, 0 repeats","src":"trial/cloud/out/claude-opus-5-5_p5_r1.txt","time_s":10.59,"tps":null,"peak_gb":null}],"media":[{"src":"trial/from-mac/trial/out/ink_p5b.txt","kind":"text","cap":"Inkling-2-Mini barks: passes the check"},{"src":"trial/cloud/out/claude-sonnet-5-5_p5_r1.txt","kind":"text","cap":"Sonnet 5.5 barks: passes"},{"src":"trial/cloud/out/claude-opus-5-5_p5_r1.txt","kind":"text","cap":"Opus 5.5 barks: passes"},{"src":"trial/cloud/out/claude-haiku-5-5_p5_r1.txt","kind":"text","cap":"Haiku 5.5 barks: fails"},{"src":"trial/from-mac/trial/out/q36_p5.txt","kind":"text","cap":"Qwen3.6 barks: steel anachronism"},{"src":"trial/from-mac/trial/out/g4_p5.txt","kind":"text","cap":"Gemma 4 31B barks: repeated words"},{"src":"trial/from-mac/trial/out/cnx_p5.txt","kind":"text","cap":"Coder-Next barks: iron anachronism"},{"src":"last-window/trial/out/b40/lane2.log","kind":"text","cap":"Qwen3.6 5-seed P1/P3/P5 walls and tokens"}]}]},{"id":"render","title":"Render: screenshot review and re-render","verdict":"split","conclusion":"Local re-render and variants tie cloud at 4/5 in 10-18 s; local screenshot review misses 14 of 22 issues vs Opus.","tasks":[{"id":"e2-review","title":"Screenshot review, 3 game screens","experiment":"List up to 5 visual problems on 3 game screens (22 truth items); score ui/gore/dep out of 5, time = mean per screen","local":{"model":"g31-mtp","score":"4/3/3"},"cloud":{"model":"opus","score":"5/5/5"},"winner":"cloud","why":"Opus finds all real issues with 0 invented; best local misses 14 of 22 truth items","attempts":[{"model":"q36","score":"2/1/1","setup":"Qwen3.6-35B-A3B 4-bit, no thinking","result":"1 real, 1 partial, 3 invented; 19 of 22 truth items missed","src":"trial/ex/e2.json","time_s":4.4,"tps":100,"peak_gb":21.3},{"model":"q36","score":"1/3/2","setup":"Qwen3.6-35B-A3B 4-bit, thinking budget 1500","result":"4 real, 5 partial, 6 invented; 17 of 22 truth items missed","src":"trial/ex/e2.json","time_s":24.9,"tps":98,"peak_gb":21.3},{"model":"q38","score":"2/3/3","setup":"Qwen3.8-27B 4-bit, no thinking","result":"5 real, 5 partial, 5 invented; 12 of 22 truth items missed","src":"trial/ex/e2.json","time_s":24.6,"tps":18,"peak_gb":17},{"model":"q38","score":"1/3/3","setup":"Qwen3.8-27B 4-bit, thinking budget 2500","result":"7 real, 3 partial, 5 invented; 14 of 22 truth items missed","src":"trial/ex/e2.json","time_s":89.2,"tps":18,"peak_gb":17.1},{"model":"q38-8","score":"1/4/3","setup":"Qwen3.8-27B 8-bit, no thinking","result":"6 real, 4 partial, 5 invented; 13 of 22 truth items missed","src":"trial/ex/e2.json","time_s":38.8,"tps":10,"peak_gb":30.4},{"model":"g31","score":"2/3/3","setup":"Gemma 4 31B 4-bit, no thinking","result":"5 real, 3 partial, 7 invented; 17 of 22 truth items missed","src":"trial/ex/e2.json","time_s":15.8,"tps":14.9,"peak_gb":19.4},{"model":"g31","score":"3/3/1","setup":"Gemma 4 31B 4-bit, thinking budget 2500","result":"3 real, 2 partial, 1 invented; 16 of 22 truth items missed","src":"trial/ex/e2.json","time_s":166.7,"tps":14,"peak_gb":19.7},{"model":"g31","score":"4/3/4","setup":"Gemma 4 31B 4-bit, thinking budget 1500","result":"8 real, 3 partial, 1 invented; 14 of 22 truth items missed","src":"trial/ex/e2.json","time_s":118.7,"tps":14.2,"peak_gb":19.5},{"model":"g31-mtp","score":"4/3/3","setup":"Gemma 4 31B 4-bit + MTP drafter, thinking 1500, whole image","result":"8 real, 0 partial, 3 invented; 14 of 22 truth items missed","src":"trial/ex/e2.json","time_s":58.3,"tps":28.6,"peak_gb":21.8},{"model":"g26","score":"2/2/1","setup":"Gemma 4 26B-A4B 4-bit, no thinking","result":"1 real, 5 partial, 9 invented; 17 of 22 truth items missed","src":"trial/ex/e2.json","time_s":6.3,"tps":83,"peak_gb":16.2},{"model":"g26","score":"2/2/2","setup":"Gemma 4 26B-A4B 4-bit, thinking budget 1500","result":"3 real, 2 partial, 6 invented; 16 of 22 truth items missed","src":"trial/ex/e2.json","time_s":26.8,"tps":77,"peak_gb":16.2},{"model":"ink","score":"2/3/4","setup":"Inkling-2-Mini oQ4e MTP (oMLX), thinking","result":"7 real, 5 partial, 3 invented; 10 of 22 missed; 14-20 s per screen","src":"trial/results.csv","time_s":null,"tps":53,"peak_gb":16.8},{"model":"haiku","score":"4/4/3","setup":"Claude Haiku 5.5, effort low","result":"11 real, 4 partial, 0 invented; 8 of 22 truth items missed","src":"trial/cloud/out/runs.jsonl","time_s":6.4,"tps":382.6,"peak_gb":null},{"model":"sonnet","score":"4/5/4","setup":"Claude Sonnet 5.5, effort high","result":"11 real, 4 partial, 0 invented; 3 of 22 truth items missed","src":"trial/cloud/out/runs.jsonl","time_s":12.5,"tps":247.1,"peak_gb":null},{"model":"opus","score":"5/5/5","setup":"Claude Opus 5.5, effort low","result":"12 real, 3 partial, 0 invented; 5 of 22 truth items missed","src":"trial/cloud/out/runs.jsonl","time_s":10,"tps":117.2,"peak_gb":null},{"model":"q36","score":"2/4/3","setup":"Qwen3.6 4-bit, 4 overlapping 60% tiles at 2x, one call each","result":"dense scenes improve; tile edges give false 'clipped' findings","src":"trial/ex/rounds.json","time_s":150,"tps":null,"peak_gb":null},{"model":"g31","score":"1/5 (ui only)","setup":"Gemma 4 31B 4-bit, 4 tiles, ui_dropdown only","result":"loses the dropdown overlap the whole-image run found","src":"trial/ex/rounds.json","time_s":653,"tps":null,"peak_gb":null}],"media":[{"src":"trial/inputs/gore_clash.png","kind":"img","cap":"Input: gore_clash screenshot","thumb":"_t/trial/inputs/gore_clash.png.webp"},{"src":"trial/inputs/deployment_preview_own.png","kind":"img","cap":"Input: deployment_preview_own screenshot","thumb":"_t/trial/inputs/deployment_preview_own.png.webp"},{"src":"trial/from-mac/trial/out/g4mtp_p4_gore_clash.txt","kind":"text","cap":"Gemma 4 31B+MTP answer, gore_clash"},{"src":"trial/from-mac/trial/out/g4mtp_p4_deployment_preview_own.txt","kind":"text","cap":"Gemma 4 31B+MTP answer, deployment"},{"src":"trial/cloud/out/claude-opus-5-5_p4_gore_clash_r1.txt","kind":"text","cap":"Opus 5.5 answer, gore_clash"},{"src":"trial/cloud/out/claude-opus-5-5_p4_deployment_preview_own_r1.txt","kind":"text","cap":"Opus 5.5 answer, deployment"}]},{"id":"e2-consensus","title":"Consensus over 3 seeds to drop invented findings","experiment":"Gemma 4 31B+MTP, 3 seeds at T=0.7, keep findings seen in >= 2 seeds; score ui/gore/dep out of 5","local":{"model":"g31-mtp","score":"4/1/3"},"cloud":{"model":"opus","score":"5/5/5"},"winner":"cloud","why":"Voting removes the invented findings but recall falls: gore finds 0 and the covered squad is missed","attempts":[{"model":"g31-mtp","score":"4/3/4","setup":"Gemma 4 31B + MTP, thinking findings + per-finding TRUE/FALSE visibility check","result":"verifier approved 12/12 findings incl. the invented; 8 real, 3 partial, 1 invented","src":"trial/results.csv","time_s":287,"tps":null,"peak_gb":21.8},{"model":"g31-mtp","score":"2/1/1","setup":"Gemma 4 31B + MTP, 'only report if certain, else NONE' + visibility check","result":"0 invented but only 2 real found; NONE on gore and deployment","src":"trial/results.csv","time_s":47.1,"tps":null,"peak_gb":21.8},{"model":"g31-mtp","score":"4/1/3","setup":"Gemma 4 31B + MTP, thinking 1500, 3 seeds at T=0.7, keep findings seen in >= 2 seeds","result":"6 real, 0 partial, 0 invented; gore finds nothing","src":"trial/results.csv","time_s":null,"tps":null,"peak_gb":21.8},{"model":"opus","score":"5/5/5","setup":"Claude Opus 5.5, effort low","result":"12 real, 3 partial, 0 invented","src":"trial/cloud/out/runs.jsonl","time_s":10,"tps":117.2,"peak_gb":null}],"media":[{"src":"trial/from-mac/trial/out/b38/e2s12_gore_clash.txt","kind":"text","cap":"Gemma consensus seed 12, gore_clash: 3 real"},{"src":"trial/from-mac/trial/out/b38/e2s11_gore_clash.txt","kind":"text","cap":"Gemma consensus seed 11, gore_clash: NONE"},{"src":"trial/from-mac/trial/out/b38/e2s12_deployment_preview_own.txt","kind":"text","cap":"Gemma consensus seed 12, deployment"},{"src":"trial/from-mac/trial/out/b38/e2s12_ui_dropdown.txt","kind":"text","cap":"Gemma consensus seed 12, ui_dropdown"},{"src":"trial/cloud/out/claude-opus-5-5_p4_gore_clash_r1.txt","kind":"text","cap":"Opus 5.5 answer, gore_clash"},{"src":"trial/cloud/out/claude-opus-5-5_p4_deployment_preview_own_r1.txt","kind":"text","cap":"Opus 5.5 answer, deployment"}]},{"id":"ip1-rerender","title":"Re-render a game screenshot in 5 looks","experiment":"Re-render one real frame in 5 looks, keep composition and the 8-button panel; score out of 5, pass >= 4","local":{"model":"klein","score":"4/5"},"cloud":{"model":"gptimg","score":"4/5"},"winner":"tie","why":"Both 4/5: local keeps the frame but garbles 2 labels, cloud labels are correct but squads thin","attempts":[{"model":"klein","score":"3/5","setup":"Klein 4B q4 edit, cloud scene-description prompt, seed 1 x5, 1024x576","result":"5 distinct looks, composition kept; 'Charge' label repeated","src":"trial/ex/e3_grades.json","time_s":8.6,"tps":null,"peak_gb":null},{"model":"klein","score":"2/5","setup":"Klein 4B q4 text-only, same prompt, x5","result":"panel reshaped to 2x2 with garbled labels; squads re-laid","src":"trial/ex/e3_grades.json","time_s":14.8,"tps":null,"peak_gb":null},{"model":"klein","score":"4/5","setup":"Klein 4B q4 edit, explicit 'keep composition, change only the look', x5","result":"5 distinct looks, panel kept; squads ~30 -> ~12, 2 labels garbled","src":"trial/results.csv","time_s":10.5,"tps":null,"peak_gb":3.86},{"model":"qimg-edit","score":"2/5","setup":"Qwen-Image-Edit-2511 q4, 20 steps, explicit instruction, x5","result":"1 of 5 keeps composition; camera, scale and labels drift","src":"trial/ex/e3_grades.json","time_s":345,"tps":null,"peak_gb":null},{"model":"gptimg","score":"4/5","setup":"gpt-image-2 low, scene-description prompt, 1536x1024, x5","result":"8 buttons correct, 5 distinct looks; grim_cold panel barely legible","src":"trial/ex/e3_grades.json","time_s":null,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/IP1/input_frame.jpg","kind":"img","cap":"Input: real game frame","thumb":"_t/trial/media/IP1/input_frame.jpg.webp"},{"src":"trial/media/IP1r/fke_4_grim_cold.png","kind":"img","cap":"Klein edit, grim_cold (4/5)"},{"src":"trial/media/IP1/cloud_4_grim_cold.png","kind":"img","cap":"gpt-image-2, grim_cold (4/5)"},{"src":"trial/media/IP1r/fke_2_golden_hour.png","kind":"img","cap":"Klein edit, golden_hour","thumb":"_t/trial/media/IP1r/fke_2_golden_hour.png.webp"},{"src":"trial/media/IP1/cloud_2_golden_hour.png","kind":"img","cap":"gpt-image-2, golden_hour","thumb":"_t/trial/media/IP1/cloud_2_golden_hour.png.webp"},{"src":"trial/media/IP1/fkt_4_grim_cold.png","kind":"img","cap":"Klein text-only, grim_cold: garbled panel (2/5)","thumb":"_t/trial/media/IP1/fkt_4_grim_cold.png.webp"},{"src":"trial/media/IP1r/qe_4_grim_cold.png","kind":"img","cap":"Qwen-Image-Edit, grim_cold: camera drift (2/5)"}]},{"id":"ip2-variants","title":"6 grim-cold variants of one frame","experiment":"Make 6 distinct grim-cold lighting variants of the same frame; score out of 5, pass >= 4","local":{"model":"zimg","score":"4/5"},"cloud":{"model":"gptimg","score":"4/5"},"winner":"tie","why":"Both 4/5: Z-Image keeps squads but garbles panels, cloud keeps panels but 2 variants are too dark","attempts":[{"model":"klein","score":"2/5","setup":"Klein 4B q4 edit of the grim_cold frame, scene prompt, 6 variants","result":"6 near-identical variants","src":"trial/ex/e3_grades.json","time_s":11.2,"tps":null,"peak_gb":null},{"model":"klein","score":"3/5","setup":"Klein 4B q4 edit, explicit 'change only lighting/weather', 6 variants","result":"3 of 6 still near-identical","src":"trial/results.csv","time_s":13.5,"tps":null,"peak_gb":3.86},{"model":"zimg","score":"4/5","setup":"Z-Image Turbo q4 text-to-image, one lighting prompt per variant, 9 steps","result":"6 distinct variants, squads intact; panels garbled, no rain on drizzle","src":"trial/ex/e3_grades.json","time_s":17.8,"tps":null,"peak_gb":null},{"model":"klein","score":"3/5","setup":"Klein 4B q4 edit of the raw frame, strong prompts, seeds 1-2, 12 images","result":"distinct and panel correct; squads shrink to 3-6, seed 2 soldiers turn modern","src":"trial/ex/e3_grades.json","time_s":11.8,"tps":null,"peak_gb":null},{"model":"gptimg","score":"4/5","setup":"gpt-image-2 low, scene-description prompt, 6 variants, 1536x1024","result":"6 distinct variants, panel labels correct; drizzle and dusk too dark","src":"trial/ex/e3_grades.json","time_s":null,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/IP2s/zi_g3_hoarfrost.jpg","kind":"img","cap":"Z-Image, hoarfrost"},{"src":"trial/media/IP2/cloud_g3_hoarfrost.png","kind":"img","cap":"gpt-image-2, hoarfrost"},{"src":"trial/media/IP2s/zi_g1_ground_fog.jpg","kind":"img","cap":"Z-Image, ground fog","thumb":"_t/trial/media/IP2s/zi_g1_ground_fog.jpg.webp"},{"src":"trial/media/IP2/cloud_g1_ground_fog.png","kind":"img","cap":"gpt-image-2, ground fog","thumb":"_t/trial/media/IP2/cloud_g1_ground_fog.png.webp"},{"src":"trial/media/IP2s/zi_g4_blue_dusk.jpg","kind":"img","cap":"Z-Image, blue dusk","thumb":"_t/trial/media/IP2s/zi_g4_blue_dusk.jpg.webp"},{"src":"trial/media/IP2/cloud_g4_blue_dusk.png","kind":"img","cap":"gpt-image-2, blue dusk","thumb":"_t/trial/media/IP2/cloud_g4_blue_dusk.png.webp"},{"src":"trial/media/IP2/fke_g3_hoarfrost.png","kind":"img","cap":"Klein edit round 1, hoarfrost: near-identical (2/5)"},{"src":"trial/media/IP2s/fks1_g3_hoarfrost.jpg","kind":"img","cap":"Klein edit strong prompt, hoarfrost: squads shrink","thumb":"_t/trial/media/IP2s/fks1_g3_hoarfrost.jpg.webp"}]}]},{"id":"ui","title":"UI: HUD review and icon-sheet sorting","verdict":"split","conclusion":"Qwen3.6 sorts 168 icon cells at 4/5 in 68 s; UI review stays on Opus (5/5 in 8 s vs local 4/5 in 61 s).","tasks":[{"id":"ui-review","title":"UI/HUD review: ui_dropdown screenshot","experiment":"Find the UI problems on ui_dropdown (open Weapon dropdown covers Pos/Rot; 7 truth items); score out of 5, pass >= 4","local":{"model":"g31-mtp","score":"4/5"},"cloud":{"model":"opus","score":"5/5"},"winner":"cloud","why":"Opus 5/5 with 0 invented and 1 missed; local 4/5 adds 1 invented and misses 3","attempts":[{"model":"q36","score":"2/5","setup":"Qwen3.6-35B-A3B 4-bit, no thinking","result":"1 real, 1 partial, 3 invented; 4 of 7 truth items missed","src":"trial/ex/e2.json","time_s":7.9,"tps":100.4,"peak_gb":20.8},{"model":"q36","score":"1/5","setup":"Qwen3.6-35B-A3B 4-bit, thinking budget 1500","result":"0 real, 0 partial, 5 invented; 7 of 7 truth items missed","src":"trial/ex/e2.json","time_s":28.8,"tps":98.3,"peak_gb":21.3},{"model":"q38","score":"2/5","setup":"Qwen3.8-27B 4-bit, no thinking","result":"0 real, 2 partial, 3 invented; 4 of 7 truth items missed","src":"trial/ex/e2.json","time_s":23,"tps":18,"peak_gb":16.7},{"model":"q38","score":"1/5","setup":"Qwen3.8-27B 4-bit, thinking budget 2500","result":"0 real, 2 partial, 3 invented; 4 of 7 truth items missed","src":"trial/ex/e2.json","time_s":157.5,"tps":18,"peak_gb":17.1},{"model":"q38-8","score":"1/5","setup":"Qwen3.8-27B 8-bit, no thinking","result":"0 real, 1 partial, 4 invented; 4 of 7 truth items missed","src":"trial/ex/e2.json","time_s":29.4,"tps":10,"peak_gb":30.1},{"model":"g31","score":"2/5","setup":"Gemma 4 31B 4-bit, no thinking","result":"1 real, 1 partial, 3 invented; 4 of 7 truth items missed","src":"trial/ex/e2.json","time_s":17.3,"tps":14.9,"peak_gb":19.4},{"model":"g31","score":"3/5","setup":"Gemma 4 31B 4-bit, thinking budget 2500","result":"2 real, 1 partial, 1 invented; 2 of 7 truth items missed","src":"trial/ex/e2.json","time_s":76.9,"tps":14,"peak_gb":19.7},{"model":"g31","score":"4/5","setup":"Gemma 4 31B 4-bit, thinking budget 1500","result":"4 real, 0 partial, 1 invented; 3 of 7 truth items missed","src":"trial/ex/e2.json","time_s":120.2,"tps":14.2,"peak_gb":19.5},{"model":"g31-mtp","score":"4/5","setup":"Gemma 4 31B 4-bit + MTP drafter, thinking 1500","result":"3 real, 0 partial, 1 invented; 3 of 7 truth items missed","src":"trial/ex/e2.json","time_s":61.1,"tps":29.2,"peak_gb":21.8},{"model":"g26","score":"2/5","setup":"Gemma 4 26B-A4B 4-bit, no thinking","result":"0 real, 2 partial, 3 invented; 3 of 7 truth items missed","src":"trial/ex/e2.json","time_s":9.8,"tps":83.3,"peak_gb":16.2},{"model":"g26","score":"2/5","setup":"Gemma 4 26B-A4B 4-bit, thinking budget 1500","result":"1 real, 0 partial, 4 invented; 3 of 7 truth items missed","src":"trial/ex/e2.json","time_s":30.2,"tps":77,"peak_gb":16.2},{"model":"ink","score":"2/5","setup":"Inkling-2-Mini oQ4e MTP (oMLX), thinking","result":"0 real, 2 partial, 3 invented; 3 of 7 truth items missed","src":"trial/results.csv","time_s":null,"tps":53,"peak_gb":16.8},{"model":"haiku","score":"4/5","setup":"Claude Haiku 5.5, effort low","result":"3 real, 2 partial, 0 invented; 2 of 7 truth items missed","src":"trial/cloud/out/runs.jsonl","time_s":5.77,"tps":350.2,"peak_gb":null},{"model":"sonnet","score":"4/5","setup":"Claude Sonnet 5.5, effort high","result":"3 real, 2 partial, 0 invented; 1 of 7 truth items missed","src":"trial/cloud/out/runs.jsonl","time_s":12.28,"tps":267.2,"peak_gb":null},{"model":"opus","score":"5/5","setup":"Claude Opus 5.5, effort low","result":"3 real, 2 partial, 0 invented; 1 of 7 truth items missed","src":"trial/cloud/out/runs.jsonl","time_s":7.92,"tps":97.2,"peak_gb":null},{"model":"g31-mtp","score":"4/5","setup":"Gemma 4 31B + MTP, thinking findings + TRUE/FALSE visibility check","result":"4 real, 0 partial, 1 invented; 3 of 7 truth items missed","src":"trial/results.csv","time_s":814,"tps":null,"peak_gb":21.8},{"model":"g31-mtp","score":"2/5","setup":"Gemma 4 31B + MTP, 'only if certain, else NONE' + visibility check","result":"2 real, 0 partial, 0 invented; 6 of 7 truth items missed","src":"trial/results.csv","time_s":74.3,"tps":null,"peak_gb":21.8},{"model":"g31-mtp","score":"4/5","setup":"Gemma 4 31B + MTP, 3 seeds at T=0.7, keep findings seen in >= 2 seeds","result":"3 real, 0 partial, 0 invented; 0 of 7 truth items missed","src":"trial/results.csv","time_s":null,"tps":null,"peak_gb":21.8}],"media":[{"src":"trial/inputs/ui_dropdown.png","kind":"img","cap":"Input: ui_dropdown screenshot","thumb":"_t/trial/inputs/ui_dropdown.png.webp"},{"src":"trial/from-mac/trial/out/g4mtp_p4_ui_dropdown.txt","kind":"text","cap":"Gemma 4 31B+MTP answer (4/5)"},{"src":"trial/from-mac/trial/out/q36_p4_ui_dropdown.txt","kind":"text","cap":"Qwen3.6 answer, no thinking (2/5)"},{"src":"trial/cloud/out/claude-opus-5-5_p4_ui_dropdown_r1.txt","kind":"text","cap":"Opus 5.5 answer (5/5)"},{"src":"trial/cloud/out/claude-sonnet-5-5_p4_ui_dropdown_r1.txt","kind":"text","cap":"Sonnet 5.5 answer (4/5)"},{"src":"trial/cloud/out/claude-haiku-5-5_p4_ui_dropdown_r1.txt","kind":"text","cap":"Haiku 5.5 answer (4/5)"}]},{"id":"ip4-icons","title":"Sort icon sheets: combat-related cells","experiment":"List every combat-related cell on 3 icon sheets (168 cells) with caption and monochrome call; score out of 5, pass >= 4","local":{"model":"q36","score":"4/5"},"cloud":{"model":"opus","score":"5/5"},"winner":"cloud","why":"Opus 5/5 with no wrong picks; local 4/5 ties Sonnet but marks ~15 UI arrows as combat","attempts":[{"model":"g31","score":"3/5","setup":"Gemma 4 31B 4-bit, whole sheet, single pass","result":"armor 60/5/8, arrow 4/3/1, sword 38/4/2 correct/wrong/missed","src":"trial/ex/e3_grades.json","time_s":249.9,"tps":null,"peak_gb":null},{"model":"q36","score":"2/5","setup":"Qwen3.6-35B-A3B 4-bit, whole sheet","result":"armor 30/10/40, arrow 2/25/3, sword 30/10/0; truncates at 1500 tokens","src":"trial/ex/e3_grades.json","time_s":88.2,"tps":null,"peak_gb":null},{"model":"g31-mtp","score":"3/5","setup":"Gemma 4 31B + MTP, half-row crops at 2x","result":"armor 70/13/0, arrow 38/15/0, sword 40/11/0; invents icons in empty cells","src":"trial/ex/e3_grades.json","time_s":96.7,"tps":null,"peak_gb":null},{"model":"q36","score":"2/5","setup":"Qwen3.6-35B-A3B 4-bit, half-row crops at 2x","result":"armor 56/19/9, arrow 45/8/0, sword 30/10/9; drops half-rows","src":"trial/ex/e3_grades.json","time_s":103.6,"tps":null,"peak_gb":null},{"model":"q36","score":"4/5","setup":"Qwen3.6-35B-A3B 4-bit, one cell per call (crop 64x76, 4x zoom, blank cells skipped)","result":"armor 68/5/0, arrow 36/17/0, sword 41/1/0; 0 invented icons, 8 read as 5","src":"trial/ex/e3_grades.json","time_s":68,"tps":null,"peak_gb":null},{"model":"g31","score":"unrated","setup":"Gemma 4 31B 4-bit, one cell per call","result":"Metal OOM twice while E4 held memory; rerun finished 168 cells","time_s":748.8,"tps":null,"peak_gb":null},{"model":"haiku","score":"3/5","setup":"Claude Haiku 5.5, effort low","result":"armor 66/1/5, arrow 3/9/2, sword 40/2/0","src":"trial/ex/e3_grades.json","time_s":39.3,"tps":null,"peak_gb":null},{"model":"sonnet","score":"4/5","setup":"Claude Sonnet 5.5, effort high","result":"armor 73/0/0, arrow 5/2/0, sword 42/0/0","src":"trial/ex/e3_grades.json","time_s":63.9,"tps":null,"peak_gb":null},{"model":"opus","score":"5/5","setup":"Claude Opus 5.5, effort low","result":"armor 73/0/0, arrow 5/0/1, sword 42/0/0","src":"trial/ex/e3_grades.json","time_s":61.5,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/IP4/sheet_armor_shield.png","kind":"img","cap":"Input sheet: armor/shield, 73 cells","thumb":"_t/trial/media/IP4/sheet_armor_shield.png.webp"},{"src":"trial/media/IP4/sheet_arrow.png","kind":"img","cap":"Input sheet: arrow, 53 cells","thumb":"_t/trial/media/IP4/sheet_arrow.png.webp"},{"src":"trial/media/IP4/sheet_weapon_sword.png","kind":"img","cap":"Input sheet: weapon/sword, 42 cells","thumb":"_t/trial/media/IP4/sheet_weapon_sword.png.webp"},{"src":"trial/from-mac/trial/out/b38/ip4c_q36_armor_shield_table.txt","kind":"text","cap":"Qwen3.6 one-cell table, armor/shield (4/5)"},{"src":"trial/from-mac/trial/out/b38/ip4c_q36_arrow_table.txt","kind":"text","cap":"Qwen3.6 one-cell table, arrow"},{"src":"trial/cloud/out/claude-opus-5-5_ip4_arrow_r1.txt","kind":"text","cap":"Opus 5.5 answer, arrow (5/5)"},{"src":"trial/cloud/out/claude-sonnet-5-5_ip4_arrow_r1.txt","kind":"text","cap":"Sonnet 5.5 answer, arrow (4/5)"},{"src":"trial/cloud/out/claude-haiku-5-5_ip4_arrow_r1.txt","kind":"text","cap":"Haiku 5.5 answer, arrow (3/5)"}]}]},{"id":"art","title":"Art: icons, edits, concept art, cutouts","verdict":"split","conclusion":"Klein draws icons 1.9x faster at 4/5 vs cloud 5/5; cloud leads concept art 5 vs 4; rembg cutouts rate 4/5.","tasks":[{"id":"i1-icon","title":"Icon generation: bronze shield, 4 seeds","experiment":"Generate a flat bronze-shield game icon, 4 seeds, 1024x1024; score out of 5, readable at 64 px, pass >= 4","local":{"model":"klein","score":"4/5"},"cloud":{"model":"gptimg","score":"5/5"},"winner":"cloud","why":"Cloud rates 5 vs 4 for a cleaner icon; local is 1.9x faster at 7.4 vs 13.9 s per image","attempts":[{"model":"klein","score":"4/5","setup":"Klein 4B q4 (mflux), 4 steps, seeds 1-4, 1024x1024","result":"flat consistent style, copper-brown, readable at 64 px; 2 of 4 smaller","src":"trial/results.csv","time_s":7.4,"tps":null,"peak_gb":null},{"model":"zimg","score":"4/5","setup":"Z-Image Turbo q4 (mflux), 9 steps, seeds 1-4, 1024x1024","result":"consistent style; colour drifts (3 teal, 1 tan); 115 s for the batch","src":"trial/results.csv","time_s":25,"tps":null,"peak_gb":null},{"model":"qimg","score":"4/5","setup":"Qwen-Image 2.1 q4 (mflux), 30 steps, seeds 1-4, 1024x1024","result":"12x slower than Klein; sun emblem drifts on seeds 2 and 4","src":"trial/results.csv","time_s":90,"tps":null,"peak_gb":20.45},{"model":"gptimg","score":"5/5","setup":"gpt-image-2 low (omp generate_image), count=4, 1024x1024","result":"cleaner icons at $0.0049 per image","time_s":13.9,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/IMG-FK/fk_i1_1_seed_1.png","kind":"img","cap":"Klein 4B, seed 1 (4/5)","thumb":"_t/trial/media/IMG-FK/fk_i1_1_seed_1.png.webp"},{"src":"trial/media/IMG-FK/fk_i1_2_seed_2.png","kind":"img","cap":"Klein 4B, seed 2","thumb":"_t/trial/media/IMG-FK/fk_i1_2_seed_2.png.webp"},{"src":"trial/media/IMG-ZI/zi_i1_seed_1.png","kind":"img","cap":"Z-Image Turbo, seed 1 (4/5)"},{"src":"trial/media/IMG-QI/qi_i1.png","kind":"img","cap":"Qwen-Image 2.1, seed 1 (4/5)"},{"src":"trial/media/E1-CLOUD/gpt_i1_1.png","kind":"img","cap":"gpt-image-2 low, image 1 (5/5)"},{"src":"trial/media/E1-CLOUD/gpt_i1_2.png","kind":"img","cap":"gpt-image-2 low, image 2","thumb":"_t/trial/media/E1-CLOUD/gpt_i1_2.png.webp"}]},{"id":"i2-edit","title":"Icon edit: crack the shield, add an arrow","experiment":"Edit the seed-1 shield: cracked, battle-worn, arrow stuck in it, same style; score out of 5, pass >= 4","local":{"model":"klein","score":"4/5"},"cloud":{"model":"gptimg","score":"4/5"},"winner":"tie","why":"Both 4/5: Klein edits the real shield, cloud re-draws it from the text prompt","attempts":[{"model":"klein","score":"4/5","setup":"Klein 4B q4 edit (mflux), 4 steps, input seed-1 shield, 1024x1024","result":"same shape, emblem, palette and outline; cracks and arrow added; readable at 64 px","src":"trial/results.csv","time_s":16,"tps":null,"peak_gb":null},{"model":"gptimg","score":"4/5","setup":"gpt-image-2 low, text-only, count=2, 1024x1024","result":"cracked shield with arrow, re-drawn from the text prompt","src":"llm-mac-mini-m5/data/trial/examples_content.py","time_s":null,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/IMG-FK/fk_i1_1_seed_1.png","kind":"img","cap":"Input: seed-1 shield","thumb":"_t/trial/media/IMG-FK/fk_i1_1_seed_1.png.webp"},{"src":"trial/media/IMG-ED/fk_i2.png","kind":"img","cap":"Klein 4B edit: cracked, arrow stuck (4/5)"},{"src":"trial/media/E1-CLOUD/gpt_i2_1.png","kind":"img","cap":"gpt-image-2 text-only, image 1 (4/5)"},{"src":"trial/media/E1-CLOUD/gpt_i2_2.png","kind":"img","cap":"gpt-image-2 text-only, image 2","thumb":"_t/trial/media/E1-CLOUD/gpt_i2_2.png.webp"}]},{"id":"ip3-concept","title":"Concept art: 5 game scenes at 1536x1024","experiment":"Paint 5 concept scenes (ford clash, deployment board, arena traps, siege, unit roster); score out of 5, pass >= 4","local":{"model":"zimg","score":"4/5"},"cloud":{"model":"gptimg","score":"5/5"},"winner":"cloud","why":"Cloud rates 5: most prompt items and a 4x4 roster; Z-Image roster shows 10 of 16 units","attempts":[{"model":"klein","score":"3/5","setup":"Klein 4B q4, 4 steps, seeds 1-2 per scene, 1536x1024","result":"fast but sparse; deployment board red/brown not orange, roster 10-14 units not 16","src":"trial/ex/e3_grades.json","time_s":29.2,"tps":null,"peak_gb":null},{"model":"zimg","score":"4/5","setup":"Z-Image Turbo q4, 9 steps, seed 1 x5, 1536x1024","result":"team colours clear, all scene elements present; roster 10 units not 16","src":"trial/ex/e3_grades.json","time_s":50,"tps":null,"peak_gb":null},{"model":"qimg","score":"4/5","setup":"Qwen-Image 2.1 q4, 30 steps, seed 1 x5, 1536x1024","result":"dense readable armies and siege; roster 16 units in 2x8 not 4x4","src":"trial/ex/e3_grades.json","time_s":190,"tps":null,"peak_gb":20.4},{"model":"gptimg","score":"5/5","setup":"gpt-image-2 low, x5, 1536x1024","result":"most prompt items in every scene, 4x4 roster, cleanest composition","src":"trial/ex/e3_grades.json","time_s":null,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/IP3/zi_01_clash_at_the_ford.png","kind":"img","cap":"Z-Image, clash at the ford (4/5)"},{"src":"trial/media/IP3/qi_01_clash_at_the_ford.png","kind":"img","cap":"Qwen-Image, clash at the ford (4/5)"},{"src":"trial/media/IP3/fk_01_clash_at_the_ford_seed_1.png","kind":"img","cap":"Klein, clash at the ford (3/5)"},{"src":"trial/media/IP3/cloud_01_clash_at_the_ford_1.png","kind":"img","cap":"gpt-image-2, clash at the ford (5/5)"},{"src":"trial/media/IP3/zi_05_unit_roster.png","kind":"img","cap":"Z-Image, unit roster: 10 of 16 units","thumb":"_t/trial/media/IP3/zi_05_unit_roster.png.webp"},{"src":"trial/media/IP3/qi_05_unit_roster.png","kind":"img","cap":"Qwen-Image, unit roster: 2x8 grid","thumb":"_t/trial/media/IP3/qi_05_unit_roster.png.webp"},{"src":"trial/media/IP3/fk_05_unit_roster_seed_1.png","kind":"img","cap":"Klein, unit roster","thumb":"_t/trial/media/IP3/fk_05_unit_roster_seed_1.png.webp"},{"src":"trial/media/IP3/cloud_05_unit_roster_1.png","kind":"img","cap":"gpt-image-2, unit roster: 4x4 grid","thumb":"_t/trial/media/IP3/cloud_05_unit_roster_1.png.webp"}]},{"id":"ip5-cutout","title":"Background removal of 3 generated icons","experiment":"Cut 3 icons (Klein, Z-Image, Qwen-Image shields) to transparent PNG at 1024 px and 64 px; score out of 5, pass >= 4","local":{"model":"rembg","score":"4/5"},"cloud":{"model":"hf-rmbg","score":"unrated"},"winner":"local","why":"Local is rated 4/5 and about 2x faster; the hosted cutout is unrated","attempts":[{"model":"rembg","score":"4/5","setup":"rembg u2net, CPU, 3 icons at 1024 px","result":"clean cutouts on all 3 icons; first call 177.2 s incl. model download","src":"trial/ex/rounds.json","time_s":2.3,"tps":null,"peak_gb":null},{"model":"rembg","score":"unrated","setup":"rembg isnet-general-use, CPU, 3 icons","result":"hollowed the Qwen-Image shield; others clean; first call 148.6 s","src":"trial/ex/rounds.json","time_s":2.7,"tps":null,"peak_gb":null},{"model":"rembg","score":"4/5","setup":"rembg birefnet-general-lite, CPU, 3 icons","result":"clean cutouts on all 3 icons; first call 197.2 s incl. model download","src":"trial/ex/rounds.json","time_s":4.7,"tps":null,"peak_gb":null},{"model":"hf-rmbg","score":"unrated","setup":"briaai/BRIA-RMBG-2.0 (ZeroGPU), same 3 icons","result":"cutouts at 5.37 / 9.53 / 5.65 s per icon incl. upload and download","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":6.9,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/IP5/fk_i1_1_seed_1_birefnet-general-lite.png","kind":"img","cap":"rembg birefnet-lite cutout, Klein shield"},{"src":"trial/media/IP5/fk_i1_1_seed_1_birefnet-general-lite_64.png","kind":"img","cap":"rembg cutout at 64 px","thumb":"_t/trial/media/IP5/fk_i1_1_seed_1_birefnet-general-lite_64.png.webp"},{"src":"trial/media/IP5/qi_i1_birefnet-general-lite.png","kind":"img","cap":"rembg birefnet-lite cutout, Qwen shield","thumb":"_t/trial/media/IP5/qi_i1_birefnet-general-lite.png.webp"},{"src":"trial/media/IP5/qi_i1_isnet-general-use.png","kind":"img","cap":"rembg isnet cutout, Qwen shield: hollowed","thumb":"_t/trial/media/IP5/qi_i1_isnet-general-use.png.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/cutout_fk.png","kind":"img","cap":"BRIA-RMBG-2.0 hosted cutout, Klein shield"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/cutout_fk_64.png","kind":"img","cap":"BRIA-RMBG-2.0 hosted cutout at 64 px","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/cutout_fk_64.png.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/cutout_qi.png","kind":"img","cap":"BRIA-RMBG-2.0 hosted cutout, Qwen shield","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/cutout_qi.png.webp"}]}]},{"id":"3d","title":"3D: image to mesh","verdict":"local","conclusion":"Hunyuan3D-2mini makes clean meshes in 47-83 s on the Mac; hosted Hunyuan3D-2 is 3.4x faster on the figurine and 4.8x on the seven sculptures.","tasks":[{"id":"mesh-fig","title":"Figurine image to 3D mesh","experiment":"Turn a generated spearman figurine image into a mesh; score out of 5, pass >= 4","local":{"model":"hy3d","score":"4/5"},"cloud":{"model":"hf-hy3d","score":"unrated"},"winner":"tie","why":"No rated difference: both give a clean figurine mesh; hosted is 3.4x faster","attempts":[{"model":"hy3d21","score":"1/5","setup":"Hunyuan3D-2.1 MLX port (dgrauet), 50 steps, cfg 7.5, f16, figurine + shield, 3 runs","result":"VAE decode finds no surface: empty mesh on every run (f32: 203 s, 16.6 GB)","src":"trial/results.csv","time_s":133,"tps":null,"peak_gb":8.5},{"model":"hy3d","score":"4/5","setup":"Hunyuan3D-2mini PyTorch MPS f16, 30 steps, octree 256, shape only, fig_in.png","result":"clean figurine mesh, 243,142 faces; +18.8 s model load","src":"trial/from-mac/trial/out/batch35b.log","time_s":47,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, same settings, shield_in.png without alpha","result":"thick puck, 1,830,044 faces","src":"trial/from-mac/trial/out/batch35b.log","time_s":58.9,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"4/5","setup":"Hunyuan3D-2mini f16, same settings, keyed shield (shieldk_in.png)","result":"usable shield mesh, 434,048 faces","src":"trial/from-mac/trial/out/batch35c.log","time_s":50.8,"tps":null,"peak_gb":5.06},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), 30 steps, guidance 5, octree 256, fig_in.png","result":"mesh with 311,638 faces; 6.27 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":13.95,"tps":null,"peak_gb":null},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, shield","result":"blocked by the ZeroGPU runs limit","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":null,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/X-3D/fk_fig.png","kind":"img","cap":"Klein figurine image","thumb":"_t/trial/media/X-3D/fk_fig.png.webp"},{"src":"trial/media/X-3D/fig_in.png","kind":"img","cap":"Shape input to Hunyuan3D","thumb":"_t/trial/media/X-3D/fig_in.png.webp"},{"src":"trial/media/X-3D/out_hy2_fig_mps_f16.jpg","kind":"img","cap":"Hunyuan3D-2mini mesh preview, figurine (local)"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_fig.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview, figurine"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_fig.glb","kind":"glb","cap":"Hunyuan3D-2 hosted mesh, figurine (GLB)"},{"src":"trial/media/X-3D/out_hy2_shield_mps_f16.jpg","kind":"img","cap":"Hunyuan3D-2mini shield without alpha: thick puck","thumb":"_t/trial/media/X-3D/out_hy2_shield_mps_f16.jpg.webp"},{"src":"trial/media/X-3D/out_hy2_shieldk_mps_f16.jpg","kind":"img","cap":"Hunyuan3D-2mini keyed shield mesh preview","thumb":"_t/trial/media/X-3D/out_hy2_shieldk_mps_f16.jpg.webp"}]},{"id":"mesh-sculptures","title":"Seven famous sculptures from photos to mesh","experiment":"Photo to mesh for David, Discobolus, Riace, Augustus, Thinker, Nike and Perseus; time = mean per mesh","local":{"model":"hy3d","score":"7/7 meshes"},"cloud":{"model":"hf-hy3d","score":"7/7 meshes"},"winner":"hosted","why":"Both made all 7 meshes; hosted is 4.8x faster per mesh (15.6 s vs 74.9 s wall incl. upload and download), meshes unrated","attempts":[{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, David photo, birefnet-lite cutout, seed 1, 30 steps","result":"mesh produced, 154,064 faces","src":"llm-mac-mini-m5/data/last-window/trial/out/b40/art_a.log","time_s":78.1,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, Discobolus photo, birefnet-lite cutout, seed 1, 30 steps","result":"mesh produced, 216,034 faces","src":"llm-mac-mini-m5/data/last-window/trial/out/b40/art_a.log","time_s":75,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, Riace photo, birefnet-lite cutout, seed 1, 30 steps","result":"mesh produced, 94,368 faces","src":"llm-mac-mini-m5/data/last-window/trial/out/b40/art_a.log","time_s":75.4,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, Augustus photo, birefnet-lite cutout, seed 1, 30 steps","result":"mesh produced, 236,686 faces","src":"llm-mac-mini-m5/data/last-window/trial/out/b40/art_a.log","time_s":54.2,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, Thinker photo, birefnet-lite cutout, seed 1, 30 steps","result":"mesh produced, 367,704 faces","src":"llm-mac-mini-m5/data/last-window/trial/out/b40/art_b.log","time_s":83,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, Nike photo, birefnet-lite cutout, seed 1, 30 steps","result":"mesh produced, 358,412 faces","src":"llm-mac-mini-m5/data/last-window/trial/out/b40/art_b.log","time_s":79.3,"tps":null,"peak_gb":5.06},{"model":"hy3d","score":"unrated","setup":"Hunyuan3D-2mini f16, Perseus photo, birefnet-lite cutout, seed 1, 30 steps","result":"mesh produced, 221,950 faces","src":"llm-mac-mini-m5/data/last-window/trial/out/b40/art_b.log","time_s":79.6,"tps":null,"peak_gb":5.06},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, David cutout (X-3D/david_in.png)","result":"mesh produced, 243,680 faces; 6.7 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":27.815,"tps":null,"peak_gb":null},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, Discobolus cutout (X-3D/discobolus_in.png)","result":"mesh produced, 335,316 faces; 5.9 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":23.111,"tps":null,"peak_gb":null},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, Riace cutout (X-3D/riace_in.png)","result":"mesh produced, 128,560 faces; 5.8 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":12.089,"tps":null,"peak_gb":null},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, Augustus cutout (X-3D/augustus_in.png)","result":"mesh produced, 355,402 faces; 5.8 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":10.886,"tps":null,"peak_gb":null},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, Thinker cutout (X-3D/thinker_in.png)","result":"mesh produced, 639,612 faces; 6.0 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":12.27,"tps":null,"peak_gb":null},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, Nike cutout (X-3D/nike_in.png)","result":"mesh produced, 491,700 faces; 5.8 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":11.44,"tps":null,"peak_gb":null},{"model":"hf-hy3d","score":"unrated","setup":"tencent/Hunyuan3D-2 (ZeroGPU), same settings, Perseus cutout (X-3D/perseus_in.png)","result":"mesh produced, 415,310 faces; 5.9 s shape generation","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":11.316,"tps":null,"peak_gb":null}],"media":[{"src":"llm-mac-mini-m5/site/media/LW/david_photo.jpg","kind":"img","cap":"Input photo: David","thumb":"_t/llm-mac-mini-m5/site/media/LW/david_photo.jpg.webp"},{"src":"llm-mac-mini-m5/site/media/LW/david_mesh.jpg","kind":"img","cap":"Hunyuan3D-2mini mesh preview: David"},{"src":"llm-mac-mini-m5/site/media/LW/david.glb","kind":"glb","cap":"Hunyuan3D-2mini mesh: David (GLB)"},{"src":"llm-mac-mini-m5/site/media/LW/thinker_photo.jpg","kind":"img","cap":"Input photo: Thinker","thumb":"_t/llm-mac-mini-m5/site/media/LW/thinker_photo.jpg.webp"},{"src":"llm-mac-mini-m5/site/media/LW/thinker_mesh.jpg","kind":"img","cap":"Hunyuan3D-2mini mesh preview: Thinker","thumb":"_t/llm-mac-mini-m5/site/media/LW/thinker_mesh.jpg.webp"},{"src":"llm-mac-mini-m5/site/media/LW/thinker.glb","kind":"glb","cap":"Hunyuan3D-2mini mesh: Thinker (GLB)"},{"src":"llm-mac-mini-m5/site/media/LW/nike_mesh.jpg","kind":"img","cap":"Hunyuan3D-2mini mesh preview: Nike","thumb":"_t/llm-mac-mini-m5/site/media/LW/nike_mesh.jpg.webp"},{"src":"llm-mac-mini-m5/site/media/LW/nike.glb","kind":"glb","cap":"Hunyuan3D-2mini mesh: Nike (GLB)"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_david.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview: David"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_david.glb","kind":"glb","cap":"Hunyuan3D-2 hosted mesh: David (GLB)"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_discobolus.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview: Discobolus","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/mesh_discobolus.jpg.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_riace.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview: Riace","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/mesh_riace.jpg.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_augustus.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview: Augustus","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/mesh_augustus.jpg.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_thinker.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview: Thinker","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/mesh_thinker.jpg.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_thinker.glb","kind":"glb","cap":"Hunyuan3D-2 hosted mesh: Thinker (GLB)"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_nike.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview: Nike","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/mesh_nike.jpg.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_nike.glb","kind":"glb","cap":"Hunyuan3D-2 hosted mesh: Nike (GLB)"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/mesh_perseus.jpg","kind":"img","cap":"Hunyuan3D-2 hosted mesh preview: Perseus","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/mesh_perseus.jpg.webp"}]}]},{"id":"sfx","title":"SFX: sound effects","verdict":"local","conclusion":"Stable Audio 3 small-sfx makes all 4 clips in 4 s total on the Mac at 4/5; hosted made 1 of 4.","tasks":[{"id":"sfx","title":"Sound effects: clash, volley, war cry","experiment":"Make 4 clips: sword on shield (2 seeds), arrow volley, crowd war cry, 3-4 s at 44.1 kHz stereo; score out of 5","local":{"model":"sa3","score":"4/5"},"cloud":{"model":"hf-sa3","score":"unrated"},"winner":"local","why":"Local made all 4 clips in 0-3 s each; hosted made 1 of 4 before its quota ran out","attempts":[{"model":"sa3","score":"4/5","setup":"Stable Audio 3 small-sfx (mlx-audio 0.4.3), 4 clips, 44.1 kHz stereo","result":"4 clips; clash 0.1 s transient, volley impact at 1.0-1.3 s, war cry 3 s swell","src":"trial/from-mac/trial/out/batch5.log","time_s":3,"tps":null,"peak_gb":null},{"model":"hf-sa3","score":"unrated","setup":"stabilityai/stable-audio-3 small-sfx (ZeroGPU), 8 steps, cfg 1, pingpong, same 4 prompts","result":"clash seed 1 ok; 3 clips failed on ZeroGPU quota","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":5.27,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/X-SFX/sfx_clash.wav","kind":"audio","cap":"Local clash, seed 1 (Stable Audio 3)"},{"src":"trial/media/X-SFX/sfx_clash_2.wav","kind":"audio","cap":"Local clash, seed 2"},{"src":"trial/media/X-SFX/sfx_volley.wav","kind":"audio","cap":"Local arrow volley"},{"src":"trial/media/X-SFX/sfx_cry.wav","kind":"audio","cap":"Local war cry"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/sfx_clash.wav","kind":"audio","cap":"Hosted clash, seed 1 (ZeroGPU)"}]}]},{"id":"video","title":"Video: text and image to video","verdict":"local","conclusion":"LTX 2.3 gives a 5 s clip with audio in 79 s at 4/5; Wan 2.2 takes 192-224 s for a 2 s silent clip.","tasks":[{"id":"video-ltx","title":"5 s clip: spearmen advancing in mist","experiment":"Text-to-video, 5 s: line of bronze-age spearmen advancing across a misty field at dawn; score out of 5, pass >= 4","local":{"model":"ltx","score":"4/5"},"cloud":{"model":"hf-ltx","score":"unrated"},"winner":"local","why":"Only the local clip is rated 4/5; hosted is 2.8x faster but a shorter, larger, unrated clip","attempts":[{"model":"ltx","score":"4/5","setup":"LTX 2.3 22B distilled q4 (ltx-2-mlx): 8 steps + 3 refine, VAE decode 8.7 s, 704x448, 121 frames","result":"5.04 s clip at 24 fps with AAC audio; on prompt, line advances","src":"trial/results.csv","time_s":79.1,"tps":null,"peak_gb":25.08},{"model":"hf-ltx","score":"unrated","setup":"alexnasa/ltx-2-TURBO (ZeroGPU), seed 1, 704x448 requested","result":"1408x896, 73 frames, 3.04 s clip with audio","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":27.96,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/VID-LTX/ltx_v1.mp4","kind":"video","cap":"Local LTX 2.3 clip, 5.04 s with audio (4/5)"},{"src":"trial/media/VID-LTX/sheet_ltx_v1.png","kind":"img","cap":"Local LTX frames 0/40/80/120","thumb":"_t/trial/media/VID-LTX/sheet_ltx_v1.png.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/video.mp4","kind":"video","cap":"Hosted LTX-2 TURBO clip, 3.04 s with audio"}]},{"id":"video-wan","title":"Wan 2.2 text-to-video and image-to-video","experiment":"Same spearmen prompt on Wan 2.2 TI2V 5B: text-to-video, then image-to-video from a Klein first frame","local":{"model":"wan","score":"4/5"},"cloud":{"model":"hf-wan","score":"unrated"},"winner":"hosted","why":"Hosted FastWan i2v is 11.4x faster (19.659 s vs 224 s) for the same 2 s 704x448 clip, but 4 distilled steps vs 20 and unrated; only local is rated 4/5","attempts":[{"model":"wan","score":"partial","setup":"Wan 2.2 TI2V 5B mixed q8/bf16, 20 steps, --low-ram, text-to-video, 49 frames 704x448","result":"2.04 s clip without audio; soldiers malformed","src":"trial/results.csv","time_s":192.2,"tps":null,"peak_gb":20.09},{"model":"wan","score":"4/5","setup":"Wan 2.2 TI2V 5B 8-bit, image-to-video from the Klein first frame, 49 frames","result":"whole soldiers every frame, little motion, 2.04 s without audio","src":"trial/results.csv","time_s":224,"tps":null,"peak_gb":20.89},{"model":"hf-wan","score":"unrated","setup":"naxyiudu228/wan22-ti2v-5b (ZeroGPU), image-to-video from the Klein first frame, 704x448, 49 frames, seed 1, 4 steps, guidance 0","result":"2.04 s clip, 704x448, 49 frames, no audio","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":19.659,"tps":null,"peak_gb":null},{"model":"hf-wan","score":"unrated","setup":"naxyiudu228/wan22-ti2v-5b (ZeroGPU), text-to-video, 704x448, 49 frames, seed 1, 4 steps, guidance 0","result":"2.04 s clip, 704x448, 49 frames, no audio","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":23.857,"tps":null,"peak_gb":null},{"model":"hf-wan","score":"unrated","setup":"Tamnni/Wan2.2-TI2V-5B-Demo (ZeroGPU), text-to-video, official weights, 20 steps, guidance 5, 704x448, 49 frames, seed 1","result":"blocked: ZeroGPU quota (285 s requested vs 235 s left) on the free quota","src":"llm-mac-mini-m5/data/trial/cloud/media_runs.json","time_s":null,"tps":null,"peak_gb":null}],"media":[{"src":"trial/media/VID-WAN/wan_v1.mp4","kind":"video","cap":"Wan text-to-video, 2 s: malformed soldiers"},{"src":"trial/media/VID-WAN/sheet_wan_v1.png","kind":"img","cap":"Wan text-to-video frames","thumb":"_t/trial/media/VID-WAN/sheet_wan_v1.png.webp"},{"src":"trial/media/VID-WAN/wan_i2v_first.png","kind":"img","cap":"Klein first frame for image-to-video","thumb":"_t/trial/media/VID-WAN/wan_i2v_first.png.webp"},{"src":"trial/media/VID-WAN/wan_i2v.mp4","kind":"video","cap":"Wan image-to-video, 2 s: whole soldiers (4/5)"},{"src":"trial/media/VID-WAN/sheet_wan_i2v.png","kind":"img","cap":"Wan image-to-video frames","thumb":"_t/trial/media/VID-WAN/sheet_wan_i2v.png.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/wan_i2v_fast.mp4","kind":"video","cap":"Hosted FastWan image-to-video from the Klein frame, 2 s"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/wan_i2v_fast_sheet.png","kind":"img","cap":"Hosted FastWan image-to-video frames 0/16/32/48","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/wan_i2v_fast_sheet.png.webp"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/wan_t2v_fast.mp4","kind":"video","cap":"Hosted FastWan text-to-video, 2 s"},{"src":"llm-mac-mini-m5/data/trial/media/CLOUD/wan_t2v_fast_sheet.png","kind":"img","cap":"Hosted FastWan text-to-video frames 0/16/32/48","thumb":"_t/llm-mac-mini-m5/data/trial/media/CLOUD/wan_t2v_fast_sheet.png.webp"}]}]}],"scale":"1-5: 5 = as good as Opus, 4 = usable with a quick look, 3 = usable after a fix, 2 = mostly wrong, 1 = failed or empty","scenarios":[{"id":"browser3d","goal":"Local models build a six-asset web 3D viewer (images, meshes, HDR, six PBR materials) that passes 31 checks.","conclusion":["Cloud Opus 5.5 (medium) passed ALL PASS 31 in L0 alone: 33.2 min, 120 tool calls, one review round; L0P and the scoped nodes were not needed.","Local: q36 passed 31/31 only in its second node (L0P); cnx never passed, best 30/31."],"total":31,"runs":[{"id":"L0P-q36","model":"q36","site":"projects/sites/q36-L0P","passed":31,"outcome":"ALL PASS 31 (2 turns, 1 round); near-black procedural HDR, glass renders as a black silhouette"},{"id":"S_2_0-cnx","model":"cnx","site":"projects/sites/cnx-S_2_0","passed":30,"outcome":"Remaining checks: materials_differ"},{"id":"L0-opus","model":"opus","site":"projects/sites/opus-L0","passed":31,"outcome":"ALL PASS 31 at the first check (turn 1, 907 s); 1 review round (turn 2, 999 s), ALL PASS 31 again; 120 tool calls, 4 errors, input 3.66M, output 58K"}]},{"id":"vrm","goal":"Build a web VRM humanoid animation editor from one prompt with local models and with cloud Claude Opus 5.5, graded by a 33-check headless Chrome test.","conclusion":["Cloud Opus 5.5 (medium) passed ALL PASS 33 in A0 alone: 16.9 min, 43 tool calls, one reviewer round; A0F and the scoped nodes were not needed.","None of 17 graded local states reached ALL PASS 33; the reference editor passes 33/33 on the same checker."],"total":33,"runs":[{"id":"q36-c-S3","model":"q36","site":"projects/sites/anim-SA_3_gizmo-q36_c","passed":30,"outcome":"Remaining checks: shadow, export_glb, gizmo_not_exported"},{"id":"cnx-a-S3","model":"cnx","site":"projects/sites/anim-SA_3_gizmo-cnx_a","passed":23,"outcome":"Remaining checks: character_visible, shadow, gizmo_attached, gizmo_visible, scrub, export_glb, gizmo_not_exported, keys_kept, all_models_visible, errors"},{"id":"opus-A0","model":"opus","site":"projects/sites/anim-opus-A0","passed":33,"outcome":"33/33"}]}]};

const roundPools = [
  [
    {
      "title": "Describe a commit in plain English.",
      "brief": "Pick the message you would keep for a 25,000-token diff adding game audio. Weigh technical detail against readability.",
      "source": "p1-commit",
      "local": "Qwen3.6",
      "cloud": "Claude Haiku",
      "note": "The study called the task a tie. Qwen scored 4/5 and Haiku 5/5. The local message lost a point for missing the project’s commit style.",
      "l": "implement audio system with dynamic mixing and spatialization\n\n- add audio.c/h and mixer.c/h for sound playback and mixing\n- update build.sh to include SDL audio and ALSA/PulseAudio libs\n- integrate audio into main loop, HUD, and test screens",
      "c": "Add audio: sound placement, mixer, and HEARD log\n\n- Add audio model that turns world events (hits, volleys, footsteps, UI actions) into cues, binned per sound and placed with distance, pan, and reverb sends\n- Add SDL3 mixer with voice pool, looped beds, a feedback delay reverb, and a soft limiter; wire it into main_advance, SDL_AppIterate, and SDL_AppInit\n- Build SDL3 audio and link platform audio frameworks; track sysroot packages so changes to LINUX_PACKAGES trigger a re-fetch\n- Show a HEARD panel in the console and add unit and scripted tests, including a record: script command to dump a WAV",
      "id": "p1-commit"
    },
    {
      "id": "commit-ink-sonnet",
      "source": "p1-commit",
      "title": "Describe a commit in plain English.",
      "brief": "Pick the message you would keep for a 25,000-token diff adding game audio. Weigh technical detail against readability.",
      "local": "Inkling Mini",
      "cloud": "Claude Sonnet",
      "note": "Inkling Mini earned 4/5 and Claude Sonnet earned 5/5 for this commit message.",
      "l": "Add spatial audio mixer and HEARD log\n- Enable SDL audio, load and mix per-cue sounds, and record test-screen WAV captures\n- Feed audio_hear into the main loop and render a HEARD log in the console HUD\n- Track UI hover hot-key and route it through audio_hear to drive hover and select cues",
      "c": "Add spatial audio engine with SDL3 mixer and event-driven sounds\n\n- Derive sound cues from world state each tick (hits, deaths, footsteps, volleys, UI), binned and capped per sound, and positioned by pan, distance, and a Schroeder-style reverb send\n- Add a software mixer that loads WAVs, plays voices and looping beds, and ducks and limits the output. It can record to a WAV through a new `record:` screen-script token\n- Enable SDL audio in the build, with ALSA and PulseAudio sysroot packages. SDL now installs under `$SDL3/audio`, and the sysroot stamp tracks the package list\n- Show a HEARD log in the console HUD, and add `ui_hovered`/`ui_hot` so UI hover triggers a sound. Include unit tests and an audio screen script"
    },
    {
      "id": "commit-gemma-opus",
      "source": "p1-commit",
      "title": "Describe a commit in plain English.",
      "brief": "Pick the message you would keep for a 25,000-token diff adding game audio. Weigh technical detail against readability.",
      "local": "Gemma 31B+MTP",
      "cloud": "Claude Opus",
      "note": "Gemma 31B+MTP earned 4/5 and Claude Opus earned 5/5 for this commit message.",
      "l": "Implement spatial audio system and mixer\n\n- Add audio engine with distance attenuation, panning, and pooling\n- Implement a WAV-based mixer with reverb and dynamic ducking\n- Integrate audio cues into game state and UI debug logging\n- Update build system to include audio dependencies and SDL3 audio",
      "c": "Add positional audio with SDL mixer, cue binning, and reverb\n\n- Add audio module that turns world events into binned, capped, spatialized\n  cues with crowd layers, distance filtering, travel delay, and loop beds\n- Add device mixer that loads wav variants, mixes voices through\n  a diffuser/FDN reverb and limiter, and streams via SDL audio or records to wav\n- Enable SDL audio (ALSA/Pulse, CoreAudio) in a separate SDL build dir and\n  key the sysroot cache on the package list\n- Track hot UI element for hover sounds, show a HEARD log in the console,\n  and add unit and screen tests for determinism and caps"
    }
  ],
  [
    {
      "title": "Trace the console-toggle key.",
      "brief": "You asked a coding assistant to trace a keypress through the game without changing any files. Which recorded outcome would you accept?",
      "source": "scout",
      "local": "Inkling-2-Mini",
      "cloud": "Claude Haiku",
      "note": "The study gave both 5/5. Inkling located every line correctly, while Haiku finished in about a tenth of the time.",
      "l": "Trace accuracy\nEvery cited line correct.\n\nTool calls\n13\n\nElapsed time\n106.1 seconds",
      "c": "Trace accuracy\nFound the chain from devices.c through input.c to state.c. One typing line was off by one.\n\nTool calls\n3\n\nElapsed time\n10.4 seconds",
      "id": "scout"
    },
    {
      "id": "audio-history",
      "source": "p6-cached",
      "title": "Find the commit that introduced game audio.",
      "brief": "Read the answers to the same question about a long commit log. Which would you use?",
      "local": "Inkling Mini",
      "cloud": "Claude Haiku",
      "note": "Both correctly found that the commit introducing audio was outside the supplied history.",
      "l": "None of these commits added sounds — `src/audio/audio.c` already existed; they only rename/adjust it (e.g. ABILITY_KICK→MELEE, Volume→Hitcircle, and the dash-charge timing tweak in 1d46839d).",
      "c": "Not in the shown history: the audio files are only modified in these commits, never created, so the commit that added sounds is older than the visible log."
    },
    {
      "id": "dropdown-review",
      "source": "ui-review",
      "title": "Review a game settings panel.",
      "brief": "Choose the review you would use to fix a dropdown that overlaps other controls.",
      "local": "Gemma 31B+MTP",
      "cloud": "Claude Opus",
      "note": "Opus scored 5/5 and Gemma scored 4/5. The review counted one invented finding in the Gemma answer.",
      "l": "1. Overlap: Weapon dropdown menu obscures \"Pos\" and \"Rot\" labels and inputs. Fix: Position the dropdown list to open below the selection box.\n2. Unreadable text: \"L\" and \"H\" labels are too small and low contrast. Fix: Increase font size and brightness for these labels.\n3. Unreadable text: Text inside \"Pos\" and \"Rot\" input fields is too small. Fix: Increase font size and use a higher contrast color.\n4. Misalignment: Icon inside \"Muster\" button is not centered with the text. Fix: Center the icon and text within the button.",
      "c": "1. **Weapon dropdown (center-right):** The open list (Spear/Sword/Axe/Sling) overlaps the Pos/Rot fields and the color swatches, and it has no visible border or shadow, so it blends into the panel beneath. *Fix:* Add a drop shadow and a contrasting border, and darken the background behind the popup.\n\n2. **Top tab bar (World/Troops/Soldier/Combat/Examples):** The tabs are squeezed edge to edge, the selected \"Examples\" tab is only slightly brighter, and the bar is clipped at the right panel edge. *Fix:* Give the active tab a strong fill or underline, and add horizontal padding or a scroll arrow so no tab touches the edge.\n\n3. **Color picker rows (lower-left, L/C/H sliders and the \"#B9F162E\"-style hex label):** The text is tiny and low-contrast, and the hex value is unreadable at normal size. The slider tracks also vanish in a squint test. *Fix:* Increase the font size to the panel default, brighten the labels, and give the slider tracks a darker outline.\n\n4. **Morale bar (center, \"Morale 65%\"):** The label sits directly on the orange fill with similar value contrast, so it disappears when blurred. The orange fill also reads like the selected-button orange used above. *Fix:* Add a text outline or shadow, and use a distinct hue (e.g. green→red gradient) that doesn't collide with selection highlighting.\n\n5. **Help \"?\" icons and the Pos/Rot red fields (left column and center):** The \"?\" glyphs are faint grey-on-brown and are inconsistently offset from their labels. The red-tinted Pos/Rot inputs look like an error or enemy-team color. *Fix:* Align the \"?\" icons to a fixed column, raise their contrast, and use neutral input backgrounds, reserving red for team or enemy indicators."
    }
  ],
  [
    {
      "title": "Paint a clash at a river ford.",
      "brief": "Compare the composition, unit silhouettes and setting. Which concept would you hand to an artist?",
      "source": "ip3-concept",
      "local": "Z-Image Turbo",
      "cloud": "gpt-image-2",
      "note": "Across the concept-art task, the study rated Z-Image 4/5 and the cloud model 5/5.",
      "images": {
        "l": "assets/1l.webp",
        "c": "assets/1c.webp"
      },
      "id": "ip3-concept"
    },
    {
      "id": "unit-roster",
      "source": "ip3-concept",
      "title": "Lay out a roster of sixteen units.",
      "brief": "Compare the grids, silhouettes, and number of units. Which sheet would you hand to a game artist?",
      "local": "Z-Image Turbo",
      "cloud": "gpt-image-2",
      "note": "The local sheet contained 10 of 16 units. The cloud sheet used a 4 × 4 grid.",
      "images": {
        "l": "media/trial/media/IP3/zi_05_unit_roster.png",
        "c": "media/trial/media/IP3/cloud_05_unit_roster_1.png"
      }
    },
    {
      "id": "figurine",
      "source": "mesh-fig",
      "title": "Turn a figurine into a 3D mesh.",
      "brief": "Compare these renders of the generated meshes. Which shape would you keep?",
      "local": "Hunyuan3D mini",
      "cloud": "Hunyuan3D hosted",
      "note": "Both produced a clean figurine. The local mesh had 243,142 faces and the hosted mesh had 311,638.",
      "images": {
        "l": "media/trial/media/X-3D/out_hy2_fig_mps_f16.jpg",
        "c": "media/llm-mac-mini-m5/data/trial/media/CLOUD/mesh_fig.jpg"
      }
    }
  ],
  [
    {
      "title": "Hand off a two-file code edit.",
      "brief": "Both assistants edited the same files and passed the checks. Pick the recorded run you would keep for your workflow.",
      "source": "omp-edit",
      "local": "Qwen3.6",
      "cloud": "Claude Sonnet",
      "note": "Both passed. The local worker recovered from five failed edits and the study rated it 4/5. Sonnet scored 5/5.",
      "l": "Checks\nAll passed\n\nTool calls\n13, including five failed edits\n\nElapsed time\n24.4 seconds",
      "c": "Checks\nAll passed\n\nTool calls\n6, zero errors\n\nElapsed time\n14.5 seconds",
      "id": "omp-edit"
    },
    {
      "id": "rename",
      "source": "e4-rename",
      "title": "Rename a setting across four files.",
      "brief": "Choose the run you would keep for a cross-file rename with a build check.",
      "local": "Coder-Next",
      "cloud": "Claude Sonnet",
      "note": "Both scored 5/5. Coder-Next needed replace mode and took about 11 times as long.",
      "l": "Build passed. No old names remained.\n\n35 tool calls · 197 seconds",
      "c": "Build passed. All 15 lines renamed across four files.\n\n4 tool calls · 17.6 seconds"
    },
    {
      "id": "extract-helpers",
      "source": "e4-helpers",
      "title": "Extract duplicated helpers.",
      "brief": "Compare how much duplication each run removed and how long it took.",
      "local": "Coder-Next",
      "cloud": "Claude Sonnet",
      "note": "Sonnet scored 4/5 and Coder-Next scored 3/5.",
      "l": "Build passed after one feedback round. Found 1 of the 4 targeted helpers.\n\n361.4 seconds",
      "c": "Build passed with the same hash. Found 2 of the 4 targeted helpers and 3 valid extras.\n\n55 seconds"
    }
  ],
  [
    {
      "title": "Give a Bronze Age squad a voice.",
      "brief": "Write nine short lines for high, wavering and broken morale. Each line gets eight words or fewer. Avoid repeated words and modern language.",
      "source": "p5-barks",
      "local": "Inkling-2-Mini",
      "cloud": "Claude Haiku",
      "note": "Inkling passed the scripted check. Haiku failed it. The study also reports that Sonnet and Opus passed.",
      "l": "High:\nShields up. Spears steady. March!\nThunder walks with us.\nPoint true. Hold firm.\n\nWavering:\nFeet falter. Breath thins.\nDo not break. Keep eyes ahead.\nSmall doubt. Strong arms.\n\nBroken:\nPress on. Stand tall.\nHearts tighten. Dust falls.\nYield no ground. Remain.",
      "c": "High morale\n1. Hold the line, brothers! Our spears are hungry tonight!\n2. Let them see the bronze that wins our fathers' land!\n3. Stand fast, and the gods will drink their blood!\n\nWavering morale\n1. The ranks bend; someone steady the left flank!\n2. Is that thunder, or the enemy's drums approaching?\n3. Keep your shield up, though my hands shake!\n\nBroken morale\n1. Run! The chariots have reached the river!\n2. Mother, forgive me, I left my spear behind.\n3. No gods answer here; flee to the hills!",
      "id": "p5-barks"
    },
    {
      "id": "barks-qwen-sonnet",
      "source": "p5-barks",
      "title": "Give a Bronze Age squad a voice.",
      "brief": "Write nine short lines for high, wavering and broken morale. Each line gets eight words or fewer. Avoid repeated words and modern language.",
      "local": "Qwen3.6",
      "cloud": "Claude Sonnet",
      "note": "Qwen passed after a second round of checker feedback. Sonnet passed its recorded run.",
      "l": "Bronze gleams bright.\nFlesh yields soft.\nVictory is ours.\nShield hand shakes.\nBreath grows short.\nEarth drinks deep.\nDrop the weight.\nRun to life.\nSpirits flee now.",
      "c": "**High morale**\n1. \"Raise spears; the gods watch us!\"\n2. \"Bronze thirsts! Advance, brothers, and drink deep!\"\n3. \"Fathers' ashes cheer; victory's smoke already rises!\"\n\n**Wavering morale**\n1. \"Steady now! Keep points level.\"\n2. \"Why does that horn sound so faint?\"\n3. \"Spirits whisper doubt; mutter prayers, then endure.\"\n\n**Broken morale**\n1. \"Drop shafts! Flee to hills!\"\n2. \"Mercy, great king!\"\n3. \"Scatter, wretches; darkness swallows everyone!\""
    },
    {
      "id": "barks-gemma-opus",
      "source": "p5-barks",
      "title": "Give a Bronze Age squad a voice.",
      "brief": "Write nine short lines for high, wavering and broken morale. Each line gets eight words or fewer. Avoid repeated words and modern language.",
      "local": "Gemma 31B",
      "cloud": "Claude Opus",
      "note": "The study accepted Gemma’s second round by hand. The checker counted its section headers as extra lines. Opus passed the check.",
      "l": "High\nHold fast!\nBlood to gods!\nSlay every foe!\nWavering\nStand firm, brothers!\nToo many enemies!\nSteady your shafts!\nBroken\nRank fails!\nSave yourselves!\nRun toward hills!",
      "c": "**HIGH MORALE**\n1. Bronze holds! Lock shields, brothers!\n2. Gods watch us. Drive them into dust!\n3. Spears high! Our fathers fought harder foes.\n\n**WAVERING MORALE**\n4. Too many... where are those chariots?\n5. Is that smoke rising from camp?\n6. My arm shakes... how long must I stand?\n\n**BROKEN MORALE**\n7. Run! Leave everything, they're breaking through!\n8. Mother, forgive this coward son.\n9. Throw down weapons! Flee toward water!"
    }
  ],
  [
    {
      "title": "Design a bronze shield icon.",
      "brief": "Look for a simple silhouette that would still read on a small game toolbar.",
      "source": "i1-icon",
      "local": "FLUX.2 Klein",
      "cloud": "gpt-image-2",
      "note": "The study scored Klein 4/5 and the cloud image 5/5. Klein took 7.4 seconds per image versus 13.9 seconds for cloud.",
      "images": {
        "l": "assets/3l.webp",
        "c": "assets/3c.webp"
      },
      "id": "i1-icon"
    },
    {
      "id": "damaged-shield",
      "source": "i2-edit",
      "title": "Crack a shield and add an arrow.",
      "brief": "Choose the damaged shield you would use as an inventory icon.",
      "local": "FLUX.2 Klein",
      "cloud": "gpt-image-2",
      "note": "Both earned 4/5. Klein edited the original image and the cloud model redrew it from text.",
      "images": {
        "l": "media/trial/media/IMG-ED/fk_i2.png",
        "c": "media/trial/media/E1-CLOUD/gpt_i2_1.png"
      }
    },
    {
      "id": "shield-cutout",
      "source": "ip5-cutout",
      "title": "Cut out a shield for the inventory.",
      "brief": "Inspect the outline and empty space around each shield. Which cutout would you ship?",
      "local": "rembg",
      "cloud": "BRIA hosted",
      "note": "The local background-removal trial earned 4/5. The hosted cutouts were not graded.",
      "images": {
        "l": "media/trial/media/IP5/fk_i1_1_seed_1_birefnet-general-lite.png",
        "c": "media/llm-mac-mini-m5/data/trial/media/CLOUD/cutout_fk.png"
      }
    }
  ],
  [
    {
      "title": "Repaint the battlefield.",
      "brief": "Give the same game frame a cold, grim atmosphere. Look closely at the squads and the labels in the interface.",
      "source": "ip1-rerender",
      "local": "FLUX.2 Klein",
      "cloud": "gpt-image-2",
      "note": "Both earned 4/5. The study found two garbled local labels and thinner squads in the cloud output.",
      "images": {
        "l": "assets/4l.webp",
        "c": "assets/4c.webp"
      },
      "id": "ip1-rerender"
    },
    {
      "id": "golden-hour",
      "source": "ip1-rerender",
      "title": "Repaint the battlefield at golden hour.",
      "brief": "Which image changes the lighting while keeping the squads and interface readable?",
      "local": "FLUX.2 Klein",
      "cloud": "gpt-image-2",
      "note": "Across the five lighting treatments, the study rated both approaches 4/5.",
      "images": {
        "l": "media/trial/media/IP1r/fke_2_golden_hour.png",
        "c": "media/trial/media/IP1/cloud_2_golden_hour.png"
      }
    },
    {
      "id": "ground-fog",
      "source": "ip2-variants",
      "title": "Add ground fog to a battlefield.",
      "brief": "Compare the fog, unit visibility, and interface. Which variant would you use?",
      "local": "Z-Image Turbo",
      "cloud": "gpt-image-2",
      "note": "Both scored 4/5 across six variants. Z-Image kept the squads intact but garbled panel text.",
      "images": {
        "l": "media/trial/media/IP2s/zi_g1_ground_fog.jpg",
        "c": "media/trial/media/IP2/cloud_g1_ground_fog.png"
      }
    }
  ]
];

const trialOutcomes = {
 "p3-ring/q36": {
  "src": "outcomes/p3-ring/q36/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/q38": {
  "src": "outcomes/p3-ring/q38/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/q38-8": {
  "src": "outcomes/p3-ring/q38-8/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/g31": {
  "src": "outcomes/p3-ring/g31/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/g31-mtp": {
  "src": "outcomes/p3-ring/g31-mtp/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/g26": {
  "src": "outcomes/p3-ring/g26/ring.c",
  "label": "Ring buffer · single-pass run"
 },
 "p3-ring/ink": {
  "src": "outcomes/p3-ring/ink/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/cnx": {
  "src": "outcomes/p3-ring/cnx/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/haiku": {
  "src": "outcomes/p3-ring/haiku/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/sonnet": {
  "src": "outcomes/p3-ring/sonnet/ring.c",
  "label": "Ring buffer · C source"
 },
 "p3-ring/opus": {
  "src": "outcomes/p3-ring/opus/ring.c",
  "label": "Ring buffer · C source"
 },
 "p7-color/q36": {
  "src": "outcomes/p7-color/q36/answer.txt",
  "label": "Generated header and source"
 },
 "p7-color/q38": {
  "src": "outcomes/p7-color/q38/answer.txt",
  "label": "Generated header and source"
 },
 "p7-color/q38-8": {
  "src": "outcomes/p7-color/q38-8/answer.txt",
  "label": "Generated header and source"
 },
 "p7-color/g31": {
  "src": "outcomes/p7-color/g31/answer.txt",
  "label": "Generated header and source"
 },
 "p7-color/g31-mtp": {
  "src": "outcomes/p7-color/g31-mtp/answer.txt",
  "label": "Generated header and source"
 },
 "p7-color/g26": {
  "src": "outcomes/p7-color/g26/answer.txt",
  "label": "Generated header and source"
 },
 "p7-color/cnx": {
  "src": "outcomes/p7-color/cnx/answer.txt",
  "label": "Generated header and source"
 },
 "p7-color/ink": {
  "src": "trial/from-mac/trial/out/ink_p7l.txt",
  "label": "Generated header and source"
 },
 "p7-color/haiku": {
  "src": "trial/cloud/out/claude-haiku-5-5_p7_r1.txt",
  "label": "Generated header and source"
 },
 "p7-color/sonnet": {
  "src": "trial/cloud/out/claude-sonnet-5-5_p7_r1.txt",
  "label": "Generated header and source"
 },
 "p7-color/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p7_r1.txt",
  "label": "Generated header and source"
 },
 "omp-edit/q36": {
  "src": "trial/from-mac/trial/role2/q36/color.c",
  "label": "Qwen3.6 edited color.c (ALL PASS)"
 },
 "omp-edit/ink": {
  "src": "trial/from-mac/trial/role2/ink/color.c",
  "label": "Inkling-2-Mini edited color.c (ALL PASS)"
 },
 "omp-edit/cnx": {
  "src": "outcomes/omp-edit/cnx/color.c",
  "label": "Edited color.c"
 },
 "omp-edit/sonnet": {
  "src": "outcomes/omp-edit/sonnet/color.c",
  "label": "Edited color.c"
 },
 "omp-edit/haiku": {
  "src": "outcomes/omp-edit/haiku/color.c",
  "label": "Edited color.c"
 },
 "e4-rename/q36": {
  "src": "trial/e4/L1/q36/diff.patch",
  "label": "Qwen3.6 rename diff: build fails"
 },
 "e4-rename/sonnet": {
  "src": "trial/e4/L1/sonnet/diff.patch",
  "label": "Sonnet 5.5 rename diff: 15 lines, builds"
 },
 "e4-rename/opus": {
  "src": "trial/e4/L1/opus/diff.patch",
  "label": "Opus 5.5 rename diff: 15 lines, builds"
 },
 "e4-rename/cnx": {
  "src": "trial/e4/r2/a4_cnx_replace_fb/L1/cnx/diff.patch",
  "label": "Coder-Next replace-mode rename diff: green"
 },
 "e4-perf/q36": {
  "src": "trial/e4/L2/q36/diff.patch",
  "label": "Qwen3.6 perf diff: does not compile"
 },
 "e4-perf/sonnet": {
  "src": "trial/e4/L2/sonnet/diff.patch",
  "label": "Sonnet 5.5 perf diff: builds"
 },
 "e4-perf/opus": {
  "src": "trial/e4/L2/opus/answer.md",
  "label": "Opus 5.5 perf ranking of the top costs"
 },
 "e4-perf/cnx": {
  "src": "trial/e4/r2/a4_cnx_replace_fb/L2/cnx/answer.md",
  "label": "Coder-Next perf answer"
 },
 "e4-helpers/q36": {
  "src": "trial/e4/L3/q36/diff.patch",
  "label": "Qwen3.6 diff: dropped '* drain', guards fail"
 },
 "e4-helpers/sonnet": {
  "src": "trial/e4/L3/sonnet/diff.patch",
  "label": "Sonnet 5.5 helper-extraction diff: builds"
 },
 "e4-helpers/opus": {
  "src": "trial/e4/L3/opus/diff.patch",
  "label": "Opus 5.5 helper-extraction diff: builds"
 },
 "e4-helpers/cnx": {
  "src": "trial/e4/r2/a4_cnx_replace_fb/L3/cnx/diff.patch",
  "label": "Coder-Next replace-mode diff: 1 of 4 helpers"
 },
 "e4-lockstep/q36": {
  "src": "trial/e4/L4/q36/diff.patch",
  "label": "Qwen3.6 diff: build.sh breakage"
 },
 "e4-lockstep/sonnet": {
  "src": "trial/e4/L4/sonnet/diff.patch",
  "label": "Sonnet 5.5 lockstep diff: test passes"
 },
 "e4-lockstep/opus": {
  "src": "trial/e4/L4/opus/diff.patch",
  "label": "Opus 5.5 lockstep diff: own assertion fails"
 },
 "e4-lockstep/cnx": {
  "src": "trial/e4/r2/a4_cnx_replace_fb/L4/cnx/diff.patch",
  "label": "Coder-Next lockstep diff: own asserts fail"
 },
 "p1-commit/q36": {
  "src": "outcomes/p1-commit/q36/answer.txt",
  "label": "Qwen3.6 commit message (cold)"
 },
 "p1-commit/ink": {
  "src": "trial/from-mac/trial/out/ink_p1.txt",
  "label": "Inkling-2-Mini commit message"
 },
 "p1-commit/g26": {
  "src": "outcomes/p1-commit/g26/answer.txt",
  "label": "g26_p1.txt"
 },
 "p1-commit/g31-mtp": {
  "src": "outcomes/p1-commit/g31-mtp/answer.txt",
  "label": "Gemma 4 31B + MTP commit message"
 },
 "p1-commit/q38-8": {
  "src": "outcomes/p1-commit/q38-8/answer.txt",
  "label": "q388_p1.txt"
 },
 "p1-commit/cnx": {
  "src": "outcomes/p1-commit/cnx/answer.txt",
  "label": "cnx_p1.txt"
 },
 "p1-commit/haiku": {
  "src": "trial/cloud/out/claude-haiku-5-5_p1_r1.txt",
  "label": "Haiku 5.5 commit message"
 },
 "p1-commit/sonnet": {
  "src": "trial/cloud/out/claude-sonnet-5-5_p1_r1.txt",
  "label": "Sonnet 5.5 commit message"
 },
 "p1-commit/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p1_r1.txt",
  "label": "Opus 5.5 commit message"
 },
 "scout/haiku": {
  "src": "outcomes/scout/haiku/answer.md",
  "label": "Final answer"
 },
 "scout/q36": {
  "src": "outcomes/scout/q36/answer.md",
  "label": "Final answer"
 },
 "scout/ink": {
  "src": "outcomes/scout/ink/answer.md",
  "label": "Final answer"
 },
 "p6-cached/q36": {
  "src": "trial/from-mac/trial/out/om_q36_p6a.txt",
  "label": "om_q36_p6a.txt"
 },
 "p6-cached/ink": {
  "src": "trial/from-mac/trial/out/ink_p6c.txt",
  "label": "Inkling-2-Mini cached answer (correct)"
 },
 "p6-cached/haiku": {
  "src": "trial/cloud/out/claude-haiku-5-5_p6_r1.txt",
  "label": "Haiku 5.5 answer"
 },
 "p6-cached/sonnet": {
  "src": "trial/cloud/out/claude-sonnet-5-5_p6_r1.txt",
  "label": "Sonnet 5.5 answer"
 },
 "p6-cached/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p6_r1.txt",
  "label": "Opus 5.5 answer"
 },
 "p2-recall/q36": {
  "src": "outcomes/p2-recall/q36/answers.txt",
  "label": "Commit-by-commit answers"
 },
 "p2-recall/q38": {
  "src": "outcomes/p2-recall/q38/answer.txt",
  "label": "q38_p2.txt"
 },
 "p2-recall/g26": {
  "src": "outcomes/p2-recall/g26/answer.txt",
  "label": "g26_p2.txt"
 },
 "p2-recall/g31-mtp": {
  "src": "outcomes/p2-recall/g31-mtp/answer.txt",
  "label": "Gemma 4 31B + MTP single pass: 5 of 8"
 },
 "p2-recall/haiku": {
  "src": "trial/cloud/out/claude-haiku-5-5_p2_r1.txt",
  "label": "Haiku 5.5 single-pass answer"
 },
 "p2-recall/sonnet": {
  "src": "trial/cloud/out/claude-sonnet-5-5_p2_r1.txt",
  "label": "claude-sonnet-5-5_p2_r1.txt"
 },
 "p2-recall/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p2_r1.txt",
  "label": "Opus 5.5 single-pass answer"
 },
 "planning/cnx": {
  "src": "trial/e4/r2/a4_cnx_replace_fb/L4/cnx/answer.md",
  "label": "Coder-Next L4 plan: 4 phases"
 },
 "planning/sonnet": {
  "src": "trial/e4/L4/sonnet/answer.md",
  "label": "Sonnet 5.5 L4 plan and step 1"
 },
 "p5-barks/q36": {
  "src": "outcomes/p5-barks/q36/barks.txt",
  "label": "Generated barks · round 2"
 },
 "p5-barks/q38": {
  "src": "outcomes/p5-barks/q38/answer.txt",
  "label": "q38_p5.txt"
 },
 "p5-barks/q38-8": {
  "src": "outcomes/p5-barks/q38-8/answer.txt",
  "label": "q388_p5.txt"
 },
 "p5-barks/g31": {
  "src": "outcomes/p5-barks/g31/barks.txt",
  "label": "Generated barks · round 2"
 },
 "p5-barks/g26": {
  "src": "outcomes/p5-barks/g26/answer.txt",
  "label": "g26_p5.txt"
 },
 "p5-barks/cnx": {
  "src": "outcomes/p5-barks/cnx/answer.txt",
  "label": "Coder-Next barks: iron anachronism"
 },
 "p5-barks/ink": {
  "src": "trial/from-mac/trial/out/ink_p5b.txt",
  "label": "Inkling-2-Mini barks: passes the check"
 },
 "p5-barks/haiku": {
  "src": "trial/cloud/out/claude-haiku-5-5_p5_r1.txt",
  "label": "Haiku 5.5 barks: fails"
 },
 "p5-barks/sonnet": {
  "src": "trial/cloud/out/claude-sonnet-5-5_p5_r1.txt",
  "label": "Sonnet 5.5 barks: passes"
 },
 "p5-barks/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p5_r1.txt",
  "label": "Opus 5.5 barks: passes"
 },
 "e2-review/q36": {
  "src": "outcomes/e2-review/q36/answer.txt",
  "label": "UI dropdown · whole-image review"
 },
 "e2-review/q38": {
  "src": "outcomes/e2-review/q38/findings.txt",
  "label": "Recorded review findings · gore_clash"
 },
 "e2-review/q38-8": {
  "src": "outcomes/e2-review/q38-8/findings.txt",
  "label": "Recorded review findings · gore_clash"
 },
 "e2-review/g31": {
  "src": "outcomes/e2-review/g31/findings.txt",
  "label": "Recorded review findings · gore_clash"
 },
 "e2-review/g31-mtp": {
  "src": "outcomes/e2-review/g31-mtp/answer.txt",
  "label": "Gemma 4 31B+MTP answer, gore_clash"
 },
 "e2-review/g26": {
  "src": "outcomes/e2-review/g26/findings.txt",
  "label": "Recorded review findings · gore_clash"
 },
 "e2-review/ink": {
  "src": "outcomes/e2-review/ink/findings.txt",
  "label": "Recorded review findings · gore_clash"
 },
 "e2-review/haiku": {
  "src": "outcomes/e2-review/haiku/findings.txt",
  "label": "Recorded review findings · gore_clash"
 },
 "e2-review/sonnet": {
  "src": "outcomes/e2-review/sonnet/findings.txt",
  "label": "Recorded review findings · gore_clash"
 },
 "e2-review/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p4_gore_clash_r1.txt",
  "label": "Opus 5.5 answer, gore_clash"
 },
 "e2-consensus/g31-mtp": {
  "src": "outcomes/e2-consensus/g31-mtp/answer.txt",
  "label": "Gemma consensus seed 12, gore_clash: 3 real"
 },
 "e2-consensus/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p4_gore_clash_r1.txt",
  "label": "Opus 5.5 answer, gore_clash"
 },
 "ip1-rerender/klein": {
  "src": "trial/media/IP1r/fke_4_grim_cold.png",
  "label": "Klein edit, grim_cold (4/5)"
 },
 "ip1-rerender/qimg-edit": {
  "src": "trial/media/IP1r/qe_4_grim_cold.png",
  "label": "Qwen-Image-Edit, grim_cold: camera drift (2/5)"
 },
 "ip1-rerender/gptimg": {
  "src": "trial/media/IP1/cloud_4_grim_cold.png",
  "label": "gpt-image-2, grim_cold (4/5)"
 },
 "ip2-variants/klein": {
  "src": "trial/media/IP2/fke_g3_hoarfrost.png",
  "label": "Klein edit round 1, hoarfrost: near-identical (2/5)"
 },
 "ip2-variants/zimg": {
  "src": "trial/media/IP2s/zi_g3_hoarfrost.jpg",
  "label": "Z-Image, hoarfrost"
 },
 "ip2-variants/gptimg": {
  "src": "trial/media/IP2/cloud_g3_hoarfrost.png",
  "label": "gpt-image-2, hoarfrost"
 },
 "ui-review/q36": {
  "src": "outcomes/ui-review/q36/answer.txt",
  "label": "Qwen3.6 answer, no thinking (2/5)"
 },
 "ui-review/q38": {
  "src": "outcomes/ui-review/q38/findings.txt",
  "label": "Recorded review findings · ui_dropdown"
 },
 "ui-review/q38-8": {
  "src": "outcomes/ui-review/q38-8/findings.txt",
  "label": "Recorded review findings · ui_dropdown"
 },
 "ui-review/g31": {
  "src": "outcomes/ui-review/g31/findings.txt",
  "label": "Recorded review findings · ui_dropdown"
 },
 "ui-review/g31-mtp": {
  "src": "outcomes/ui-review/g31-mtp/answer.txt",
  "label": "Gemma 4 31B+MTP answer (4/5)"
 },
 "ui-review/g26": {
  "src": "outcomes/ui-review/g26/findings.txt",
  "label": "Recorded review findings · ui_dropdown"
 },
 "ui-review/ink": {
  "src": "outcomes/ui-review/ink/findings.txt",
  "label": "Recorded review findings · ui_dropdown"
 },
 "ui-review/haiku": {
  "src": "trial/cloud/out/claude-haiku-5-5_p4_ui_dropdown_r1.txt",
  "label": "Haiku 5.5 answer (4/5)"
 },
 "ui-review/sonnet": {
  "src": "trial/cloud/out/claude-sonnet-5-5_p4_ui_dropdown_r1.txt",
  "label": "Sonnet 5.5 answer (4/5)"
 },
 "ui-review/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_p4_ui_dropdown_r1.txt",
  "label": "Opus 5.5 answer (5/5)"
 },
 "ip4-icons/q36": {
  "src": "trial/from-mac/trial/out/b38/ip4c_q36_armor_shield_table.txt",
  "label": "Qwen3.6 one-cell table, armor/shield (4/5)"
 },
 "ip4-icons/haiku": {
  "src": "trial/cloud/out/claude-haiku-5-5_ip4_arrow_r1.txt",
  "label": "Haiku 5.5 answer, arrow (3/5)"
 },
 "ip4-icons/sonnet": {
  "src": "trial/cloud/out/claude-sonnet-5-5_ip4_arrow_r1.txt",
  "label": "Sonnet 5.5 answer, arrow (4/5)"
 },
 "ip4-icons/opus": {
  "src": "trial/cloud/out/claude-opus-5-5_ip4_arrow_r1.txt",
  "label": "Opus 5.5 answer, arrow (5/5)"
 },
 "i1-icon/klein": {
  "src": "trial/media/IMG-FK/fk_i1_1_seed_1.png",
  "label": "Klein 4B, seed 1 (4/5)"
 },
 "i1-icon/zimg": {
  "src": "trial/media/IMG-ZI/zi_i1_seed_1.png",
  "label": "Z-Image Turbo, seed 1 (4/5)"
 },
 "i1-icon/qimg": {
  "src": "trial/media/IMG-QI/qi_i1.png",
  "label": "Qwen-Image 2.1, seed 1 (4/5)"
 },
 "i1-icon/gptimg": {
  "src": "trial/media/E1-CLOUD/gpt_i1_1.png",
  "label": "gpt-image-2 low, image 1 (5/5)"
 },
 "i2-edit/klein": {
  "src": "trial/media/IMG-ED/fk_i2.png",
  "label": "Klein 4B edit: cracked, arrow stuck (4/5)"
 },
 "i2-edit/gptimg": {
  "src": "trial/media/E1-CLOUD/gpt_i2_1.png",
  "label": "gpt-image-2 text-only, image 1 (4/5)"
 },
 "ip3-concept/klein": {
  "src": "trial/media/IP3/fk_01_clash_at_the_ford_seed_1.png",
  "label": "Klein, clash at the ford (3/5)"
 },
 "ip3-concept/zimg": {
  "src": "trial/media/IP3/zi_01_clash_at_the_ford.png",
  "label": "Z-Image, clash at the ford (4/5)"
 },
 "ip3-concept/qimg": {
  "src": "trial/media/IP3/qi_01_clash_at_the_ford.png",
  "label": "Qwen-Image, clash at the ford (4/5)"
 },
 "ip3-concept/gptimg": {
  "src": "trial/media/IP3/cloud_01_clash_at_the_ford_1.png",
  "label": "gpt-image-2, clash at the ford (5/5)"
 },
 "ip5-cutout/rembg": {
  "src": "trial/media/IP5/fk_i1_1_seed_1_birefnet-general-lite.png",
  "label": "rembg birefnet-lite cutout, Klein shield"
 },
 "ip5-cutout/hf-rmbg": {
  "src": "llm-mac-mini-m5/data/trial/media/CLOUD/cutout_fk.png",
  "label": "BRIA-RMBG-2.0 hosted cutout, Klein shield"
 },
 "mesh-fig/hy3d": {
  "src": "trial/media/X-3D/out_hy2_fig_mps_f16.jpg",
  "label": "Hunyuan3D-2mini mesh preview, figurine (local)"
 },
 "mesh-fig/hf-hy3d": {
  "src": "llm-mac-mini-m5/data/trial/media/CLOUD/mesh_fig.jpg",
  "label": "Hunyuan3D-2 hosted mesh preview, figurine"
 },
 "mesh-sculptures/hy3d": {
  "src": "llm-mac-mini-m5/site/media/LW/david_mesh.jpg",
  "label": "Hunyuan3D-2mini mesh preview: David"
 },
 "mesh-sculptures/hf-hy3d": {
  "src": "llm-mac-mini-m5/data/trial/media/CLOUD/mesh_david.jpg",
  "label": "Hunyuan3D-2 hosted mesh preview: David"
 },
 "sfx/sa3": {
  "src": "trial/media/X-SFX/sfx_clash.wav",
  "label": "Local clash, seed 1 (Stable Audio 3)"
 },
 "sfx/hf-sa3": {
  "src": "llm-mac-mini-m5/data/trial/media/CLOUD/sfx_clash.wav",
  "label": "Hosted clash, seed 1 (ZeroGPU)"
 },
 "video-ltx/ltx": {
  "src": "trial/media/VID-LTX/ltx_v1.mp4",
  "label": "Local LTX 2.3 clip, 5.04 s with audio (4/5)"
 },
 "video-ltx/hf-ltx": {
  "src": "llm-mac-mini-m5/data/trial/media/CLOUD/video.mp4",
  "label": "Hosted LTX-2 TURBO clip, 3.04 s with audio"
 },
 "video-wan/wan": {
  "src": "trial/media/VID-WAN/wan_i2v.mp4",
  "label": "Wan image-to-video, 2 s: whole soldiers (4/5)"
 },
 "video-wan/hf-wan": {
  "src": "llm-mac-mini-m5/data/trial/media/CLOUD/wan_i2v_fast.mp4",
  "label": "Hosted FastWan image-to-video from the Klein frame, 2 s"
 }
};
