# /// script
# requires-python = ">=3.11"
# dependencies = ["gradio-client", "pillow", "trimesh", "matplotlib", "numpy"]
# ///
"""Run hosted media counterparts: uv run data/trial/cloud/run_media.py."""
import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import time

from gradio_client import Client, handle_file
from PIL import Image
from render_mesh import render_mesh

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "media" / "CLOUD"
RECORDS = ROOT / "cloud" / "media_runs.json"
VIDEO_PROMPT = "Low-angle shot of a line of bronze-age spearmen advancing across a misty field at dawn, round shields, banners flapping, slow dolly forward, cinematic"


def cases():
    for stem, source in [("fk", "IMG-FK/fk_i1_1_seed_1.png"), ("zi", "IMG-ZI/zi_i1_seed_1.png"), ("qi", "IMG-QI/qi_i1.png")]:
        yield f"cutout_{stem}", "briaai/BRIA-RMBG-2.0", "/image", [source], {"image": source}, [handle_file(str(ROOT / "media" / source))]
    for stem, prompt, duration, seed in [
        ("clash", "bronze sword striking a wooden shield, close, dry, single hit", 3, 1),
        ("clash_2", "bronze sword striking a wooden shield, close, dry, single hit", 3, 2),
        ("volley", "volley of arrows whooshing overhead then thudding into earth", 4, 1),
        ("cry", "distant crowd of ancient soldiers shouting a war cry, open field", 4, 1),
    ]:
        yield f"sfx_{stem}", "stabilityai/stable-audio-3", "/infer", [], {"variant": "small-sfx", "prompt": prompt, "duration": duration, "steps": 8, "cfg": 1.0, "sampler": "pingpong", "seed": seed}, ["small-sfx", prompt, duration, 8, 1.0, "pingpong", seed]
    for stem in ["fig", "shield"]:
        source = f"X-3D/{stem}_in.png"
        yield f"mesh_{stem}", "tencent/Hunyuan3D-2", "/shape_generation", [source], {"image": source, "steps": 30, "guidance": 5.0, "seed": 1, "octree": 256, "remove_background": False, "chunks": 8000}, ["", handle_file(str(ROOT / "media" / source)), None, None, None, None, 30, 5.0, 1, 256, False, 8000, False]
    for stem in ["david", "discobolus", "riace", "augustus", "thinker", "nike", "perseus"]:
        source = f"X-3D/{stem}_in.png"
        yield f"mesh_{stem}", "tencent/Hunyuan3D-2", "/shape_generation", [source], {"image": source, "steps": 30, "guidance": 5.0, "seed": 1, "octree": 256, "remove_background": False, "chunks": 8000}, ["", handle_file(str(ROOT / "media" / source)), None, None, None, None, 30, 5.0, 1, 256, False, 8000, False]
    yield "video", "alexnasa/ltx-2-TURBO", "/generate_video", [], {"prompt": VIDEO_PROMPT, "mode": "Text-to-Video", "enhance_prompt": False, "seed": 1, "height": 448, "width": 704, "camera_lora": "No LoRA", "duration": "service default"}, [None, None, VIDEO_PROMPT, None, "Text-to-Video", False, 1, False, 448, 704, "No LoRA", None]
    # Wan 2.2 TI2V 5B. Local: 704x448, 49 frames, seed 1, 20 steps, guidance 5, empty negative prompt.
    # naxyiudu228 serves FastWan2.2-TI2V-5B (4-step distilled weights); its steps slider stops at 8 and its guidance defaults to 0.
    frame = "VID-WAN/wan_i2v_first.png"
    for name, image in [("wan_t2v_fast", None), ("wan_i2v_fast", frame)]:
        params = {"image": image, "prompt": VIDEO_PROMPT, "negative_prompt": "", "duration_seconds": 49 / 24, "height": 448, "width": 704, "guidance": 0.0, "steps": 4, "seed": 1, "randomize_seed": False}
        yield name, "naxyiudu228/wan22-ti2v-5b", "/generate_video", [frame] if image else [], params, [handle_file(str(ROOT / "media" / image)) if image else None, VIDEO_PROMPT, "", 49 / 24, 448, 704, 0.0, 4, 1, False]
    # Tamnni serves the official Wan-AI/Wan2.2-TI2V-5B-Diffusers weights, text-to-video only; its negative prompt is fixed.
    yield "wan_t2v_official", "Tamnni/Wan2.2-TI2V-5B-Demo", "/generate_video", [], {"prompt": VIDEO_PROMPT, "height": 448, "width": 704, "num_frames": 49, "steps": 20, "guidance": 5.0, "seed": 1}, [VIDEO_PROMPT, 448, 704, 49, 20, 5.0, 1]


def probe(video):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,nb_frames,duration", "-of", "json", str(video)], check=True, capture_output=True, text=True).stdout
    return json.loads(out)["streams"][0]


def save_artifact(name, result):
    if name.startswith("cutout"):
        src = result[1]
    elif name.startswith("mesh"):
        src = result[0]["value"]
    elif name.startswith("wan"):
        src = result[0] if isinstance(result, (tuple, list)) else result
        src = src["video"] if isinstance(src, dict) else src
    else:
        src = result
    dst = MEDIA / (name + Path(src).suffix)
    shutil.copyfile(src, dst)
    files = [dst]
    if name.startswith("cutout"):
        with Image.open(dst) as im:
            im.resize((64, 64), Image.Resampling.LANCZOS).save(MEDIA / (name + "_64.png"))
        files.append(MEDIA / (name + "_64.png"))
    if name.startswith("mesh"):
        preview = MEDIA / (name + ".jpg")
        render_mesh(dst, preview)
        files.append(preview)
    if name.startswith("wan"):
        sheet = MEDIA / (name + "_sheet.png")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(dst), "-vf", "select=eq(n\\,0)+eq(n\\,16)+eq(n\\,32)+eq(n\\,48),scale=352:-1,tile=4x1", "-frames:v", "1", "-fps_mode", "vfr", str(sheet)], check=True)
        files.append(sheet)
    return [{"path": str(p.relative_to(ROOT)), "sha256": hashlib.sha256(p.read_bytes()).hexdigest()} for p in files]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--case", action="append", help="Only run these case names; default all")
    args = parser.parse_args()
    MEDIA.mkdir(parents=True, exist_ok=True)
    records = json.loads(RECORDS.read_text()) if RECORDS.exists() else {}
    clients = {}
    for name, space, api, inputs, params, values in cases():
        if args.case and name not in args.case:
            continue
        previous = records.get(name)
        row = {"space": space, "url": f"https://huggingface.co/spaces/{space}", "api": api, "parameters": params, "inputs": {s: hashlib.sha256((ROOT / "media" / s).read_bytes()).hexdigest() for s in inputs}, "started_at": datetime.now(timezone.utc).isoformat(), "timing_scope": "includes client initialization on first call, upload, queue, inference and download", "price_usd": None, "score": None}
        start = time.perf_counter()
        try:
            if space not in clients:
                clients[space] = Client(space, verbose=False)
            row["auth"] = "hf-token" if "x-hf-authorization" in clients[space].headers else "anonymous"
            result = clients[space].predict(*values, api_name=api)
            row["wall_s"] = round(time.perf_counter() - start, 3)
            row["files"] = save_artifact(name, result)
            if name.startswith("mesh"):
                row["server"] = result[2]
            if name.startswith("wan"):
                row["video"] = probe(MEDIA / (name + ".mp4"))
                row["server"] = {"seed": result[1]} if isinstance(result, (tuple, list)) and len(result) > 1 else None
            row["status"] = "ok"
        except Exception as exc:
            row.update(status="error", wall_s=round(time.perf_counter() - start, 3), error=str(exc))
        if row["status"] == "error" and previous and previous["status"] == "ok":
            previous["rerun_error"] = row["error"]
        else:
            records[name] = row
        RECORDS.write_text(json.dumps(records, indent=2) + "\n")
        print(name, row["status"], row["wall_s"], row.get("error", ""), flush=True)


if __name__ == "__main__":
    main()
