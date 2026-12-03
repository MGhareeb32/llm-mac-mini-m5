# Final analysis: data only measurable on the Mac (pulled 2026-12-02 16:35-16:50 CET)

Machine: Mac17,16, Apple M5 Pro, 15 cores, 64 GiB (68,719,476,736 B), macOS 27.0 (26A425), booted 2026-11-30 11:33 CET, never rebooted during the trial (uptime 2 d 5 h at pull). Disk at pull: 926 GiB, 525 GiB used (60 %), of which `~/.omlx` 357 GB (SSD KV cache) and HF models 87 GB.

Sources (all under `trial/ladder/from-mac/final/`): `home/.omlx/usage.sqlite3` (oMLX hourly usage table), `home/.omlx/logs/server.log` (02:55-15:47 CET, 23,556 lines), `live/stats.json` + `live/omlx_api_status.json` (oMLX counters), `live/syslog_mem.txt.gz` (last 30,000 of 139,758 unified-log lines matching jetsam/memorystatus/thermal/swapfile since 2026-12-01 01:00), `live/diag/` (DiagnosticReports), `live/vm_stat.txt`, `live/sysctl.txt`, `home/trial/lad/anim/monitor.log` (complete), all `macmon.jsonl` (5 s samples). None of these figures are in the three reports.

## 1. oMLX throughput per hour (usage.sqlite3, oMLX 0.8.4, server pid 19304)

Times CET. Uncached prefill = (prompt - cached) / prefill_seconds. Generation tok/s is per-request (generation_seconds is summed over concurrent requests, so hours with 2-3 parallel sessions show lower per-request speed, not lower machine throughput).

| hour (CET) | model | req | prompt tok | cached % | uncached prefill tok/s | completion tok | gen tok/s | mean req s |
|---|---|---|---|---|---|---|---|---|
| 12-02 02:00 | Qwen3.6-35B-A3B | 2 | 1,828 | 49.7 | 1097 | 4,580 | 119.3 | 19.6 |
| 12-02 03:00 | Qwen3.6-35B-A3B | 72 | 1,788,622 | 96.7 | 1266 | 14,562 | 92.4 | 2.8 |
| 12-02 04:00 | Qwen3.6-35B-A3B | 143 | 5,915,427 | 90.8 | 624 | 32,758 | 21.4 | 16.8 |
| 12-02 05:00 | Qwen3.6-35B-A3B | 275 | 10,249,349 | 92.6 | 1295 | 113,954 | 82.6 | 7.1 |
| 12-02 06:00 | Qwen3-Coder-Next | 119 | 3,844,070 | 93.9 | 609 | 28,351 | 55.2 | 7.5 |
| 12-02 06:00 | Qwen3.6-35B-A3B | 57 | 1,838,554 | 77.9 | 1341 | 15,242 | 68.8 | 9.2 |
| 12-02 07:00 | Qwen3-Coder-Next | 296 | 13,877,959 | 97.1 | 605 | 61,175 | 51.0 | 6.3 |
| 12-02 08:00 | Qwen3-Coder-Next | 226 | 8,596,827 | 95.9 | 676 | 45,113 | 52.9 | 6.1 |
| 12-02 08:00 | Qwen3.6-35B-A3B | 12 | 20,453 | 0.0 | 1096 | 5,615 | 118.8 | 5.5 |
| 12-02 09:00 | Qwen3-Coder-Next | 189 | 6,498,498 | 94.8 | 698 | 98,500 | 55.9 | 11.9 |
| 12-02 09:00 | Qwen3.6-35B-A3B | 14 | 35,756 | 4.3 | 898 | 2,927 | 87.1 | 5.1 |
| 12-02 10:00 | Qwen3-Coder-Next | 14 | 618,481 | 84.1 | 691 | 23,296 | 53.2 | 41.4 |
| 12-02 10:00 | Qwen3.6-35B-A3B | 2 | 3,102 | 9.8 | 532 | 453 | 83.5 | 5.3 |
| 12-02 11:00 | Qwen3-Coder-Next | 480 | 19,754,632 | 97.3 | 431 | 69,847 | 46.2 | 5.7 |
| 12-02 12:00 | Qwen3-Coder-Next | 459 | 18,978,533 | 96.5 | 523 | 71,523 | 50.7 | 5.8 |
| 12-02 13:00 | Qwen3-Coder-Next | 201 | 8,369,787 | 97.3 | 641 | 26,481 | 53.8 | 4.2 |
| 12-02 13:00 | Qwen3.6-35B-A3B | 380 | 15,879,423 | 96.9 | 903 | 126,591 | 36.7 | 10.5 |
| 12-02 14:00 | Qwen3.6-35B-A3B | 565 | 23,320,062 | 96.3 | 928 | 212,178 | 34.4 | 12.6 |
| 12-02 15:00 | Qwen3.6-35B-A3B | 351 | 13,341,688 | 94.4 | 1011 | 168,856 | 47.3 | 12.3 |
| **total** | Qwen3.6-35B-A3B | 1873 | 72,394,264 | 94.6 | 962 | 697,716 | 42.0 | 11.0 |
| **total** | Qwen3-Coder-Next | 1984 | 80,538,787 | 96.5 | 564 | 424,286 | 51.8 | 6.7 |

Findings:
- Agent workloads are prefill-dominated: 152.9 M prompt tokens vs 1.12 M completion tokens (136:1). The SSD/prefix cache served 95.6 % of prompt tokens; without it the 3,857 requests would have needed ~61 h of prefill at the measured uncached rates instead of the 2.5 h measured.
- Uncached prefill: Qwen3.6-35B-A3B ~960 tok/s, Coder-Next ~560 tok/s. Solo generation: Qwen3.6 82-119 tok/s, Coder-Next 51-56 tok/s; with 2-3 parallel sessions Qwen3.6 drops to 34-47 tok/s per request.
- Counter cross-check: `stats.json` (all-time) 3,827 requests / 151.6 M prompt / 1.105 M completion; the sqlite hourly table sums to 3,857 / 152.9 M / 1.122 M (it also counts the in-flight hour after the last stats flush). The live server (`/api/status`, uptime 10.3 h since 06:18 CET) reports 3,320 requests, cache efficiency 96.2 %, avg prefill 685.9 tok/s, avg generation 43.9 tok/s, model memory 19.95 of 52.10 GB ceiling.

## 2. Memory failures seen by the OS and by oMLX

- Metal GPU out-of-memory (`kIOGPUCommandBufferCallbackErrorOutOfMemory`) in the unified log, by minute and process: 145 events. Dec 1 19:57-21:59 CET: 143 events across 7 Python processes (the original trial's mlx_lm/mlx_vlm runs: Gemma 31B IP4/E2 next to the E4 Coder-Next agent, as log.md 20:40-22:01 notes; main pid 42111 had 94). Dec 2: only 2 events, both 11:16:22 in omlx-server 19304 = the VRM ladder A0 cnx_a + cnx_b parallel run that killed cnx_b (monitor.log 11:16:50).
- No jetsam kill of any trial process: all 1,717 `memorystatus: killing` lines are `idle-exit` of idle system daemons (e.g. a burst 08:37:29-43 on Dec 2). The only JetsamEvent report is 2026-11-30 02:26, before the run.
- oMLX server.log (Dec 2 02:55-15:47): 5 ERROR lines, all the 11:16:22 Metal OOM; 459 WARNING: 201 "Prefill above max_bytes", 137 HTTP refusals "Coder-Next does not fit under the dynamic memory ceiling", 21 hard-pressure aborts ("aborted N request(s) on Coder-Next and kept model loaded"), 18+3 prefill rejections at the hard watermark, 13 "Cannot load Coder-Next: projected memory would exceed ceiling", 9 prefill-guard rejections, 9 evictions of Coder-Next under hard pressure, 2 "Cannot load Qwen3.6" (metal_cap). So oMLX refused or aborted ~200 requests instead of crashing; the agents saw these as errors/retries, which the reports count only indirectly.
- Swap: vm.swapusage at pull 781 MB used of 2 GB; lifetime 27.9 M swap-outs / 18.1 M swap-ins (16 KiB pages = ~457 GB out / ~296 GB in since boot; log.md 20:55 Dec 1 noted swap 15.0 of 15.4 GB). Swapfiles were recreated at Dec 2 06:54, 08:16 and 08:37. Compressor: 213 M pages compressed since boot.

## 3. Memory and power timeline per run (macmon, 5 s samples)

macmon is machine-wide: runs that ran in parallel (A0 cnx_a/cnx_b; A0/A0F/SA q36_a/b/c) show the combined load.

| node/key | samples | RAM peak GB | swap peak GB | GPU mem peak GB | GPU active mean | GPU W mean | system W mean/peak | CPU °C max | GPU °C max | mem pressure max % |
|---|---|---|---|---|---|---|---|---|---|---|
| L0/cnx | 1093 | 66.5 | 8.94 | 51.2 | 0.59 | 14.1 | 38/103 | 84 | 95 | 90 |
| L0/q36 | 1093 | 64.2 | 5.47 | 41.2 | 0.71 | 19.4 | 50/102 | 86 | 95 | 81 |
| L0P/cnx | 733 | 66.6 | 6.64 | 52.0 | 0.69 | 17.5 | 44/94 | 85 | 95 | 88 |
| L0P/q36 | 641 | 32.6 | 0.77 | 25.4 | 0.54 | 12.7 | 33/94 | 91 | 94 | 43 |
| S_2_0_view/cnx | 373 | 57.4 | 1.03 | 50.0 | 0.77 | 15.8 | 46/68 | 85 | 94 | 79 |
| S_2_materials/cnx | 373 | 54.9 | 1.15 | 49.6 | 0.74 | 15.2 | 44/71 | 85 | 94 | 79 |
| A0/cnx_a (+cnx_b) | 3584 | 60.1 | 0.95 | 53.0 | 0.71 | 18.6 | 45/78 | 86 | 95 | 83 |
| A0/q36_a (+b,c) | 550 | 39.6 | 0.89 | 30.5 | 0.87 | 24.2 | 57/78 | 81 | 94 | 49 |
| A0/q36_b | 551 | 39.9 | 0.89 | 30.2 | 0.97 | 27.5 | 63/75 | 79 | 93 | 49 |
| A0/q36_c | 550 | 41.0 | 0.88 | 30.4 | 0.97 | 27.4 | 63/78 | 81 | 93 | 49 |
| A0F/cnx_a | 368 | 60.1 | 0.89 | 53.0 | 0.76 | 19.8 | 47/71 | 85 | 94 | 83 |
| A0F/q36_a | 370 | 39.0 | 0.88 | 28.6 | 0.98 | 27.5 | 63/77 | 78 | 92 | 46 |
| A0F/q36_b | 371 | 39.7 | 0.86 | 30.0 | 0.97 | 26.7 | 62/72 | 82 | 93 | 48 |
| A0F/q36_c | 370 | 40.4 | 0.85 | 28.6 | 0.92 | 25.0 | 59/72 | 81 | 94 | 46 |
| SA_1_models/cnx_a | 190 | 57.1 | 0.89 | 49.7 | 0.54 | 13.2 | 33/70 | 84 | 93 | 78 |
| SA_1_models/q36_a | 183 | 36.7 | 0.85 | 25.9 | 0.96 | 23.9 | 59/74 | 83 | 94 | 42 |
| SA_1_models/q36_c | 190 | 37.3 | 0.85 | 26.7 | 0.96 | 24.0 | 59/76 | 83 | 94 | 44 |
| SA_2_anim/cnx_a | 181 | 57.2 | 0.89 | 50.1 | 0.70 | 16.3 | 43/69 | 85 | 94 | 79 |
| SA_2_anim/q36_a | 189 | 37.6 | 0.84 | 27.2 | 0.88 | 23.7 | 55/70 | 79 | 93 | 44 |
| SA_2_anim/q36_c | 191 | 38.1 | 0.84 | 27.5 | 0.88 | 23.7 | 56/75 | 79 | 93 | 45 |
| SA_3_gizmo/cnx_a | 188 | 57.3 | 0.89 | 49.6 | 0.47 | 10.9 | 30/70 | 85 | 94 | 78 |
| SA_3_gizmo/q36_a | 190 | 37.1 | 0.84 | 25.8 | 0.86 | 22.3 | 53/72 | 84 | 95 | 43 |
| SA_3_gizmo/q36_c | 184 | 38.3 | 0.84 | 27.7 | 0.87 | 22.7 | 54/79 | 84 | 95 | 45 |

Findings:
- Coder-Next runs sit at 54-67 GB RAM and 78-90 % memory pressure; only the asset-browser L0/L0P cnx runs swapped hard (6.6-8.9 GB). Qwen3.6 alone stays at 33-41 GB even with 3 parallel sessions.
- Power: 30-63 W average, 103 W peak for the whole Mac; GPU 11-28 W average. Qwen3.6 keeps the GPU busier (0.86-0.98 active) than Coder-Next (0.47-0.77): Coder-Next runs wait more on tools/prefill.
- Thermals: GPU peaks 92-95 °C, CPU 78-91 °C, fan peak 3,153 of 4,900 rpm in every run; `pmset -g therm` recorded no thermal or performance warning level, and the unified log has no thermal-pressure change (only `thermalLevel: -1`). No throttling evidence.
- monitor.log (VRM ladder, 11:05-16:36, 332 min): minimum free 17 % at 11:14 (61.0 GB used, 2 omp sessions), 0 HTTP 507 over the whole window; from 14:00 on ≥54 % free (Qwen3.6 only).

## 4. Disk-write pressure (DiagnosticReports, "disk writes" resource reports, action taken: none)

- oMLX/mlx Python processes dirtied 34.4 GB (Dec 1 09:21, Dec 2 03:17, 06:38) and 137.4 GB (Dec 2 05:26 report, over 7,732 s = 17.8 MB/s average) of file-backed memory: the paged SSD KV cache (`~/.omlx/cache`, 357 GB at pull, 6,843 files).
- Smaller reports: Python 2.3-9.0 GB (mflux/mlx-gen image/video runs, Dec 1 08:16-09:06 and Dec 2 02:20-02:28), bun 2.1 GB and 8.6 GB (omp agents, Dec 2 04:04, 05:32), chrome-headless-shell 2.1 GB twice (check harness, Dec 2 14:55, 15:48).
- 12 `rb` crash reports (SIGABRT, Dec 1 08:55-23:34) and 6 nsattributedstringagent faults are outside the trial's measured runs (system/agent tooling), no impact on results.

## 5. Not measurable / gaps

- The unified log retained events from 2026-12-01 01:00 on; Dec 1 Metal OOM counts before that are not available.
- `usage.sqlite3` covers only the oMLX instance with `~/.omlx` stats since Dec 2 02:00 (the Dec 1 original trial ran mostly via mlx_lm/mlx_vlm directly, not through oMLX).
- macmon disk_read/disk_write fields are per-sample byte counts with unclear units; not used.
