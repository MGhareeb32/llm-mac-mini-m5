import glob as _glob

from cloud.media_content import cloud_side, cutout_gallery, hosted_setups, baseline as media_baseline


def hosted_media(kind):
    return cloud_side(kind, side, mimg, maud, mvid, esc)

EX = P("ex")


def jload(path, default=None):
    try:
        return json.load(open(path))
    except Exception:
        return default


def rel(path):
    return os.path.relpath(path, D)


def mimg(path, cap="", w=220):
    if not os.path.exists(path):
        return f'<figure class="missing"><div>missing: {esc(rel(path))}</div><figcaption>{esc(cap)}</figcaption></figure>'
    r = esc(rel(path))
    return f'<figure><a href="{r}" target="_blank"><img loading="lazy" src="{r}" style="max-width:{w}px;max-height:{w}px"></a><figcaption>{esc(cap)}</figcaption></figure>'


def mvid(path, cap=""):
    if not os.path.exists(path):
        return f'<figure class="missing"><div>missing: {esc(rel(path))}</div><figcaption>{esc(cap)}</figcaption></figure>'
    return f'<figure><video controls preload="metadata" width="420" src="{esc(rel(path))}"></video><figcaption>{esc(cap)}</figcaption></figure>'


def maud(path, cap=""):
    if not os.path.exists(path):
        return ""
    return f'<figure><audio controls preload="none" src="{esc(rel(path))}"></audio><figcaption>{esc(cap)}</figcaption></figure>'


def stars(n):
    if n is None:
        return '<span class="b pend">not rated</span>'
    cls = "ok" if n >= 4 else "warn" if n == 3 else "bad"
    return f'<span class="b {cls}">{n}/5</span>'


def pf(v):
    if v is None:
        return '<span class="b pend">pending</span>'
    if v == "n/a":
        return '<span class="b pend">no objective check</span>'
    return '<span class="b ok">check pass</span>' if v else '<span class="b bad">check fail</span>'

CARDS = {}
SETUPS_USED = {}
SETUP_RULES = [
    (("checker loop",), "checker-loop"),
    (("feedback loop",), "checker-loop"),
    (("compile-feedback",), "checker-loop"),
    (("gpt-image",), "cloud-gpt-image"),
    (("Haiku",), "cloud-haiku"),
    (("Sonnet", "agent"), "cloud-sonnet-task"),
    (("Sonnet", "task"), "cloud-sonnet-task"),
    (("Sonnet",), "cloud-sonnet"),
    (("Opus",), "cloud-opus"),
    (("Klein", "edit"), "klein-edit"),
    (("Klein",), "klein"),
    (("Z-Image",), "zimage"),
    (("Qwen-Image", "Edit"), "qwen-image-edit"),
    (("Qwen-Image",), "qwen-image"),
    (("rembg",), "rembg"),
    (("2mini",), "hunyuan3d-2mini-mps"),
    (("Hunyuan3D",), "hunyuan3d-21-mlx"),
    (("Stable Audio",), "stable-audio"),
    (("LTX",), "ltx23"),
    (("Wan",), "wan22"),
    (("Coder-Next", "replace"), "qwen3-coder-next-omp-replace"),
    (("Coder-Next", "feedback"), "qwen3-coder-next-omp-replace"),
    (("Coder-Next",), "qwen3-coder-next"),
    (("Gemma 4 31B", "MTP"), "gemma31b-mtp-thinking"),
    (("Gemma 4 31B", "no think"), "gemma31b"),
    (("Gemma 4 31B", "think"), "gemma31b-mtp-thinking"),
    (("Gemma 4 31B",), "gemma31b"),
    (("gemma-4-31b",), "gemma31b"),
    (("26B",), "gemma26b"),
    (("Inkling",), "inkling-omlx"),
    (("Qwen3.8",), "qwen38"),
    (("Qwen3.6", "cell"), "qwen36-cell-crops"),
    (("Qwen3.6", "map-reduce"), "mapreduce-qwen36"),
    (("Qwen3.6", "no think"), "qwen36-mlxvlm"),
    (("Qwen3.6", "think"), "qwen36-thinking"),
    (("Qwen3.6", "omp"), "qwen36-omp-task"),
    (("Qwen3.6", "oMLX"), "qwen36-omlx"),
    (("Qwen3.6",), "qwen36-mlxvlm"),
]


def setup_for(text):
    for keys, sid in SETUP_RULES:
        if all(k.lower() in text.lower() for k in keys):
            return sid
    return None


def setup_tag(sid):
    return f'<a class="su" href="#setup-{sid}">setup &rarr;</a>' if sid else ""


def card_done(tid, title, h):
    CARDS[tid] = h
    for sid in dict.fromkeys(re.findall(r'href="#setup-([a-z0-9-]+)"', h)):
        SETUPS_USED.setdefault(sid, [])
        if (tid, title) not in SETUPS_USED[sid]:
            SETUPS_USED[sid].append((tid, title))



def side(title, meta, body, rating=None, reason="", check="n/a", setup=None):
    return (f'<div class="side"><div class="sh">{title} {setup_tag(setup or (None if "· hosted" in title else setup_for(title + " " + meta)))}</div><div class="meta">{meta}</div>{body}'
            f'<div class="rate">{stars(rating)} {pf(check)} <span class="small">{esc(reason)}</span></div></div>')


def card(tid, title, prompt, source, inputs, left, right, note=""):
    h = (f'<div class="card" id="{esc(tid)}"><h3>{esc(title)}</h3>'
         f'<div class="prompt"><b>Prompt</b> <span class="small">({esc(source)})</span><pre>{esc(prompt)}</pre></div>'
         f'{"<div>" + inputs + "</div>" if inputs else ""}'
         f'<div class="cols"><div class="col"><div class="ch">LEFT: local on the mini</div>{left}</div>'
         f'<div class="col"><div class="ch">RIGHT: cloud baseline</div>{right}</div></div>'
         f'{"<p class=small>" + note + "</p>" if note else ""}</div>')
    card_done(tid, title, h)
    return h


PROGRESS = re.compile(r"^\s*(Prefill|Decode|Fetching)\b.*$|^.*\d+%\|[^|\n]*\|\s*[\d.]+[kM]?/[\d.]+[kM]?\s*\[.*$", re.M)


def clean_out(t):
    return re.sub(r"\n{3,}", "\n\n", PROGRESS.sub("", t))


def longtext(t, n=600):
    t = clean_out(t).strip()
    if len(t) <= n:
        return f"<pre>{esc(t)}</pre>"
    return f"<pre>{esc(t[:n])}…</pre><details><summary>full response ({len(t)} chars)</summary><pre>{esc(t)}</pre></details>"


def mlx_answer(path):
    if not os.path.exists(path):
        return ""
    t = open(path, errors="replace").read().replace("\r", "\n")
    parts = t.split("==========\n")
    a = parts[-2] if len(parts) >= 3 else t
    a = re.split(r"<\|im_start\|>assistant\n|<\|turn>model\n", a)[-1]
    a = re.sub(r"<think>.*?</think>", "", a, flags=re.S)
    a = re.sub(r"<\|channel>.*?<channel\|>", "", a, flags=re.S)
    return a.strip()


I1 = "Flat game icon of a bronze-age round shield with a sun emblem, centered, thick dark outline, three-tone shading, plain light gray background, no text, no border"
I2 = "Same shield, same style and lighting, but cracked and battle-worn with an arrow stuck in it"

SCORE = []


def e1():
    m = P("media")
    fk = [mimg(f"{m}/IMG-FK/fk_i1_{i}_seed_{i}.png", f"seed {i}" + (" (picked: input for I2 and 3D)" if i == 1 else "")) for i in range(1, 5)]
    fk.append(mimg(f"{m}/IMG-FK/fk_i1_warm1_5.png", "seed 5, warm re-run (timing)"))
    s64 = "".join(mimg(p, "64 px", 64) for p in sorted(_glob.glob(f"{m}/IMG-FK/s64/64_*.png")))
    zi = [mimg(f"{m}/IMG-ZI/zi_i1_seed_{i}.png", f"seed {i}") for i in range(1, 5)]
    qi = [mimg(f"{m}/IMG-QI/qi_i1.png", "seed 1 (round 1, alone)")] + [mimg(f"{m}/IMG-QI/qi_i1_seed_{i}.png", f"seed {i} (round 2)") for i in range(2, 5)]
    gpt = [mimg(f"{m}/E1-CLOUD/gpt_i1_{i}.png", f"image {i} of count=4") for i in range(1, 5)] + [mimg(f"{m}/E1-CLOUD/gpt_i1_timing.png", "timing re-run, count=1")]
    left = (side("FLUX.2 Klein 4B q4 (mflux)", "mflux-generate-flux2, 4 steps, 1024x1024, default guidance, seeds 1-4 in one call: 39 s incl. load; 7.4 s/image warm; round 1 (1st try)",
                 '<div class="grid">' + "".join(fk) + "</div>" + '<div class="grid">' + s64 + "</div>", 4, "consistent flat style, readable at 64 px; sun emblem simpler than cloud", "n/a")
            + side("Z-Image Turbo q4", "mflux-generate-z-image-turbo, 9 steps, 1024x1024, seeds 1-4: 115 s (25 s/image); round 1",
                   '<div class="grid">' + "".join(zi) + "</div>", 3, "on prompt, but color and outline weight drift across seeds", "n/a")
            + side("Qwen-Image 2.1 q4", "mflux-generate-qwen-2.1, 30 steps, 1024x1024: seed 1 alone 101 s, then seeds 2-4 290 s (~90 s/image, 20.4 GB); 2 rounds",
                   '<div class="grid">' + "".join(qi) + "</div>", 4, "clean bronze shields, close to cloud, 12x slower than Klein", "n/a"))
    right = side("gpt-image-2 low (omp generate_image)", "1024x1024, count=4 in one call; timing re-run 13.9 s per image, $0.0049",
                 '<div class="grid">' + "".join(gpt) + "</div>", 5, "richest emblem and rivets, exact style, all 4 consistent", "n/a")
    out = card("E1-I1", "icon generation", I1, "constructed, mirrors the icon-pack prompts in tmp/icons", "", left, right)
    ed = side("FLUX.2 Klein 4B q4 edit", "mflux-generate-flux2-edit, 4 steps, seed 1, input = seed 1 shield. Round 1 failed (rc=1 after 1 s, bad argument); round 2 19 s",
              '<div class="grid">' + mimg(f"{m}/IMG-FK/fk_i1_1_seed_1.png", "input") + mimg(f"{m}/IMG-ED/fk_i2.png", "edit output") + "</div>", 4, "same shield kept, cracks + arrow added", "n/a")
    edc = side("gpt-image-2 low", "text-only (no input image), count=2",
               '<div class="grid">' + mimg(f"{m}/E1-CLOUD/gpt_i2_1.png", "image 1") + mimg(f"{m}/E1-CLOUD/gpt_i2_2.png", "image 2") + "</div>", 4,
               "image 2 is right; image 1 drew a before/after pair instead of one shield", "n/a")
    out += card("E1-I2", "icon edit (variant of the same icon)", I2, "constructed", "", ed, edc)
    SCORE.append(["Icon generation (E1)", "FLUX.2 Klein / Qwen-Image: 4", "gpt-image-2: 5", "7.4 s vs 13.9 s per image"])
    v = (side("LTX 2.3 Q4 distilled", "ltx-2-mlx, 121 frames 24 fps 704x448 + audio, 79 s, 28 GB peak; round 1",
              mvid(f"{m}/VID-LTX/ltx_v1.mp4", "ltx_v1.mp4") + mimg(f"{m}/VID-LTX/sheet_ltx_v1.png", "frames 0/40/80/120", 420), 4, "on prompt, coherent spearmen and mist, has audio", "n/a")
         + side("Wan 2.2 TI2V 5B 8-bit, text-to-video", "mflux-generate-wan, 49 frames 704x448, 20 steps, 192 s, 20 GB; round 1",
                mvid(f"{m}/VID-WAN/wan_v1.mp4", "wan_v1.mp4") + mimg(f"{m}/VID-WAN/sheet_wan_v1.png", "frames 0/16/32/48", 420), 2, "mist, shields and spears on prompt but soldiers malformed; 2 s, no audio", "n/a")
         + side("Round 2: Wan 2.2 TI2V 5B 8-bit, image-to-video from a FLUX.2 Klein first frame", "Klein 4 steps 704x448 (still), then mflux-generate-wan --image-path, 49 frames, 20 steps, 224 s, 20.9 GB peak; ran while another oMLX job shared the GPU",
                mimg(f"{m}/VID-WAN/wan_i2v_first.png", "first frame (Klein)", 300) + mvid(f"{m}/VID-WAN/wan_i2v.mp4", "wan_i2v.mp4") + mimg(f"{m}/VID-WAN/sheet_wan_i2v.png", "frames 0/16/32/48", 420), 4,
                "the still anchors anatomy: every frame shows whole spearmen with shields, spears and banners in mist; motion is mostly banners and slight sway, little dolly; 2 s, no audio", "n/a"))
    out += card("E1-V1", "video clip", "Low-angle shot of a line of bronze-age spearmen advancing across a misty field at dawn, round shields, banners flapping, slow dolly forward, cinematic",
                "constructed", "", v, hosted_media("video"))
    a = "".join(maud(p, os.path.basename(p)) for p in sorted(_glob.glob(f"{m}/X-SFX/*.wav")))
    out += card("E1-SFX", "sound effects", "bronze sword striking a wooden shield, close, dry, single hit (3 s, seeds 1, 2); volley of arrows whooshing overhead then thudding into earth (4 s); distant crowd of ancient soldiers shouting a war cry, open field (4 s)",
                "constructed", "", side("Stable Audio 3 small SFX (mlx-audio)", "44.1 kHz stereo, <=3 s per clip; round 1", a, 4, "envelopes match prompts", "n/a"),
                hosted_media("sfx"))
    x = ('<div class="grid">' + mimg(f"{m}/X-3D/fk_fig.png", "FLUX Klein figurine (12 s)") + mimg(f"{m}/X-3D/fig_in.png", "cutout fed to Hunyuan3D")
         + mimg(f"{m}/X-3D/shield_in.png", "shield cutout") + "</div>")
    out += card("E1-3D", "3D asset from an image", "Image-to-3D of a FLUX-generated spearman figurine and the seed-1 shield", "constructed", "",
                side("Round 3: Hunyuan3D-2mini, original PyTorch code on MPS (shape only)", "30 steps, octree 256, f16, 5.1 GB; load 19 s; transformers pinned to 4.48.3 (v5 renames the image-encoder weights)",
                     '<p>Original trial previews: the figurine and shield GLBs were not retained in the recovered archive, so these images could not be re-rendered with the cloud camera and lighting. Not a controlled visual comparison.</p>'
                     + '<section class="media-result"><h4>Figurine · 47 s</h4>' + mimg(f"{m}/X-3D/out_hy2_fig_mps_f16.jpg", "Front / side / back · 243K faces", 900) + '</section>'
                     + '<section class="media-result"><h4>Shield · 59 s</h4>' + mimg(f"{m}/X-3D/out_hy2_shield_mps_f16.jpg", "Opaque grey background modelled as a block", 900) + '</section>'
                     + '<section class="media-result"><h4>Shield, background keyed out · 51 s</h4>' + mimg(f"{m}/X-3D/out_hy2_shieldk_mps_f16.jpg", "Thick puck with embossed sun and stray edge frame", 900) + '</section>',
                     4, "figurine mesh is clean and complete (spear, shield, kilt, base); shields need a clean alpha cutout and come out too thick", True)
                + side("Rounds 1-2: Hunyuan3D-2.1 MLX port (shape only)", "50 steps, cfg 7.5, f16 (133 s, 8.5 GB) and f32 (203 s, 16.6 GB); 3 runs",
                     x + "<pre>Hierarchical Volume Decoding [r65]: 274625 points\nHierarchical Volume Decoding [r129]: 0 points\nValueError('need at least one array to concatenate')  -> empty mesh, nothing to render</pre>"
                     + "".join(ROUND_MEDIA.get("3D", [])), 1, "DiT runs but the decoded volume has no surface: no mesh (port bug)", False),
                hosted_media("mesh"))
    return out


SETUP_ORDER = ["Qwen3.6", "Qwen3.8", "Gemma 4 31B", "Gemma 4 26B", "Inkling", "Claude"]


def tile_rounds(s):
    g = jload(f"{EX}/p4tiles.json", {})
    out = ""
    for tag, model in [("q36tile_p4", "Qwen3.6-35B-A3B, 4 zoomed tiles"), ("g4tile_p4", "Gemma 4 31B thinking, 4 zoomed tiles")]:
        fs = [(nm, P("from-mac", "trial", "out", f"{tag}_{s}_{nm}.txt")) for nm in ("top-left", "top-right", "bottom-left", "bottom-right")]
        fs = [(nm, f) for nm, f in fs if os.path.exists(f)]
        if not fs:
            continue
        r = g.get(f"{tag}/{s}", {})
        body = "".join(f"<details><summary>tile {nm}</summary>{longtext(mlx_answer(f), 0)}</details>" for nm, f in fs)
        out += side("Round 2: " + model, r.get("meta", "60% x 60% crops upscaled 2x, same prompt + 'report only this part'"), body, r.get("score"), r.get("reason", "ungraded"), "n/a")
    return out


def e2():
    d = jload(f"{EX}/e2.json")
    if not d:
        return "<p>pending</p>"
    out = []
    best_local, best_cloud = 0, 0
    for s, v in d["screens"].items():
        loc, cl = [], []
        for r in v["runs"]:
            fs = "".join(f'<li class="f-{esc(f["rating"])}">{esc(f["text"])} <span class="small">[{esc(f["rating"])}]</span></li>' for f in r["findings"]) or "<li>(no findings / NONE)</li>"
            c = r["counts"]
            meta = f'{esc(r.get("setup", ""))}; wall {r.get("wall_s") or r.get("wall_range") or "?"} s; {r.get("gen_tokens", "?")} tok out' + (f' at {r["gen_tok_s"]} tok/s' if r.get("gen_tok_s") else "")
            miss = ("<div class=small>missed: " + esc("; ".join(r.get("missed", []))) + "</div>") if r.get("missed") else ""
            body = f'<ul class="finds">{fs}</ul><div class="small">real {c["real"]} / partial {c["partial"]} / invented {c["invented"]}</div>{miss}'
            body += f'<details><summary>verbatim response</summary>{longtext(mlx_answer(P(r["file"])) if "from-mac" in r["file"] else open(P(r["file"])).read() if os.path.exists(P(r["file"])) else "", 0)}</details>'
            h = side(esc(r["model"]), meta, body, r.get("score"), r.get("reason", ""), "n/a")
            (cl if "Claude" in r["model"] else loc).append(h)
            if "Claude" in r["model"]:
                best_cloud = max(best_cloud, r.get("score") or 0)
            else:
                best_local = max(best_local, r.get("score") or 0)
        truth = "<div class=small><b>What is really wrong (grader, checked on the PNG):</b><ul>" + "".join(f"<li>{esc(t)}</li>" for t in v["truth"]) + "</ul></div>"
        rounds = tile_rounds(s)
        out.append(card(f"E2-{s}", "screenshot review", open(P("prompts", "p4.txt")).read().strip(), "constructed from your AGENTS.md squint rule; real usage: 28% of prompts are screenshot reviews",
                        mimg(P("inputs", s + ".png"), s, 520) + truth, "".join(loc) + rounds, "".join(cl)))
    SCORE.append(["Screenshot review (E2)", f"Gemma 4 31B thinking: {best_local}", f"Opus: {best_cloud}", "60-90 s vs 15-30 s per image"])
    return "".join(out)


LOOKS = ["1_photoreal_overcast", "2_golden_hour", "3_painterly", "4_grim_cold", "5_miniature_diorama"]
GRIM = ["g1_ground_fog", "g2_drizzle", "g3_hoarfrost", "g4_blue_dusk", "g5_bleach_bypass", "g6_cold_noon"]
CONCEPT = ["01_clash_at_the_ford", "02_deployment_board", "03_arena_traps", "04_siege_of_the_fortress", "05_unit_roster"]
SHEETS = ["armor_shield", "arrow", "weapon_sword"]


def gside(g, key, title, meta, body):
    r = g.get(key) or {}
    return side(title, meta, body, r.get("score"), r.get("reason", ""), r.get("check") if r else None)


def grid(items, w=260):
    return '<div class="grid">' + "".join(mimg(p, c, w) for p, c in items) + "</div>"


def cap(g, key, path, label):
    n = ((g.get(key) or {}).get("per_image") or {}).get(os.path.basename(path), "")
    return label + (": " + n if n else "")


def ip_rows(g, key, paths):
    return [(p, cap(g, key, p, l)) for p, l in paths]


def wall_of(prefix):
    t = "".join(open(f, errors="replace").read() for f in sorted(_glob.glob(P("from-mac", "trial", "out", "batch3*.log"))))
    return {m.group(1): float(m.group(2)) for m in re.finditer(r"^=== (\S+) \S+\nrc=0 wall_s=([\d.]+)", t, re.M) if m.group(1).startswith(prefix)}


def e3():
    g = jload(f"{EX}/e3_grades.json", {})
    m = P("media")
    out = []
    src1 = open(P("examples_src", "rerender_gen_1.py")).read()
    base = re.search(r'base = \((.*?)\)\n', src1, re.S)
    base = "".join(re.findall(r'"((?:[^"\\]|\\.)*)"', base.group(1))) if base else ""
    E = jload(P("outbox", "b33", "e.json"), {})
    w = wall_of("ip1")
    fke = ip_rows(g, "IP1/fke", [(f"{m}/IP1/fke_{k}.png", f"{k} ({w.get('ip1_fke_' + k, '?')} s)") for k in LOOKS])
    fkt = ip_rows(g, "IP1/fkt", [(f"{m}/IP1/fkt_{k}.png", f"{k} ({w.get('ip1_fkt_' + k, '?')} s)") for k in LOOKS])
    cl = ip_rows(g, "IP1/cloud", [(f"{m}/IP1/cloud_{k}.png", k) for k in LOOKS])
    left = (gside(g, "IP1/fke", "Round 1: FLUX.2 Klein 4B q4, image EDIT with the frame as input", "mflux-generate-flux2-edit, 4 steps, 1024x576, seed 1; prompt = the cloud scene description", grid(fke))
            + gside(g, "IP1/fkt", "Round 1: FLUX.2 Klein 4B q4, text-only (same prompt as cloud)", "mflux-generate-flux2, 4 steps, 1536x1024, seed 1", grid(fkt)))
    for key, tag, name, meta in [("IP1/fkr", "fke", "Round 2: FLUX.2 Klein 4B q4 edit, explicit edit instruction", "4 steps, 1024x576, seed 1"),
                                 ("IP1/qe", "qe", "Round 3: Qwen-Image-Edit-2511 q4, explicit edit instruction", "mflux-generate-qwen-edit, 20 steps, 1024x576, seed 1")]:
        rows = [(f"{m}/IP1r/{tag}_{k}.png", f"{k} ({w.get(f'ip1r_{tag}_' + k, '?')} s)") for k in LOOKS if os.path.exists(f"{m}/IP1r/{tag}_{k}.png")]
        if rows:
            left += gside(g, key, name, meta, grid(ip_rows(g, key, rows)))
    right = gside(g, "IP1/cloud", "gpt-image-2 low, text-only", "omp generate_image 1536x1024; what you picked from on 2026-11-24", grid(cl))
    out.append(card("E3-IP1", "screenshot re-render, 5 looks",
                    "given this screenshot from my game, take it through an image generator, and give me 5 very different ... they should all show a serious adult game\n-> do not add new concepts. just a polish on the rendering\n\nGenerator prompt (base, then one look line each):\n" + base
                    + ("\n\nRound 2/3 edit instruction (example, grim_cold):\n" + E["ip1"]["4_grim_cold"] if E else ""),
                    "session 01a20fe7, 2026-11-24", mimg(f"{m}/IP1/input_frame.jpg", "input: real game frame", 520), left, right))
    w = wall_of("ip2")
    fk = ip_rows(g, "IP2/fke", [(f"{m}/IP2/fke_{k}.png", f"{k} ({w.get('ip2_fke_' + k, '?')} s)") for k in GRIM])
    cl = ip_rows(g, "IP2/cloud", [(f"{m}/IP2/cloud_{k}.png", k) for k in GRIM])
    left = gside(g, "IP2/fke", "Round 1: FLUX.2 Klein 4B q4 edit from its own grim_cold", "4 steps, 1024x576, seed 1; prompt = the cloud scene description (base + grim + look)", grid(fk))
    for key, d, tag, name, meta in [("IP2/fkr", "IP2r", "fke", "Round 2: FLUX.2 Klein 4B q4 edit, explicit instruction", "4 steps, 1024x576, seed 1; input = round-1 Klein grim_cold"),
                                    ("IP2/zis", "IP2s", "zi", "Round 3: Z-Image Turbo q4, text-to-image, one strong lighting prompt per variant", "9 steps, 1024x576, seed 1; prompt = scene description + grim palette + variant lighting (outbox/b36/p.json)"),
                                    ("IP2/fks1", "IP2s", "fks1", "Round 3: FLUX.2 Klein 4B q4 edit of the raw game frame, stronger per-variant prompt, seed 1", "4 steps, 1024x576; input = the real game frame, not a previous output"),
                                    ("IP2/fks2", "IP2s", "fks2", "Round 3: same Klein edit, seed 2", "4 steps, 1024x576")]:
        ext = "jpg" if d == "IP2s" else "png"
        rows = [(f"{m}/{d}/{tag}_{k}.{ext}", f"{k} ({w.get(f'{d.lower()}_{tag}_' + k, '?')} s)") for k in GRIM if os.path.exists(f"{m}/{d}/{tag}_{k}.{ext}")]
        if rows:
            left += gside(g, key, name, meta, grid(ip_rows(g, key, rows)))
    out.append(card("E3-IP2", "6 grim-cold variants", "i like grim cold. more variants in that direction"
                    + ("\n\nRound 2 edit instruction (example, drizzle):\n" + E["ip2"]["g2_drizzle"] if E else "")
                    + "".join(f"\n\nRound 3 {n} (example, drizzle):\n" + jload(P("outbox", "b36", "p.json"), {}).get(k, {}).get("g2_drizzle", "") for k, n in (("t2i", "text-to-image prompt"), ("ed", "Klein edit instruction"))),
                    "session 01a20fe7, 2026-11-24; per-variant prompts in examples_src/rerender_gen_0.py",
                    mimg(f"{m}/IP1/fke_4_grim_cold.png", "local input: Klein grim_cold from IP1", 300) + mimg(f"{m}/IP1/cloud_4_grim_cold.png", "cloud input: gpt grim_cold", 300),
                    left, gside(g, "IP2/cloud", "gpt-image-2 low", "text-only, 1536x1024", grid(cl))))
    prompts = jload(os.path.join(D, "..", "concept", "v3", "prompts.json"), {}).get("prompts", {})
    w = wall_of("ip3_")
    for k in CONCEPT:
        fk = ip_rows(g, "IP3/fk", [(f"{m}/IP3/fk_{k}_seed_{s}.png", f"seed {s}") for s in (1, 2)])
        loc = gside(g, "IP3/fk", "FLUX.2 Klein 4B q4", f"4 steps, 1536x1024, seeds 1+2 in one call: {w.get('ip3_fk_' + k, '?')} s incl. load", grid(fk))
        loc += gside(g, "IP3/zi", "Z-Image Turbo q4", f"9 steps, 1536x1024, seed 1: {w.get('ip3_zi_' + k, '?')} s incl. load", grid(ip_rows(g, "IP3/zi", [(f"{m}/IP3/zi_{k}.png", "seed 1")])))
        if os.path.exists(f"{m}/IP3/qi_{k}.png"):
            loc += gside(g, "IP3/qi", "Qwen-Image 2.1 q4", f"30 steps, 1536x1024, seed 1: {w.get('ip3_qi_' + k, '?')} s incl. load", grid(ip_rows(g, "IP3/qi", [(f"{m}/IP3/qi_{k}.png", "seed 1")])))
        else:
            loc += side("Qwen-Image 2.1 q4", "30 steps, 1536x1024", "<p class=small>not finished before the report deadline</p>", None, "", None)
        cl = gside(g, "IP3/cloud", "gpt-image-2 low", "omp generate_image 1536x1024", grid(ip_rows(g, "IP3/cloud", [(f"{m}/IP3/cloud_{k}_1.png", "image 1")])))
        p = prompts.get(k, "")
        out.append(card(f"E3-IP3-{k[:2]}", "concept art: " + k[3:].replace("_", " "), p if isinstance(p, str) else json.dumps(p), "tmp/concept/v3/prompts.json", "", loc, cl))
    truth = g.get("IP4/truth") or {}
    ip4p = open(P("outbox", "b30", "ip4.txt")).read().strip()
    wall = {}
    for mm in re.finditer(r"^=== (ip4_\S+) \S+\nrc=0 wall_s=([\d.]+)", open(P("from-mac", "trial", "out", "batch30.log"), errors="replace").read(), re.M):
        wall[mm.group(1)] = mm.group(2)
    runs = {}
    for l in open(P("cloud", "out", "runs.jsonl")):
        r = json.loads(l)
        if r.get("case", "").startswith("ip4_"):
            runs[(r["model"], r["case"])] = r
    for s in SHEETS:
        tr = "<div class=small><b>Truth (grader, from the sheet):</b> " + esc("; ".join(truth.get(s, []))) + "</div>" if truth.get(s) else ""
        loc = ""
        for key, name, f, setup in [("IP4/g4", "Gemma 4 31B 4bit", f"ip4_g4_{s}", "thinking budget 1500, MTP drafter"), ("IP4/q36", "Qwen3.6-35B-A3B 4bit", f"ip4_q36_{s}", "no thinking")]:
            ps = ((g.get(key) or {}).get("per_sheet") or {}).get("sheet_" + s, {})
            body = (f'<div class=small>correct {ps.get("correct", "?")} / wrong {ps.get("wrong", "?")} / missed {ps.get("missed", "?")}; monochrome call {"ok" if ps.get("mono_ok") else "wrong" if ps else "?"}</div>' if ps else "")
            body += longtext(mlx_answer(P("from-mac", "trial", "out", f + ".txt")), 500)
            loc += gside(g, key, name, f"{setup}; wall {wall.get(f, '?')} s incl. load; round 1", body)
        for key, name, tag in [("IP4/g4r", "Gemma 4 31B 4bit + MTP", "ip4g"), ("IP4/q36r", "Qwen3.6-35B-A3B 4bit", "ip4q")]:
            tp = P("from-mac", "trial", "out", "b37", f"{tag}_{s}_table.txt")
            if os.path.exists(tp):
                ps = ((g.get(key) or {}).get("per_sheet") or {}).get("sheet_" + s, {})
                body = (f'<div class=small>correct {ps.get("correct", "?")} / wrong {ps.get("wrong", "?")} / missed {ps.get("missed", "?")}</div>' if ps else "")
                loc += gside(g, key, f"Round 3: {name}, half-row crops", "sheet cut into 9-cell half-rows, zoomed 2x, one line per cell; no thinking, temperature 0; prompt in outbox/b37/b37.py", body + longtext(open(tp).read(), 500))
        tp = P("from-mac", "trial", "out", "b38", f"ip4c_q36_{s}_table.txt")
        if os.path.exists(tp):
            ps = ((g.get("IP4/q36c") or {}).get("per_sheet") or {}).get("sheet_" + s, {})
            body = (f'<div class=small>correct {ps.get("correct", "?")} / wrong {ps.get("wrong", "?")} / missed {ps.get("missed", "?")}</div>' if ps else "")
            loc += gside(g, "IP4/q36c", "Round 4: Qwen3.6-35B-A3B 4bit, one cell per call", "each 64x76 cell cropped and zoomed 4x, blank cells skipped by pixel stddev, model loaded once in-process; temperature 0, 60 tokens; solo 0.4 s/cell, 68 s for 3 sheets incl. load; script outbox/b38/b38.py", body + longtext(open(tp).read(), 500))
        clh = ""
        for model, eff, key in [("claude-opus-5-5", "low", "IP4/opus"), ("claude-sonnet-5-5", "high", "IP4/sonnet"), ("claude-haiku-5-5", "low", "IP4/haiku")]:
            r = runs.get((model, f"ip4_{s}"), {})
            ps = ((g.get(key) or {}).get("per_sheet") or {}).get("sheet_" + s, {})
            body = (f'<div class=small>correct {ps.get("correct", "?")} / wrong {ps.get("wrong", "?")} / missed {ps.get("missed", "?")}; monochrome call {"ok" if ps.get("mono_ok") else "wrong"}</div>' if ps else "")
            fp = P("cloud", "out", f"{model}_ip4_{s}_r1.txt")
            body += longtext(open(fp).read() if os.path.exists(fp) else "", 500)
            clh += gside(g, key, model, f"effort {eff}; first token {r.get('first_token_s', '?')} s, wall {r.get('wall_s', '?')} s", body)
        out.append(card(f"E3-IP4-{s}", "icon curation: " + s.replace("_", " "), ip4p + "\n\n(real asks: \"show me 3 icons from every pack\", \"take the monochrome icon-like / svg-like ones\", \"gimme table with combat related stuff for each pack\")",
                        "session 01a20c47, 2026-11-24", mimg(f"{m}/IP4/sheet_{s}.png", "input sheet", 520) + tr, loc, clh))
    ip5 = sorted(_glob.glob(f"{m}/IP5/*.png"))
    if ip5:
        r = g.get("IP5") or {}
        body = cutout_gallery("birefnet-general-lite", mimg)
        meta = "rembg (onnxruntime, CPU) on 3 local 1024 px shields; first run per model includes its download (150-200 s), then 2.2-2.7 s (u2net, isnet) and 4.6-4.8 s (birefnet-lite) per image; 64 px by Lanczos; round 1"
        out.append(card("E3-IP5", "background removal + 64 px", "Cut the generated shield icons out to transparent PNG, then downscale to 64 px", "constructed (optional in the spec)", "",
                        side("rembg birefnet-lite on the Mac CPU", meta, body, r.get("score"), "Worked on all 3 shields. Successful birefnet-lite outputs shown; other methods are listed under Every attempt.", r.get("check"))
                        + side("rembg u2net on the Mac CPU", meta, cutout_gallery("u2net", mimg), 4, "Worked on all 3 shields.", True)
                        + side("rembg isnet on the Mac CPU", meta, cutout_gallery("isnet-general-use", mimg), None, "Partially failed: hollowed out the Qwen-Image shield. Not the recommended result.", False),
                        hosted_media("cutout")))
    sc = lambda k: (g.get(k) or {}).get("score")
    NAMES = {"fke": "Klein edit r1", "fkr": "Klein edit r2", "qe": "Qwen-Image-Edit r3"}

    def best(ip):
        s = [(sc(f"{ip}/{t}"), n) for t, n in NAMES.items() if sc(f"{ip}/{t}") is not None]
        return max(s) if s else (None, "")
    if g:
        b1, b2 = best("IP1"), best("IP2")
        SCORE.append(["Screenshot re-render (IP1) / grim variants (IP2)", f"{b1[1]}: {b1[0]} / {b2[1]}: {b2[0]}", f"gpt-image-2: {sc('IP1/cloud')}/{sc('IP2/cloud')}", "Klein 8-12 s, Qwen edit see card vs ~14 s per image"])
        SCORE.append(["Concept art (IP3)", f"Klein {sc('IP3/fk')}, Z-Image {sc('IP3/zi')}, Qwen-Image {sc('IP3/qi')}", f"gpt-image-2: {sc('IP3/cloud')}", "15 s / 50 s / ~195 s vs ~14 s"])
        SCORE.append(["Icon curation via vision (IP4)", f"Gemma 31B {sc('IP4/g4')}, Qwen3.6 {sc('IP4/q36')}", f"Opus {sc('IP4/opus')}, Sonnet {sc('IP4/sonnet')}, Haiku {sc('IP4/haiku')}", "20-90 s vs 11-31 s"])
        SCORE.append(["Background removal (IP5)", f"rembg u2net / birefnet-lite: {sc('IP5')}", "BRIA RMBG 2.0 hosted (not quality-rated)", "see measured per-image times"])
    return "".join(out)


def e4():
    d = jload(f"{EX}/e4.json", {})
    out = []
    for k in ["L1", "L2", "L3", "L4"]:
        c = d.get(k)
        if not c:
            out.append(f'<div class="card"><h3>{k}</h3><p><span class="b pend">pending (running)</span></p></div>')
            continue
        def runs(lst):
            h = ""
            for r in lst:
                body = f'<div class="small">files: {esc(", ".join(r.get("files", [])) or "-")}; +{r.get("added", 0)} / -{r.get("removed", 0)}</div>'
                body += f'<div class="small">{esc(r.get("check_text", "").replace("None", "not run"))}</div>'
                if r.get("answer"):
                    body += f'<details><summary>answer</summary><pre>{esc(clean_out(r["answer"]))}</pre></details>'
                if r.get("diff"):
                    body += f'<details><summary>diff</summary><pre>{esc(r["diff"])}</pre></details>'
                h += side(esc(r["title"]), esc(r.get("meta", "")), body, r.get("score"), r.get("reason", ""), r.get("check"))
            return h
        out.append(card(k, c["title"], c["prompt"], c["source"], "", runs(c["local"]) + r2_sides(k), runs(c["cloud"]), c.get("note", "")))
        if c.get("score_row"):
            SCORE.append(c["score_row"])
    return "".join(out)

def r2_sides(k):
    h = ""
    for r in jload(P("e4", "rounds2.json"), []):
        if r["task"] != k:
            continue
        d = P(r["dir"])
        body = f'<div class="small">{esc(r["result"])}</div>'
        for f, lab in [("answer.md", "answer"), ("diff.patch", "diff"), ("build.txt", "build log")]:
            if os.path.exists(os.path.join(d, f)):
                t = open(os.path.join(d, f), errors="replace").read()
                body += f'<details><summary>{lab} ({len(t)} chars)</summary><pre>{esc(clean_out(t)[:40000])}</pre></details>'
        tag = " (shared GPU, contended)" if "OOM" in r["result"] or "concurrent" in r["approach"] else ""
        h += side(f'Round {r["round"]}: {esc(r["approach"])}', f'{r["wall_s"]} s wall{tag}', body, r.get("score"), "", r.get("check"))
    return h



def rounds():
    d = jload(f"{EX}/rounds.json", []) + [dict(r, test="E4-" + r["task"]) for r in jload(P("e4", "rounds2.json"), [])]
    if not d:
        return "<p><span class='b pend'>pending</span></p>"
    rows = [[esc(r["test"]), esc(r["round"]), esc(r["approach"]), esc(r["model"]), esc(str(r.get("wall_s", ""))), stars(r.get("score")), pf(r.get("check", "n/a")), esc(r["result"])] for r in d]
    return table(rows, ["failed test", "round", "new approach", "model", "wall s", "rating", "check", "result"])


ROUND_MEDIA = jload(f"{EX}/round_media.json", {}) or {}

_e1, _e2, _e3, _e4 = e1(), e2(), e3(), e4()
LEGEND = ("<p class=small><b>Rating</b>: 5 = as good as you would accept from Opus; 4 = usable with a quick look; 3 = usable after a fix; 2 = mostly wrong; 1 = failed or empty. "
          "<b>Check</b> = objective test (compiles, build green, hash unchanged, recall count). Findings: "
          "<span class='f-real'>real</span>, <span class='f-partial'>partial</span>, <span class='f-invented'>invented</span> (checked against the PNG). "
          "Click any image for full size. Prompts marked constructed are not from your history.</p>")
EXAMPLES = (f"<h2>Examples: your real tasks, local (left) vs cloud (right)</h2>{LEGEND}"
            f"<h3>Scoreboard: best local vs best cloud per family</h3>{table(SCORE, ['family', 'best local', 'best cloud', 'speed'])}"
            f"<h2>Retry rounds on failures</h2><p class=small>Every new approach tried on a failed or partial test, failures included. The Summary tab reports only the best.</p>{rounds()}"
            f"<h2>E1 Generation: images, edits, video, sound, 3D (every output, rejects included)</h2>{_e1}"
            f"<h2>E2 Screenshot review, all models</h2>{_e2}"
            f"<h2>E3 Image processing from your concept work</h2>{_e3}"
            f"<h2>E4 Coding ladder: rename, perf, refactor, multiplayer</h2>{_e4}")
