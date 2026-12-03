# Cloud baseline (omp's current models via proxy, measured 2026-12-01 ~08:45 CET)

Harness: tmp/mac-trial/cloud/bench.py (Anthropic Messages API, streaming, adaptive thinking at the omp role effort: haiku low, sonnet high, opus low).
Note: Claude tokenizer counts ~1.44x Qwen tokens on this repo (diff: 35.6K vs 24.7K; long.txt 235K vs ~165K).

| model | case | prompt tok | cache read | out tok | first token s | wall s | out tok/s | grade |
|---|---|---|---|---|---|---|---|---|
| claude-haiku-5-5 | p1 | 35607 | 0 | 237 | 2.01 | 3.28 | 184.6 | pass (accurate; subject lacks Area: style) |
| claude-sonnet-5-5 | p1 | 35607 | 0 | 279 | 2.08 | 4.5 | 114.9 | pass |
| claude-opus-5-5 | p1 | 35607 | 0 | 228 | 2.81 | 5.34 | 89.6 | pass |
| claude-haiku-5-5 | p2 | 235531 | 0 | 3965 | 14.04 | 20.14 | 649.7 | pass (no invented hashes) |
| claude-haiku-5-5 | p6 | 235485 | 235468 | 287 | 4.88 | 4.88 | n/a | pass (correct: none in window) |
| claude-haiku-5-5 | p3 | 143 | 0 | 1333 | 0.95 | 4.69 | 356.2 | pass (cc -Werror + asserts) |
| claude-haiku-5-5 | p4_ui_dropdown | 227 | 0 | 865 | 3.3 | 5.77 | 350.2 | partial: real dropdown overlap + tiny card text; invents R G B/H S V labels and outline clipping |
| claude-sonnet-5-5 | p2 | 235531 | 0 | 4818 | 19.63 | 36.8 | 280.6 | pass |
| claude-haiku-5-5 | p4_gore_clash | 430 | 0 | 784 | 4.32 | 6.43 | 372.1 | partial: real dropdown overlap + tiny card text; invents R G B/H S V labels and outline clipping |
| claude-sonnet-5-5 | p6 | 235485 | 235468 | 421 | 5.64 | 7.38 | n/a | pass |
| claude-haiku-5-5 | p4_deployment_preview_own | 430 | 0 | 974 | 4.61 | 6.89 | 425.5 | partial: real dropdown overlap + tiny card text; invents R G B/H S V labels and outline clipping |
| claude-haiku-5-5 | p5 | 69 | 0 | 202 | 1.24 | 2.52 | 157.1 | FAIL (3 lines >8 words, 6 repeated words) |
| claude-opus-5-5 | p2 | 235531 | 0 | 5646 | 22.2 | 49.85 | 204.2 | pass |
| claude-sonnet-5-5 | p3 | 143 | 0 | 2041 | 6.09 | 12.38 | 324.1 | pass |
| claude-opus-5-5 | p6 | 235485 | 0 | 95 | 7.31 | 7.68 | 252.1 | pass |
| claude-sonnet-5-5 | p4_ui_dropdown | 227 | 0 | 1396 | 7.06 | 12.28 | 267.2 | mostly real; some speculative (missing + on stepper) |
| claude-opus-5-5 | p3 | 143 | 0 | 1679 | 2.77 | 12.54 | 171.7 | pass |
| claude-opus-5-5 | p4_ui_dropdown | 227 | 0 | 636 | 1.39 | 7.92 | 97.2 | best: real overlap, tiny stats, same-hue selection, faint outlines; nothing clearly invented |
| claude-sonnet-5-5 | p4_gore_clash | 430 | 0 | 1229 | 7.64 | 13.45 | 211.2 | mostly real; some speculative (missing + on stepper) |
| claude-opus-5-5 | p4_gore_clash | 430 | 0 | 789 | 4.83 | 11.26 | 122.5 | best: real overlap, tiny stats, same-hue selection, faint outlines; nothing clearly invented |
| claude-sonnet-5-5 | p4_deployment_preview_own | 430 | 0 | 1084 | 7.79 | 11.91 | 262.9 | mostly real; some speculative (missing + on stepper) |
| claude-opus-5-5 | p4_deployment_preview_own | 430 | 0 | 735 | 5.15 | 10.71 | 131.9 | best: real overlap, tiny stats, same-hue selection, faint outlines; nothing clearly invented |
| claude-sonnet-5-5 | p5 | 69 | 0 | 1273 | 10.04 | 10.65 | 2070.2 | pass (0 over, 0 repeats) |
| claude-opus-5-5 | p5 | 69 | 0 | 886 | 9.28 | 10.59 | 674.5 | pass (0 over, 0 repeats) |
