import base64
import json
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INPUTS = os.path.join(ROOT, "inputs")
PROMPTS = os.path.join(ROOT, "prompts")
OUT = os.path.join(ROOT, "cloud", "out")
CFG = open(os.path.expanduser("~/.omp/agent/models.yml")).read()
BASE = re.search(r"anthropic:\n\s+baseUrl: (\S+)", CFG).group(1)
KEY = os.environ[re.search(r"anthropic:\n\s+baseUrl: \S+\n\s+apiKey: (\S+)", CFG).group(1).strip("'\"")]
HEADERS = {
    "content-type": "application/json",
    "anthropic-version": "2023-06-01",
    "x-api-key": KEY,
    "authorization": "Bearer " + KEY,
    "user-agent": "omp-bench/1.0",
    "Usage-Tag": '["omp","coding-agent","models-config"]',
    "Request-Context": "{}",
}


def read(path):
    return open(path).read()


def text_block(text, cache=False):
    block = {"type": "text", "text": text}
    if cache:
        block["cache_control"] = {"type": "ephemeral"}
    return block


def image_block(path):
    data = base64.b64encode(open(path, "rb").read()).decode()
    return {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": data}}


def case(name):
    p = lambda n: read(os.path.join(PROMPTS, n))
    i = lambda n: os.path.join(INPUTS, n)
    body = read(i("diff.txt"))
    body = body[body.index("diff --git"):]
    cases = {
        "p1": ([text_block(body + "\n" + p("p1.txt"))], 400, 0.7),
        "p2": ([text_block(read(i("long.txt")), True), text_block("\n" + p("p2.txt"))], 800, 0.7),
        "p3": ([text_block(p("p3.txt"))], 1500, 0.7),
        "p4_ui_dropdown": ([image_block(i("ui_dropdown.png")), text_block(p("p4.txt"))], 800, 0.2),
        "p4_gore_clash": ([image_block(i("gore_clash.png")), text_block(p("p4.txt"))], 800, 0.2),
        "p4_deployment_preview_own": ([image_block(i("deployment_preview_own.png")), text_block(p("p4.txt"))], 800, 0.2),
        "p5": ([text_block(p("p5.txt"))], 400, 0.7),
        "p6": ([text_block(read(i("long.txt")), True), text_block("\n\n" + p("p6.txt"))], 400, 0.7),
    }
    return cases[name]


def run(model, name, tag):
    content, max_tokens, temperature = case(name)
    effort = os.environ.get("EFFORT", "low")
    payload = {"model": model, "max_tokens": max_tokens + 16000, "stream": True,
               "messages": [{"role": "user", "content": content}]}
    if effort == "off":
        payload["thinking"] = {"type": "disabled"}
        payload["max_tokens"] = max_tokens
    else:
        payload["thinking"] = {"type": "adaptive"}
        payload["output_config"] = {"effort": effort}
    req = urllib.request.Request(BASE.rstrip("/") + "/v1/messages", json.dumps(payload).encode(), HEADERS)
    start = time.time()
    first = None
    any_first = None
    text = []
    usage = {}
    with urllib.request.urlopen(req, timeout=600) as resp:
        for raw in resp:
            line = raw.decode().strip()
            if not line.startswith("data:"):
                continue
            event = json.loads(line[5:])
            if event["type"] == "message_start":
                usage.update(event["message"].get("usage", {}))
            elif event["type"] == "content_block_delta" and any_first is None:
                any_first = time.time()
            if event["type"] == "content_block_delta" and event["delta"].get("type") == "text_delta":
                if first is None:
                    first = time.time()
                text.append(event["delta"]["text"])
            elif event["type"] == "message_delta":
                usage.update(event.get("usage", {}))
    end = time.time()
    out = usage.get("output_tokens", 0)
    prompt = usage.get("input_tokens", 0) + usage.get("cache_read_input_tokens", 0) + usage.get("cache_creation_input_tokens", 0)
    row = {"model": model, "case": name, "tag": tag, "effort": effort, "prompt_tokens": prompt,
           "cache_read": usage.get("cache_read_input_tokens", 0), "cache_write": usage.get("cache_creation_input_tokens", 0),
           "output_tokens": out, "first_token_s": round(any_first - start, 2) if any_first else None,
           "first_text_s": round(first - start, 2) if first else None, "wall_s": round(end - start, 2),
           "gen_tok_s": round((out - 1) / (end - any_first), 1) if any_first and end > any_first and out > 1 else None}
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, f"{model}_{name}_{tag}.txt"), "w").write("".join(text))
    with open(os.path.join(OUT, "runs.jsonl"), "a") as f:
        f.write(json.dumps(row) + "\n")
    print(json.dumps(row), flush=True)


if __name__ == "__main__":
    model, tag = sys.argv[1], sys.argv[2]
    for name in sys.argv[3:]:
        try:
            run(model, name, tag)
        except Exception as e:
            print(json.dumps({"model": model, "case": name, "error": str(e)[:300]}), flush=True)
