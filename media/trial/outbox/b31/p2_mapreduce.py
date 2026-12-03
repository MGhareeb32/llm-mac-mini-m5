import re, json, sys
from common import gen, H
model = sys.argv[1]; tag = sys.argv[2]
t = open(H + "/long.txt").read()
chunks = re.split(r"(?m)^(?=commit [0-9a-f]{40}$)", t)
chunks = [c for c in chunks if c.startswith("commit ")]
ask = ("Above is exactly one git commit with its diff. Does this commit touch audio, the mixer, or test screens "
       "(files under src/audio, mixer code, test_screen/ files, or the test screen runner)? "
       "Reply with exactly one line: <first 7 chars of the hash> | <subject> | YES or NO | <the changed files in those areas, comma-separated, or -> . "
       "Do not invent hashes or files.")
rows = []; tot = 0
for i, c in enumerate(chunks):
    ans, w, st = gen(model, c + "\n\n" + ask, ["--no-enable-thinking", "--max-tokens", "300", "--temperature", "0.0"], f"{H}/out/{tag}_c{i:02d}.txt")
    tot += w
    line = ans.splitlines()[0] if ans else ""
    rows.append({"i": i, "hash_true": c[7:14], "chars": len(c), "wall_s": w, "prompt_tok": st.get("Prompt"), "line": line[:400]})
    print(json.dumps(rows[-1]), flush=True)
yes = [r["line"] for r in rows if "| YES" in r["line"].upper().replace("|YES", "| YES")]
open(f"{H}/out/{tag}_final.txt", "w").write("\n".join(yes) + "\n")
print(json.dumps({"tag": tag, "yes": len(yes), "total_wall_s": round(tot, 1)}))
