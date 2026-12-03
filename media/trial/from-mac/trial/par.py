import json, sys, time, threading, urllib.request, argparse
ap = argparse.ArgumentParser()
ap.add_argument("--model", required=True)
ap.add_argument("--n", type=int, required=True)
ap.add_argument("--ctx-bytes", type=int, default=0)
ap.add_argument("--question", default="Summarize the change above in one sentence.")
ap.add_argument("--max-tokens", type=int, default=256)
ap.add_argument("--tag", default="")
ap.add_argument("--port", type=int, default=8000)
ap.add_argument("--seed-offset", type=int, default=0)
ap.add_argument("--shared", action="store_true")
a = ap.parse_args()
long = open("/Users/me/trial/long.txt").read()
res = [None] * a.n
def one(i):
    off = 0 if a.shared else ((i + a.seed_offset) * 7919) % max(1, len(long) - a.ctx_bytes)
    ctx = long[off:off + a.ctx_bytes] if a.ctx_bytes else ""
    if a.shared:
        content = ctx + f"\n\nAgent {i}. " + a.question
    else:
        content = (f"Agent {i}.\n" + ctx + "\n\n" + a.question) if ctx else f"Agent {i}. {a.question}"
    body = {"model": a.model, "messages": [{"role": "user", "content": content}], "max_tokens": a.max_tokens,
            "temperature": 0.7, "stream": True, "stream_options": {"include_usage": True},
            "chat_template_kwargs": {"enable_thinking": False}}
    req = urllib.request.Request(f"http://127.0.0.1:{a.port}/v1/chat/completions", json.dumps(body).encode(), {"content-type": "application/json"})
    t0 = time.time(); first = None; usage = {}; n = 0; err = None
    try:
        with urllib.request.urlopen(req, timeout=3600) as r:
            for raw in r:
                line = raw.decode().strip()
                if not line.startswith("data:") or line == "data: [DONE]":
                    continue
                ev = json.loads(line[5:])
                if ev.get("usage"):
                    usage = ev["usage"]
                for ch in ev.get("choices", []):
                    if ch.get("delta", {}).get("content") or ch.get("delta", {}).get("reasoning_content"):
                        n += 1
                        if first is None:
                            first = time.time()
    except Exception as e:
        err = str(e)[:200]
    t1 = time.time()
    out = usage.get("completion_tokens", n)
    res[i] = {"i": i, "ttft": round(first - t0, 2) if first else None, "wall": round(t1 - t0, 2),
              "prompt_tokens": usage.get("prompt_tokens"), "cached": (usage.get("prompt_tokens_details") or {}).get("cached_tokens"),
              "out": out, "dec_tps": round((out - 1) / (t1 - first), 1) if first and t1 > first and out > 1 else None, "err": err}
T0 = time.time()
th = [threading.Thread(target=one, args=(i,)) for i in range(a.n)]
[t.start() for t in th]; [t.join() for t in th]
T = time.time() - T0
ok = [r for r in res if r and not r["err"]]
tot_out = sum(r["out"] for r in ok)
tot_in = sum(r["prompt_tokens"] or 0 for r in ok)
ttfts = sorted(r["ttft"] for r in ok if r["ttft"] is not None)
summ = {"tag": a.tag, "model": a.model, "n": a.n, "ctx_bytes": a.ctx_bytes, "ok": len(ok), "batch_wall": round(T, 2),
        "prompt_tokens_total": tot_in, "out_total": tot_out, "agg_out_tps": round(tot_out / T, 1),
        "ttft_min": ttfts[0] if ttfts else None, "ttft_med": ttfts[len(ttfts)//2] if ttfts else None, "ttft_max": ttfts[-1] if ttfts else None,
        "per_req_dec_tps_med": sorted(r["dec_tps"] or 0 for r in ok)[len(ok)//2] if ok else None,
        "cached_total": sum(r["cached"] or 0 for r in ok)}
print(json.dumps(summ))
with open("/Users/me/trial/out/par.jsonl", "a") as f:
    f.write(json.dumps({"summary": summ, "reqs": res}) + "\n")
