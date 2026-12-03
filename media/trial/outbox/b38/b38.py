import os, re, sys, json, time, subprocess
sys.path.insert(0, os.path.expanduser("~/trial/b38"))
from common import gen as _gen, H
from PIL import Image, ImageStat

def free_pct():
    o = subprocess.run(["memory_pressure"], capture_output=True, text=True).stdout
    m = re.search(r"free percentage: (\d+)%", o)
    return int(m.group(1)) if m else 0

def omlx_gb():
    o = subprocess.run("ps -axo rss,comm | grep omlx-server | grep -v grep", shell=True, capture_output=True, text=True).stdout
    return sum(int(l.split()[0]) for l in o.splitlines() if l.strip()) / 1048576

def gate(need=40):
    while free_pct() < need or omlx_gb() > 30:
        time.sleep(20)

G4 = "gemma-4-31b-it-4bit"
O = f"{H}/out/b38"
os.makedirs(O, exist_ok=True)
step = sys.argv[1]

if step == "ip4":
    from mlx_vlm import load, generate
    from mlx_vlm.prompt_utils import apply_chat_template
    Q = ("This is one cell cut from a game icon pack sheet, zoomed 4x: one icon with its caption (number and name) under it.\n"
         "Reply with exactly one line: caption | what the icon shows (2-6 words) | combat-related (weapon, armor, shield, arrow, combat action): yes/no | flat single-color clean silhouette: yes/no")
    for model, tag in [("Qwen3.6-35B-A3B-4bit", "ip4c_q36"), (G4, "ip4c_g4")]:
        gate()
        t = time.time()
        mdl, proc = load(os.path.expanduser("~/models/" + model))
        prompt = apply_chat_template(proc, mdl.config, Q, num_images=1, enable_thinking=False)
        load_s = round(time.time() - t, 1)
        for sheet in ["armor_shield", "arrow", "weapon_sword"]:
            t0 = time.time()
            im = Image.open(f"{H}/ex/sheet_{sheet}.png").convert("RGB")
            rows, cols = round(im.height / 76), 18
            ch, cw = im.height / rows, im.width / cols
            lines, blank = [], 0
            for r in range(rows):
                for c in range(cols):
                    box = (int(c * cw), int(r * ch), int((c + 1) * cw), int((r + 1) * ch))
                    cell = im.crop(box)
                    sd = max(ImageStat.Stat(cell).stddev)
                    if sd < 6:
                        blank += 1
                        continue
                    cp = f"{O}/cell_{sheet}_r{r+1}c{c+1}.png"
                    cell.resize((cell.width * 4, cell.height * 4), Image.LANCZOS).save(cp)
                    res = generate(mdl, proc, prompt, image=[cp], max_tokens=60, temperature=0.0, verbose=False)
                    a = (res.text if hasattr(res, "text") else str(res)).strip()
                    a = re.sub(r"<think>.*?</think>|<\|channel>.*?<channel\|>", "", a, flags=re.S).strip().splitlines()
                    lines.append(f"r{r+1}c{c+1} | " + (a[0] if a else ""))
            open(f"{O}/{tag}_{sheet}_table.txt", "w").write("\n".join(lines))
            print(json.dumps({"tag": tag, "sheet": sheet, "cells": len(lines), "blank_skipped": blank, "load_s": load_s, "wall_s": round(time.time() - t0, 1)}), flush=True)
        del mdl, proc
        import gc, mlx.core as mx
        gc.collect(); mx.clear_cache()

if step == "e2":
    DA = subprocess.run("ls -d ~/.cache/huggingface/hub/models--mlx-community--gemma-4-31B-it-assistant-bf16/snapshots/*", shell=True, capture_output=True, text=True).stdout.strip()
    MTP = ["--draft-model", DA, "--draft-kind", "mtp"]
    TB = ["--enable-thinking", "--thinking-start-token", "<|channel>", "--thinking-end-token", "<channel|>", "--thinking-budget", "1500", "--max-tokens", "2300", "--temperature", "0.7"]
    P4 = open(f"{H}/prompts/p4.txt").read().strip()
    for s in ["ui_dropdown", "gore_clash", "deployment_preview_own"]:
        for seed in (11, 12, 13):
            gate()
            a, w, st = _gen(G4, P4, TB + MTP + ["--seed", str(seed)], f"{O}/e2s{seed}_{s}.txt", image=f"{H}/{s}.png")
            print(json.dumps({"tag": "e2s", "screen": s, "seed": seed, "wall_s": w, "gen_tokens": st.get("Generation")}), flush=True)
