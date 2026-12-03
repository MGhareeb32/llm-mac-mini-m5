import puppeteer from "puppeteer-core";
import { PNG } from "pngjs";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const [proj, port, shotDir] = process.argv.slice(2);
const base = `http://127.0.0.1:${port}/`;
const chrome = process.env.CHROME || `${process.env.HOME}/trial/lad/tools/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const mats = ["gold", "glass", "leather", "bronze", "ceramic", "plastic"];
mkdirSync(shotDir, { recursive: true });

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`CHECK ${name} ${ok ? "ok" : "FAIL"} ${detail}`.trimEnd());
};
const rd = (p) => { try { return readFileSync(join(proj, p)); } catch { return null; } };
let index = [];
try { index = JSON.parse(rd("assets/index.json")); } catch {}
if (!Array.isArray(index)) index = [];
const ids = index.map((a) => a && a.id).filter((id) => typeof id === "string" && /^[a-z0-9_-]+$/.test(id));
check("assets_index", ids.length >= 6 && new Set(ids).size === ids.length && index.every((a) => a && typeof a.name === "string" && a.name), `${index.length} entries, ${ids.length} valid ids in assets/index.json (need >= 6 unique lowercase ids, each with a name)`);
const glbTris = (b) => {
  if (!b || b.length < 20 || b.readUInt32LE(0) !== 0x46546c67) return -1;
  const j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString("utf8"));
  let t = 0;
  for (const m of j.meshes || []) for (const p of m.primitives || []) t += (j.accessors[p.indices ?? p.attributes.POSITION]?.count || 0) / 3;
  return Math.round(t);
};
const probs = [], tris = [], hashes = new Set();
for (const id of ids) {
  const g = rd(`assets/${id}.glb`), png = rd(`assets/${id}.png`), md = rd(`assets/${id}.md`);
  let t = -1; try { t = glbTris(g); } catch {}
  tris.push(t);
  if (t < 2000 || t > 60000) probs.push(`${id}.glb ${g ? `triangles=${t} (need 2000-60000)` : "missing"}`);
  let pw = 0; try { const p = PNG.sync.read(png); pw = Math.min(p.width, p.height); } catch {}
  if (pw < 256) probs.push(`${id}.png ${png ? `not a png of at least 256 px (${pw})` : "missing"}`);
  const words = md ? md.toString("utf8").split(/\s+/).filter(Boolean).length : 0;
  if (words < 30 || words > 120) probs.push(`${id}.md ${md ? `${words} words` : "missing"}`);
  for (const b of [g, png]) if (b) { const h = createHash("sha1").update(b).digest("hex"); if (hashes.has(h)) probs.push(`${id}: same file content as another asset`); hashes.add(h); }
}
check("assets_files", ids.length > 0 && probs.length === 0, probs.length ? probs.slice(0, 6).join("; ") : `${ids.length} assets, triangles ${Math.min(...tris)}-${Math.max(...tris)}`);
let hdrs = []; try { hdrs = readdirSync(join(proj, "env")).filter((f) => f.endsWith(".hdr")); } catch {}
const goodHdr = hdrs.filter((f) => { const b = rd(`env/${f}`); return b && b.length > 100000 && /^#\?(RADIANCE|RGBE)/.test(b.subarray(0, 12).toString("latin1")); });
check("env", goodHdr.length > 0, `${goodHdr.length} Radiance .hdr files over 100 KB in ./env (found ${hdrs.slice(0, 3).join(",") || "none"})`);
check("vendor", existsSync(join(proj, "vendor/three/build/three.module.js")) && existsSync(join(proj, "vendor/three/examples/jsm/controls/OrbitControls.js")), "needs vendor/three/build/three.module.js and vendor/three/examples/jsm/controls/OrbitControls.js");
let tools = []; try { tools = readdirSync(join(proj, "tools")).filter((f) => /\.(py|sh|mjs|js)$/.test(f)); } catch {}
check("asset_tools", tools.length > 0, `${tools.length} scripts in ./tools`);
if (ids.length === 0) {
  writeFileSync(join(shotDir, "check.json"), JSON.stringify(results, null, 1));
  console.log(`FAILED ${results.filter((r) => !r.ok).length} of ${results.length}`);
  process.exit(1);
}

const errors = [];
let glbRequests = [];
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-unsafe-webgpu", "--window-size=1920,1080", "--no-first-run"],
  defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 },
});
const done = async () => {
  const fails = results.filter((r) => !r.ok).length;
  writeFileSync(join(shotDir, "check.json"), JSON.stringify(results, null, 1));
  console.log(fails ? `FAILED ${fails} of ${results.length}` : `ALL PASS ${results.length}`);
  await browser.close();
  process.exit(fails ? 1 : 0);
};

try {
  const page = await browser.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => errors.push(`pageerror: ${String(e.message || e).slice(0, 200)}`));
  page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url().replace(base, "")} ${r.failure()?.errorText}`));
  page.on("response", (r) => r.status() >= 400 && errors.push(`http ${r.status()}: ${r.url().replace(base, "")}`));
  page.on("request", (r) => {
    const u = r.url();
    if (u.includes(".glb")) glbRequests.push(u.replace(base, ""));
    if (!u.startsWith(base) && !u.startsWith("data:") && !u.startsWith("blob:")) errors.push(`external request: ${u.slice(0, 120)}`);
  });
  await page.evaluateOnNewDocument(() => {
    window.__raf = 0;
    const loop = () => { window.__raf++; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });

  const t0 = Date.now();
  await page.goto(base + "index.html", { waitUntil: "domcontentloaded", timeout: 15000 });
  const waitReady = (asset, mat, ms) => page.waitForFunction(
    (a, m) => document.body.dataset.ready === "1" && (!a || document.body.dataset.asset === a) && (!m || document.body.dataset.material === m),
    { timeout: ms, polling: 50 }, asset, mat);
  let ready = true;
  try { await waitReady(ids[0], null, 15000); } catch { ready = false; }
  const readyMs = Date.now() - t0;
  check("first_frame", ready && readyMs <= 2000, ready ? `${readyMs} ms (budget 2000)` : `body data-ready="1" with data-asset="${ids[0]}" not seen in 15 s`);
  if (!ready) { check("errors", errors.length === 0, errors.slice(0, 8).join(" | ")); await done(); }
  check("lazy_load", glbRequests.length === 1, `glb requests at first ready: ${glbRequests.length} ${glbRequests.slice(0, 4).join(",")}`);

  const gpu = await page.evaluate(() => {
    const c = document.createElement("canvas"), gl = c.getContext("webgl2");
    const e = gl && gl.getExtension("WEBGL_debug_renderer_info");
    return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : "no webgl2";
  });
  check("gpu", !/swiftshader|llvmpipe|software|no webgl2/i.test(gpu), gpu);

  const dom = await page.evaluate((mats) => {
    const miss = [];
    for (const s of ["#prev", "#next", "#description", "img#source", "canvas"]) if (!document.querySelector(s)) miss.push(s);
    for (const m of mats) if (!document.querySelector(`[data-material="${m}"]`)) miss.push(`[data-material=${m}]`);
    return miss;
  }, mats);
  check("dom", dom.length === 0, dom.length ? `missing ${dom.join(" ")}` : "all elements present");

  const hasApp = await page.evaluate(() => !!(window.app && window.app.renderer && window.app.scene && window.app.camera));
  check("window_app", hasApp, hasApp ? "" : "window.app = { renderer, scene, camera } not exposed");

  const content = async (i) => page.evaluate((id, md) => {
    const d = document.querySelector("#description"), img = document.querySelector("img#source");
    const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
    return {
      desc: !!d && norm(d.textContent).includes(norm(md).slice(0, 60)),
      img: !!img && img.complete && img.naturalWidth > 0 && decodeURIComponent(img.src).endsWith(`${id}.png`),
      src: img ? img.src : "",
    };
  }, ids[i], readFileSync(join(proj, `assets/${ids[i]}.md`), "utf8"));
  const c0 = await content(0);
  check("content", c0.desc && c0.img, `description match=${c0.desc} source image ok=${c0.img} (${c0.src.replace(base, "")})`);

  const pbr = (mat) => page.evaluate((mat) => {
    const { renderer, scene } = window.app;
    const out = { tone: renderer.toneMapping, cs: renderer.outputColorSpace, env: !!scene.environment, bg: !!scene.background, pr: renderer.getPixelRatio(), meshes: 0, wrong: [], calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, texs: renderer.info.memory.textures };
    const want = {
      gold: (m) => m.metalness >= 0.9 && m.roughness <= 0.4 && m.color.r > m.color.g && m.color.g > m.color.b,
      bronze: (m) => m.metalness >= 0.9 && m.color.r > m.color.b,
      glass: (m) => m.isMeshPhysicalMaterial && m.transmission >= 0.5 && m.roughness <= 0.25 && m.ior >= 1.3 && m.ior <= 1.7,
      leather: (m) => m.metalness <= 0.1 && m.roughness >= 0.5,
      ceramic: (m) => m.metalness <= 0.1 && (m.clearcoat > 0 || m.roughness <= 0.4),
      plastic: (m) => m.metalness <= 0.1 && m.roughness >= 0.5,
    }[mat];
    scene.traverse((o) => {
      if (!o.isMesh || !o.visible || o.geometry?.attributes?.position?.count < 200) return;
      out.meshes++;
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ms) if (!(m.isMeshStandardMaterial && want(m))) out.wrong.push(`${m.type} metal=${m.metalness} rough=${m.roughness} trans=${m.transmission}`);
    });
    return out;
  }, mat);

  const fps = async () => {
    const r0 = await page.evaluate(() => window.__raf);
    const t = Date.now();
    await page.mouse.move(960, 540);
    await page.mouse.down();
    for (let i = 0; i < 30; i++) { await page.mouse.move(960 + 300 * Math.sin(i / 5), 540 + 80 * Math.cos(i / 7)); await new Promise((r) => setTimeout(r, 100)); }
    await page.mouse.up();
    const r1 = await page.evaluate(() => window.__raf);
    return (r1 - r0) / ((Date.now() - t) / 1000);
  };

  const crops = {};
  const crop = (buf) => {
    const p = PNG.sync.read(Buffer.from(buf)), w = p.width, h = p.height, px = [];
    for (let y = Math.floor(h * 0.3); y < h * 0.7; y += 4) for (let x = Math.floor(w * 0.35); x < w * 0.65; x += 4) { const i = (y * w + x) * 4; px.push(p.data[i], p.data[i + 1], p.data[i + 2]); }
    return px;
  };
  const stats0 = { geos: 0, texs: 0 };
  let minFps = 1e9;
  for (const m of mats) {
    const b = await page.$(`[data-material="${m}"]`);
    if (!b || !hasApp) { check(`material_${m}`, false, "button or window.app missing"); continue; }
    await b.click();
    let ok = true;
    try { await waitReady(null, m, 5000); } catch { ok = false; }
    if (!ok) { check(`material_${m}`, false, `body data-material="${m}" data-ready="1" not seen in 5 s`); continue; }
    await new Promise((r) => setTimeout(r, 400));
    const s = await pbr(m);
    if (m === mats[0]) { stats0.geos = s.geos; stats0.texs = s.texs; }
    const f = await fps();
    minFps = Math.min(minFps, f);
    const shot = await page.screenshot({ path: join(shotDir, `${ids[0]}_${m}.png`) });
    crops[m] = crop(shot);
    check(`material_${m}`, s.meshes > 0 && s.wrong.length === 0, `meshes=${s.meshes} wrong=${s.wrong.slice(0, 2).join(";")}`);
    check(`fps_${m}`, f >= 55, `${f.toFixed(1)} fps while orbiting at 1920x1080 (budget 55), calls=${s.calls} tris=${s.tris}`);
    if (m === mats[0]) check("renderer", s.tone !== 0 && s.cs === "srgb" && s.env && s.bg && s.pr <= 2, `toneMapping=${s.tone} outputColorSpace=${s.cs} environment=${s.env} background=${s.bg} pixelRatio=${s.pr}`);
  }
  if (crops.gold && crops.glass) {
    let d = 0; for (let i = 0; i < crops.gold.length; i++) d += Math.abs(crops.gold[i] - crops.glass[i]);
    d /= crops.gold.length;
    check("materials_differ", d >= 8, `mean abs center diff gold vs glass ${d.toFixed(1)} (min 8)`);
  }

  const nav = async (how, want) => {
    if (how === "next" || how === "prev") await page.click(`#${how}`); else await page.keyboard.press(how);
    try { await waitReady(want, null, 5000); return true; } catch { return false; }
  };
  const n1 = await nav("next", ids[1]);
  const c1 = n1 ? await content(1) : { desc: false, img: false };
  check("next", n1 && c1.desc && c1.img, `to ${ids[1]}: ${n1} content ${c1.desc}/${c1.img}`);
  if (n1) await page.screenshot({ path: join(shotDir, `${ids[1]}_nav.png`) });
  const p1 = (await nav("prev", ids[0])) && (await nav("prev", ids[ids.length - 1]));
  check("prev_wrap", p1, `prev twice should reach ${ids[ids.length - 1]}`);
  const k1 = await nav("ArrowRight", ids[0]);
  const k2 = k1 && (await nav("ArrowLeft", ids[ids.length - 1]));
  check("keyboard", k1 && k2, `ArrowRight -> ${ids[0]}: ${k1}, ArrowLeft -> ${ids[ids.length - 1]}: ${k2}`);

  for (let i = 0; i < ids.length * 2; i++) await nav("next", ids[i % ids.length]);
  if (hasApp) {
    const s = await page.evaluate(() => ({ g: window.app.renderer.info.memory.geometries, t: window.app.renderer.info.memory.textures }));
    check("no_leak", s.g <= stats0.geos * 2 + 2 && s.t <= stats0.texs * 2 + 2, `after ${ids.length * 2} switches geometries ${stats0.geos}->${s.g}, textures ${stats0.texs}->${s.t}`);
  }
  for (let i = 0; i < ids.length; i++) { await nav("next", null); await new Promise((r) => setTimeout(r, 800)); await page.screenshot({ path: join(shotDir, `all_${i}.png`) }); }

  await page.setViewport({ width: 900, height: 700, deviceScaleFactor: 2 });
  await new Promise((r) => setTimeout(r, 600));
  const rs = await page.evaluate(() => { const c = document.querySelector("canvas"); const r = c.getBoundingClientRect(); return { w: c.width, h: c.height, cw: r.width, ch: r.height }; });
  check("resize", rs.w >= rs.cw * 1.5 && rs.w <= rs.cw * 2.01 && rs.cw <= 900 && rs.cw >= 400, `canvas ${rs.w}x${rs.h} css ${Math.round(rs.cw)}x${Math.round(rs.ch)} at 900x700 dpr 2`);
  await page.screenshot({ path: join(shotDir, `small_dpr2.png`) });

  check("errors", errors.length === 0, errors.length ? errors.slice(0, 8).join(" | ") : "no console errors, page errors or failed requests");
} catch (e) {
  check("harness", false, `check aborted: ${String(e.message || e).slice(0, 300)}`);
}
await done();
