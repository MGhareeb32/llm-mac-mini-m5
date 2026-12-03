const D = window.DATA;
const SHORT = {
  q36: "Qwen3.6 35B", cnx: "Coder-Next", q38: "Qwen3.8 27B", "q38-8": "Qwen3.8 27B 8b", g31: "Gemma 31B", "g31-mtp": "Gemma 31B+MTP",
  g26: "Gemma 26B", ink: "Inkling Mini", klein: "Klein 4B", zimg: "Z-Image", qimg: "Qwen-Image", "qimg-edit": "Qwen-Image-Edit",
  rembg: "rembg", hy3d: "Hunyuan3D mini", hy3d21: "Hunyuan3D 2.1", sa3: "Stable Audio", ltx: "LTX 2.3", wan: "Wan 2.2",
  haiku: "Haiku", sonnet: "Sonnet", opus: "Opus", gptimg: "gpt-image-2",
  "hf-rmbg": "BRIA hosted", "hf-hy3d": "Hunyuan3D hosted", "hf-sa3": "Stable Audio hosted", "hf-ltx": "LTX hosted", "hf-wan": "Wan hosted",
};
const COLS = Object.keys(SHORT);
const PLACES = ["local", "cloud", "hosted"];
const BADGE = { local: "loc", "local-only": "loc", split: "spl", cloud: "cld", hosted: "nt", tie: "nt" };
const NAV = [["What to run where", "#/"], ["Evidence", "#/matrix"], ["Limits and scaling", "#/machines"], ["Setup", "#/setup"]];
const ROUTE_TABLE = [];

const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));
const modelById = byId(D.models);
const areaById = byId(D.areas);
const scenById = byId(D.scenarios);
const taskById = {};
const runById = {};
const uses = {};
const useOf = (id) => (uses[id] ||= new Set());
const runOf = (s, id) => runById[`${s.id}/${id}`];
for (const a of D.areas) for (const t of a.tasks) {
  t.area = a;
  if (!t.attempts.length) t.attempts = [t.local, t.cloud].filter(Boolean);
  taskById[t.id] = t;
  for (const x of t.attempts) useOf(x.model).add(t);
}
for (const s of D.scenarios) {
  s.what = Object.fromEntries(s.task.checks.map((c) => [c.id, c.what]));
  for (const r of s.runs) {
    r.scen = s;
    runById[`${s.id}/${r.id}`] = r;
    useOf(r.model);
  }
}

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const num = (v, unit = "") => (v === null || v === undefined || v === "" ? "–" : `${esc(v)}${unit}`);
const where = (id) => modelById[id]?.where || "local";
const name = (id) => SHORT[id] || modelById[id]?.name || id;
const shortTitle = (s) => s.title.split(/[:,]/)[0];
const L = {
  model: (id) => `#/model/${id}`,
  area: (id) => `#/area/${id}`,
  task: (id) => `#/task/${id}`,
  scen: (id) => `#/scenario/${id}`,
  run: (r) => `#/run/${r.scen.id}/${r.id}`,
};

function ratio(score, pass) {
  if (/unrated|not measured/i.test(score ?? "")) return null;
  const m = /(\d+(?:\.\d+)?)\s*\/\s*(\d+)/.exec(score ?? "");
  if (m) return Math.min(1, +m[1] / +m[2]);
  if (/pass/i.test(score ?? "")) return 1;
  if (/fail/i.test(score ?? "")) return 0;
  if (pass === true) return 1;
  if (pass === false) return 0;
  return null;
}
const ra = (a) => ratio(a.score, a.pass);
const best = (list, rank) => list.reduce((b, x) => ((rank(x) ?? -1) > (rank(b) ?? -1) ? x : b));
function bestFor(t, id) {
  const list = t.attempts.filter((x) => x.model === id);
  return list.length ? best(list, ra) : null;
}
function shortScore(s) {
  const t = String(s ?? "");
  if (t.length <= 12) return s;
  const all = /ALL PASS (\d+)/.exec(t);
  return /\d+(?:\.\d+)?\s*\/\s*\d+/.exec(t)?.[0] || (all ? `${all[1]}/${all[1]}` : /pass|fail|void/i.exec(t)?.[0] || t.slice(0, 12));
}

const heat = (r) => (r === null ? "" : `style="--r:${r.toFixed(2)}"`);
const chip = (r, text) => `<span class="sc" ${heat(r)}>${esc(text)}</span>`;
const sc = (score, pass) => chip(ratio(score, pass), shortScore(score) ?? "–");
const badge = (v) => `<span class="b ${BADGE[v] || "nt"}">${esc(v)}</span>`;
const mlink = (id) => `<a href="${L.model(id)}">${esc(name(id))}</a>`;
const tlink = (t) => `<a href="${L.task(t.id)}">${esc(t.title)}</a>`;
const fold = (title, body) => `<details><summary>${title}</summary><div class="fold">${body}</div></details>`;
const bullets = (list) => `<ul class="concl">${list.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;
const src = (p) => "media/" + p.split("/").map(encodeURIComponent).join("/");
const filelink = (p, label) => `<a href="${src(p)}" target="_blank">${esc(label || p.split("/").pop())}</a>`;
const times = (v) => (v ? `${esc(v)}×` : "–");

function table(head, rows, rowCls = [], cls = "") {
  const keep = head.map((_, i) => rows.some((r) => ![null, undefined, "", "–"].includes(r[i])));
  const cut = (list) => list.filter((_, i) => keep[i]);
  return `<table class="${cls}"><thead><tr>${cut(head).map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r, i) => `<tr class="${rowCls[i] || ""}">${cut(r).map((x) => `<td>${x ?? "–"}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;
}

const siteBtn = (p, label) => `<a class="btn" href="${src(p)}/index.html" target="_blank">${label}</a>`;

function media(m) {
  const cap = `<figcaption>${esc(m.cap)}</figcaption>`;
  const small = src(m.thumb || m.src);
  if (m.kind === "img") return `<figure><button class="zoom" data-src="${src(m.src)}"><img loading="lazy" decoding="async" src="${small}" alt=""></button>${cap}</figure>`;
  if (m.kind === "video") return `<figure><video controls preload="none" ${m.thumb ? `poster="${small}"` : ""} src="${src(m.src)}"></video>${cap}</figure>`;
  if (m.kind === "audio") return `<figure class="wide"><audio controls preload="none" src="${src(m.src)}"></audio>${cap}</figure>`;
  if (m.kind === "site") return `<figure class="wide">${siteBtn(m.src, "Open the built site")}${cap}</figure>`;
  return `<figure class="wide">${filelink(m.src, m.cap)}</figure>`;
}
const gallery = (list) => (list?.length ? `<div class="gal">${list.map(media).join("")}</div>` : "");

function pick(text) {
  const [id, ...rest] = text.split(" ");
  if (!modelById[id]) return esc(text);
  const tail = rest.join(" ");
  return `${mlink(id)}: ${esc(tail.includes(":") ? tail.slice(tail.indexOf(":") + 1).trim() : tail)}`;
}

function heatmap(rows, models, tail = "") {
  const cols = COLS.filter((id) => models.has(id));
  const groups = PLACES.map((w) => [w, cols.filter((id) => where(id) === w).length]).filter(([, n]) => n);
  const extra = tail ? `<th>${tail}</th>` : "";
  const top = `<tr><th></th>${groups.map(([w, n]) => `<th class="grp ${w}" colspan="${n}">${w}</th>`).join("")}${tail ? "<th></th>" : ""}</tr>`;
  const head = `<tr><th></th>${cols.map((id) => `<th class="vh"><a href="${L.model(id)}">${esc(name(id))}</a></th>`).join("")}${extra}</tr>`;
  const body = rows.map((row) => {
    if (row.sep) return `<tr class="sep"><td colspan="${cols.length + 1 + (tail ? 1 : 0)}">${esc(row.sep)}</td></tr>`;
    const cells = cols.map((id) => {
      const c = row.cell(id);
      return `<td>${c ? `<a class="hc" href="${c.href}" ${heat(c.r)}>${esc(c.text)}</a>` : ""}</td>`;
    });
    return `<tr><td class="rl">${row.label}</td>${cells.join("")}${tail ? `<td class="tail">${row.tail}</td>` : ""}</tr>`;
  });
  return `<table class="heat"><thead>${top}${head}</thead><tbody>${body.join("")}</tbody></table>`;
}

function legend(ran) {
  const steps = D.scale.slice(D.scale.indexOf(":") + 1).split(",").map((s) => s.split("=").map((x) => x.trim()));
  return `<p class="legend">${steps.map(([n, what]) => `<span>${chip(n / 5, n)}${esc(what)}</span>`).join("")}${ran ? `<span>${chip(null, "ran")}run, not scored</span>` : ""}</p>`;
}

function page(title, crumbs, body) {
  const trail = crumbs.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join(" › ");
  return `<nav class="crumbs">${trail}</nav><h1>${esc(title)}</h1>${body}`;
}

function route(pattern, tab, fn, list) {
  ROUTE_TABLE.push([pattern, tab, fn, list]);
}

function roleCard(s) {
  const [role, note] = s.role.split(/ \((.+)\)$/);
  const ev = s.task_ids.map((id) => taskById[id]).map((t) => `<a class="go" href="${L.task(t.id)}">${sc(t.local?.score)}${sc(t.cloud?.score)}</a>`).join("");
  return `<div class="role"><h3><span>${esc(role)}${note ? ` <span class="dim">${esc(note)}</span>` : ""}</span>${mlink(s.model)}</h3>${s.why ? `<p class="why">${esc(s.why)}</p>` : ""}${ev ? `<p class="ev">${ev}</p>` : ""}</div>`;
}

route(/^#\/$/, 0, () => {
  const lane = (w) => D.setup.stack.filter((s) => s.where === w).map(roleCard).join("");
  const [head, sub] = D.setup.headline;
  return `<h1 class="hero">${esc(head)}</h1>
<p class="lede wide">${esc(sub)}</p>
<div class="lanes"><section class="lane cloud"><h2>Cloud · Claude via omp</h2>${lane("cloud")}</section>
<section class="lane local"><h2>Local · on the Mac<span>score pairs: local | cloud on the deciding task</span></h2><div class="g4">${lane("local")}</div></section></div>`;
});

function areaRow(a) {
  return {
    label: `<a href="${L.area(a.id)}">${esc(a.title)}</a> ${badge(a.verdict)}`,
    cell: (id) => {
      const hits = a.tasks.map((t) => bestFor(t, id)).filter(Boolean);
      if (!hits.length) return null;
      const rated = hits.map(ra).filter((r) => r !== null);
      if (!rated.length) return { r: null, text: "ran", href: L.area(a.id) };
      const r = rated.reduce((sum, x) => sum + x, 0) / rated.length;
      return { r, text: (5 * r).toFixed(1), href: L.area(a.id) };
    },
  };
}

function scenRow(s) {
  return {
    label: `<a href="${L.scen(s.id)}">${esc(shortTitle(s))}</a> <span class="dim">reference ${esc(shortScore(s.reference.result))}</span>`,
    cell: (id) => {
      const runs = s.runs.filter((r) => r.model === id);
      if (!runs.length) return null;
      const passed = (r) => (/(\d+)\s*\/\s*\d+/.exec(r.result)?.[1] ?? -1) / s.task.checks_n;
      const b = best(runs, passed);
      return { r: Math.max(0, passed(b)), text: shortScore(b.result), href: L.run(b) };
    },
  };
}

route(/^#\/matrix$/, 1, () => {
  const rows = [...D.areas.map(areaRow), { sep: "Whole projects: checks passed by the best run" }, ...D.scenarios.map(scenRow)];
  const cells = rows.filter((row) => !row.sep).flatMap((row) => Object.keys(uses).map((id) => [id, row.cell(id)])).filter(([, c]) => c);
  const scored = new Set(cells.filter(([, c]) => c.r !== null).map(([id]) => id));
  return page("Every task type against every model", [],
    `<p class="lede">A cell is the best score per task, averaged over the area, out of 5.</p>` +
    legend(cells.some(([id, c]) => scored.has(id) && c.r === null)) + heatmap(rows, scored));
}, () => ["#/matrix"]);

route(/^#\/area\/([^/]+)$/, 1, (id) => {
  const a = areaById[id];
  const rows = a.tasks.map((t) => ({
    label: tlink(t),
    cell: (m) => {
      const x = bestFor(t, m);
      return x ? { r: ra(x), text: shortScore(x.score) ?? "–", href: L.task(t.id) } : null;
    },
    tail: `${badge(t.winner)} <span class="dim">${esc(t.why)}</span>`,
  }));
  const models = new Set(a.tasks.flatMap((t) => t.attempts.map((x) => x.model)));
  return page(a.title, [], `<p class="lede">${badge(a.verdict)} ${esc(a.conclusion)}</p><p>Best local setup: ${pick(a.pick)}</p>` +
    heatmap(rows, models, "winner"));
}, () => D.areas.map((a) => L.area(a.id)));

function attemptTable(list, picks) {
  return table(["model", "score", "sec", "tok/s", "GB", "setup", "result"],
    list.map((x) => [mlink(x.model), sc(x.score, x.pass), num(x.time_s), num(x.tps), num(x.peak_gb), esc(x.setup), esc(x.result)]),
    list.map((x) => (picks.includes(x.model) ? "pick" : "")));
}

route(/^#\/task\/([^/]+)$/, 1, (id) => {
  const t = taskById[id];
  const groups = {};
  for (const x of t.attempts) (groups[x.model] ||= []).push(x);
  const tops = Object.values(groups).map((list) => best(list, ra))
    .sort((x, y) => PLACES.indexOf(where(x.model)) - PLACES.indexOf(where(y.model)));
  const rest = t.attempts.filter((x) => !tops.includes(x));
  return page(t.title, [[t.area.title, L.area(t.area.id)]],
    `<p class="lede">${esc(t.experiment)}${t.real && /\breal\b/.test(t.experiment) ? "" : ` <span class="tag pr">${t.real ? "real repo task" : "constructed test"}</span>`}</p>` +
    `<p class="res">${badge(t.winner)} ${esc(t.why)}</p>` +
    attemptTable(tops, [t.local?.model, t.cloud?.model]) +
    (rest.length ? fold(`Other attempts (${rest.length})`, attemptTable(rest, [])) : "") + gallery(t.media));
}, () => Object.keys(taskById).map(L.task));

route(/^#\/model\/([^/]+)$/, 1, (id) => {
  const m = modelById[id] || { name: name(id), where: where(id) };
  const tasks = useOf(id);
  const flags = Object.fromEntries(D.setup.human.per_task.filter((p) => p.model === id).map((p) => [p.task, p.flags]));
  const roles = D.setup.stack.filter((s) => s.model === id).map((s) => esc(s.role));
  const facts = [m.kind, m.runtime, m.size_gb != null && `${m.size_gb} GB on disk`, m.peak_gb != null && `${m.peak_gb} GB peak`,
    m.decode_tps != null && `${m.decode_tps} tok/s decode`, m.prefill_tps != null && `${m.prefill_tps} tok/s prefill`, m.load_s != null && `${m.load_s} s load`].filter(Boolean);
  const speed = D.machines.speed.filter((s) => s.model === id);
  return page(m.name, [], `<p class="lede">${badge(m.where)} ${esc(m.best_at || "")}</p><p class="dim">${facts.map(esc).join(" · ")}</p>` +
    (roles.length ? `<p>Recommended for: <b>${roles.join(" · ")}</b></p>` : "") +
    table(["task", "score", "sec", "tok/s", "GB"], [...tasks].map((t) => {
      const x = bestFor(t, id);
      return [tlink(t), sc(x.score, x.pass), num(x.time_s), num(x.tps), num(x.peak_gb)];
    })) +
    fold(`How each task was run (${tasks.size})`, table(["task", "run with"], [...tasks].map((t) =>
      [tlink(t), flags[t.id] ? `<code>${esc(flags[t.id])}</code>` : esc(bestFor(t, id).setup)]))) +
    (speed.length ? fold(`Speed measurements (${speed.length})`, table(["task", "gen tok/s", "prefill tok/s", "wall s", "peak GB"],
      speed.map((s) => [esc(s.task), num(s.gen_tps), num(s.pf_tps), num(s.wall_s), num(s.peak_gb)]))) : ""));
}, () => Object.keys(uses).map(L.model));

function checkMatrix(s) {
  const head = ["check", "what", ...s.matrix.cols.map((id) => `<a href="${L.run(runOf(s, id))}">${esc(id)}</a>`)];
  return table(head, s.matrix.rows.map((row) => [`<code>${esc(row.check)}</code>`, `<span class="dim">${esc(s.what[row.check])}</span>`,
    ...s.matrix.cols.map((id) => (row.cells[id] ? `<span class="mx mx-${row.cells[id]}">${row.cells[id] === "pass" ? "✓" : "✗"}</span>` : ""))]));
}

function ladder(s, runs) {
  const stage = (r) => r.node.split(" ")[0];
  const nodes = [...new Set(runs.map(stage))];
  const ask = (n) => {
    const p = runs.find((r) => stage(r) === n).prompt;
    return p.slice(p.indexOf(":") + 1).trim();
  };
  const chain = (r) => [r, ...runs.filter((k) => k.parent === r.id).flatMap(chain)];
  const roots = runs.filter((r) => !runs.some((p) => p.id === r.parent));
  const twin = (r) => roots.filter((x) => x.model === r.model).length > 1;
  const label = (r) => (twin(r) ? `${mlink(r.model)} <span class="dim">${esc(r.id)}</span>` : mlink(r.model));
  const head = ["", ...nodes.map((n) => `${esc(n)} <span class="dim">${esc(ask(n))}</span>`)];
  return table(head, roots.map((root) => {
    const at = Object.fromEntries(chain(root).map((r) => [stage(r), r]));
    const cells = nodes.map((n) => (at[n] ? `<a class="go" href="${L.run(at[n])}">${sc(at[n].result, at[n].pass)}</a><span class="dim t">${num(at[n].wall_min)} min</span>` : ""));
    return [label(root), ...cells];
  }), [], "ladder");
}

route(/^#\/scenario\/([^/]+)$/, 1, (id) => {
  const s = scenById[id];
  const modes = s.failure_modes.map((f) => fold(`${esc(f.title)} <span class="dim">· ${f.runs.length} runs</span>`,
    `<p>${esc(f.evidence)}</p><p>${f.runs.map((r) => `<a href="${L.run(runOf(s, r))}">${esc(r)}</a>`).join(" ")}</p>`)).join("");
  const method = table(["item", "value"], s.task.harness.map((h) => [esc(h.item), esc(h.value)])) +
    `<h3>Checker on control projects</h3>` + table(["project", "expect", "result"], s.checker.map((c) => [esc(c.project), esc(c.expect), esc(c.result)])) +
    `<h3>Reference</h3><p>${esc(s.reference.result)}</p>` + gallery(s.reference.media) +
    (s.incidents.length ? `<h3>Incidents</h3>` + table(["time", "what"], s.incidents.map((i) => [esc(i.t), esc(i.what)])) : "") +
    (s.untested.length ? `<h3>Not tested</h3>` + bullets(s.untested) : "");
  return page(s.title, [],
    `<p class="lede">${esc(s.goal)} ${filelink(s.task.prompt_src, "Prompt")} · reference ${sc(s.reference.result, true)}</p>` +
    bullets(s.conclusion) +
    `<div class="cols"><section><h2>Runs, one row per attempt</h2>${ladder(s, s.runs)}</section><section><h2>Failure modes</h2>${modes}</section></div>` +
    (s.matrix ? fold(`Checks × runs (${s.matrix.rows.length} × ${s.matrix.cols.length})`, checkMatrix(s)) : "") +
    fold("Method: harness, checker, reference, incidents", method));
}, () => D.scenarios.map((s) => L.scen(s.id)));

route(/^#\/run\/([^/]+)\/([^/]+)$/, 1, (sid, rid) => {
  const s = scenById[sid];
  const r = runOf(s, rid);
  const parent = runOf(s, r.parent);
  const facts = [mlink(r.model), esc(r.prompt), r.cap && `cap ${esc(r.cap)}${typeof r.cap === "number" ? " min" : ""}`, `${num(r.wall_min)} min`,
    r.review && `review ${esc(r.review)}`,
    parent && `from <a href="${L.run(parent)}">${esc(parent.id)}</a>`,
    ...s.runs.filter((x) => x.parent === r.id).map((k) => `next <a href="${L.run(k)}">${esc(k.id)}</a>`)].filter(Boolean);
  return page(r.id, [[shortTitle(s), L.scen(s.id)]],
    `<p class="lede">${sc(r.result, r.pass)}${shortScore(r.result) === r.result ? "" : ` ${esc(r.result)}`}</p><p>${esc(r.cause)}</p><p class="dim">${facts.join(" · ")}</p>` +
    (r.fails?.length ? `<h3>Failing checks</h3><ul class="checks">${r.fails.map((c) => `<li><span class="b bad">${esc(c)}</span>${esc(s.what[c])}</li>`).join("")}</ul>` : "") +
    gallery(r.media) + (r.site ? `<p>${siteBtn(r.site, "Open the site it built")}</p>` : ""));
}, () => Object.values(runById).map(L.run));

route(/^#\/machines$/, 2, () => {
  const M = D.machines;
  const machines = table(["machine", "", "spec", "decode", "prefill", "image/video/3D time", "memory", "verdict"], M.machines.map((m) => [
    `<b>${esc(m.name)}</b>`, `<span class="tag ${m.status === "measured" ? "mb" : "pr"}">${esc(m.status)}</span>`, esc(m.spec),
    times(m.decode_x), times(m.prefill_x), times(m.gen_x), esc(m.fits), esc(m.verdict)]));
  const limits = table(["limit", "result"], M.limits.map((l) => [`<b>${esc(l.title)}</b>`, esc(l.result)]));
  const fits = table(["models", "GB", "", "note"], M.coresidency.map((c) => [c.models.map(mlink).join(" + "), num(c.gb),
    `<span class="b ${c.fits ? "ok" : "bad"}">${c.fits ? "fits" : "refused"}</span>`, `<span class="dim">${esc(c.note)}</span>`]));
  const scaleCols = ["m6", "mini16", "mini20", "studio"].map((id) => M.machines.find((m) => m.id === id));
  const scaling = table(["workload", ...scaleCols.map((m) => `${esc(m.name)} <span class="dim">${esc(m.status)}</span>`)],
    M.scaled.map((r) => [esc(r.workload), ...scaleCols.map((m) => esc(r[m.id]))])) +
    `<pre>${esc(M.formulas)}</pre>` + table(["bandwidth and compute", "value"], M.roofline.map((r) => [esc(r.item), esc(r.value)]));
  const load = table(["parallel agents", "local aggregate tok/s", "local per agent tok/s", "Haiku aggregate tok/s", "Haiku per agent tok/s"],
    M.concurrency.map((c) => [c.n, c.agg_tps, c.per_agent_tps, num(c.cloud_agg_tps), num(c.cloud_per_agent_tps)])) +
    table(["time", "memory event"], M.timeline.map((e) => [esc(e.t), esc(e.event)]));
  return page("Limits and scaling", [], bullets(M.conclusion) + machines +
    `<div class="g2"><section>${fold(`Limits (${M.limits.length})`, limits)}${fold("Scaling: estimated speed per Mac, formulas, bandwidth", scaling)}</section>` +
    `<section>${fold(`What fits together (${M.coresidency.length})`, fits)}${fold("Parallel agents and memory timeline", load)}</section></div>`);
}, () => ["#/machines"]);

route(/^#\/setup$/, 3, () => {
  const h = D.setup.human;
  const a = D.setup.agentic;
  const repro = (st) => D.setup.repro.filter((r) => r.status === st);
  const measured = repro("machine-only");
  return page("Setup and repro", [], bullets(D.setup.conclusion) + `<div class="g3">
<section><h2>By hand</h2>${fold("Install commands", `<pre>${esc(h.install.map((i) => `# ${i.step}\n${i.cmd}`).join("\n\n"))}</pre>`)}
${fold("Serve", `<pre>${esc(h.server)}</pre>`)}
${fold(`Resident memory (${h.memory.length} models)`, table(["model", "GB"], h.memory.map((m) => [mlink(m.model), esc(m.gb)])))}
${fold(`Speedups tried (${h.speedups.length})`, table(["what", "result"], h.speedups.map((x) => [esc(x.what), esc(x.result)])))}</section>
<section><h2>By agent</h2><p>${esc(a.what)}</p><ol class="steps">${a.steps.map((x) => `<li>${esc(x.step)}</li>`).join("")}</ol>
${fold(`Prompt vs measured (${a.flags.length})`, table(["prompt says", "measured"], a.flags.map((f) => [esc(f.claim), esc(f.measured)])))}</section>
<section><h2>Reproduce</h2>${repro("rerunnable").map((r) => fold(`${esc(r.what)} <span class="dim">· ${esc(r.needs)}</span>`, `<pre>${esc(r.cmd)}</pre>`)).join("")}
${fold(`Needs the measured Mac (${measured.length})`, table(["what", "needs"], measured.map((r) => [esc(r.what), esc(r.needs)])))}</section></div>`);
}, () => ["#/setup"]);

const app = document.getElementById("app");
const box = document.querySelector("dialog.lb");
app.innerHTML = `<header class="ptop"><div class="ptop-in"><a class="brand" href="#/">${esc(D.title)}</a><nav class="pnav">${NAV.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}</nav></div></header><main></main>`;
const main = app.querySelector("main");
const tabs = [...app.querySelectorAll(".pnav a")];
const opened = {};
let shown = null;

function render() {
  const hash = location.hash || "#/";
  if (shown) opened[shown] = [...main.querySelectorAll("details")].map((d) => d.open);
  let html = "<h1>Not found</h1>";
  let tab = -1;
  window.NOTFOUND = true;
  for (const [pattern, t, fn] of ROUTE_TABLE) {
    const m = pattern.exec(hash);
    if (!m) continue;
    html = fn(...m.slice(1).map(decodeURIComponent));
    tab = t;
    window.NOTFOUND = false;
    break;
  }
  main.innerHTML = html;
  tabs.forEach((a, i) => a.classList.toggle("on", i === tab));
  main.querySelectorAll("details").forEach((d, i) => (d.open = opened[hash]?.[i] ?? false));
  shown = hash;
  scrollTo(0, 0);
}

let hot = { table: null, i: -1, cells: [] };
function crosshair(td) {
  const table = td?.closest("table.heat") || null;
  const i = td ? td.cellIndex : -1;
  if (table === hot.table && i === hot.i) return;
  for (const c of hot.cells) c.classList.remove("col");
  const cells = table ? [...table.rows].slice(1).map((r) => r.cells[i]).filter((c) => c?.colSpan === 1) : [];
  for (const c of cells) c.classList.add("col");
  hot = { table, i, cells };
}

main.addEventListener("mouseover", (e) => crosshair(e.target.closest(".heat tbody td")));
main.addEventListener("click", (e) => {
  const zoom = e.target.closest("button.zoom");
  if (zoom) {
    box.innerHTML = `<img src="${zoom.dataset.src}" alt=""><p><span>${zoom.nextElementSibling.innerHTML}</span><a href="${zoom.dataset.src}" target="_blank">open file ↗</a></p>`;
    box.showModal();
    return;
  }
  if (e.target.closest("a, button, summary, audio, video") || !getSelection().isCollapsed) return;
  const go = e.target.closest("tbody tr")?.querySelector(':scope > td:first-child > a:only-child[href^="#"]');
  if (go) location.hash = go.getAttribute("href");
});
box.addEventListener("click", (e) => e.target.closest("a") || box.close());

window.ROUTES = [...new Set(ROUTE_TABLE.flatMap(([, , , list]) => (list ? list() : [])))];
addEventListener("hashchange", render);
render();
