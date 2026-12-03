import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { TransformControls } from "three/addons/controls/TransformControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";

// ---------- pure data functions ----------
const slerpArr = (a, b, s) => { const out = [0, 0, 0, 1]; THREE.Quaternion.slerpFlat(out, 0, a, 0, b, 0, s); return out; };
export function evaluateTracks(tracks, t) {
  const out = {};
  for (const [bone, keys] of Object.entries(tracks)) {
    if (!keys.length) continue;
    if (t <= keys[0].t) out[bone] = keys[0].q.slice();
    else if (t >= keys[keys.length - 1].t) out[bone] = keys[keys.length - 1].q.slice();
    else {
      let i = 0; while (keys[i + 1].t < t) i++;
      const k0 = keys[i], k1 = keys[i + 1];
      out[bone] = slerpArr(k0.q, k1.q, (t - k0.t) / (k1.t - k0.t));
    }
  }
  return out;
}
const cloneTracks = (tr) => Object.fromEntries(Object.entries(tr).filter(([, k]) => k.length).map(([b, k]) => [b, k.map((x) => ({ t: x.t, q: x.q.slice() }))]));

// ---------- state ----------
const st = { tracks: {}, duration: 4, time: 0, playing: false, bone: null, selKey: null, models: [], model: null, loadToken: 0 };
const body = document.body;
const $ = (s) => document.querySelector(s);
const PANEL = 280, TL = 160;

const canvas = $("#view");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.AgXToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x5a6270);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.6;
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.position.set(1.2, 4, 2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 2.5, bottom: -1.5, near: 0.5, far: 10 });
sun.shadow.radius = 4; sun.shadow.bias = -0.0005;
scene.add(sun, sun.target);
const ground = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.MeshStandardMaterial({ color: 0xa0a4aa, roughness: 0.95 }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
scene.add(ground);

const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.05, 100);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = false;
const gizmo = new TransformControls(camera, canvas);
gizmo.setMode("rotate"); gizmo.setSpace("local"); gizmo.setSize(0.7);
scene.add(gizmo.getHelper());
gizmo.addEventListener("dragging-changed", (e) => { controls.enabled = !e.value; });
gizmo.addEventListener("objectChange", () => syncSliders());

function layoutView() {
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.setViewOffset(w, h, -PANEL / 2, TL / 2, w, h);
  camera.updateProjectionMatrix();
}
layoutView();
addEventListener("resize", layoutView);

// ---------- model ----------
let vrm = null;
const loader = new GLTFLoader();
loader.register((p) => new VRMLoaderPlugin(p));
const node = (b) => vrm && vrm.humanoid.getNormalizedBoneNode(b);
const boneNames = () => (vrm ? Object.keys(vrm.humanoid.humanBones).filter((b) => node(b)) : []);

function framing(keepDir) {
  if (!vrm) return;
  vrm.scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(vrm.scene);
  const chest = new THREE.Vector3(); (node("chest") || node("spine") || node("hips")).getWorldPosition(chest);
  const target = new THREE.Vector3(box.getCenter(new THREE.Vector3()).x, chest.y, box.getCenter(new THREE.Vector3()).z);
  const half = Math.max(box.max.y - chest.y, chest.y - box.min.y) * 1.12;
  const frac = (innerHeight - TL) / innerHeight;
  const d = half / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / frac;
  const dir = keepDir ? camera.position.clone().sub(controls.target).normalize() : new THREE.Vector3(0, 0.05, 1).normalize();
  controls.target.copy(target);
  camera.position.copy(target).addScaledVector(dir, d);
  camera.near = d / 50; camera.far = d * 20; camera.updateProjectionMatrix();
  controls.update();
}

function setModel(id) {
  const m = st.models.find((x) => x.id === id);
  if (!m) return Promise.reject(new Error(`unknown model ${id}`));
  const token = ++st.loadToken;
  body.dataset.ready = "0"; body.dataset.model = id;
  return loader.loadAsync(m.file).then((gltf) => {
    const next = gltf.userData.vrm;
    if (token !== st.loadToken) { VRMUtils.deepDispose(gltf.scene); return; }
    VRMUtils.rotateVRM0(next);
    next.scene.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    gizmo.detach();
    if (vrm) { scene.remove(vrm.scene); VRMUtils.deepDispose(vrm.scene); }
    vrm = next; app.vrm = vrm; st.model = id;
    scene.add(vrm.scene);
    for (const b of document.querySelectorAll("#models button")) b.classList.toggle("on", b.dataset.model === id);
    fillBones();
    applyPose();
    framing(false);
    return new Promise((res) => requestAnimationFrame(() => { renderFrame(0); body.dataset.ready = "1"; res(); }));
  });
}

function fillBones() {
  const sel = $("#bone"), names = boneNames();
  sel.innerHTML = names.map((b) => `<option value="${b}">${b}</option>`).join("");
  const keep = st.bone && names.includes(st.bone) ? st.bone : null;
  sel.value = keep || names[0] || "";
  if (keep) selectBone(keep); else { st.bone = keep; syncSliders(); }
}

function selectBone(name) {
  if (!name || !node(name)) { st.bone = null; gizmo.detach(); return; }
  st.bone = name; $("#bone").value = name;
  gizmo.attach(node(name));
  syncSliders();
}

function syncSliders() {
  const n = st.bone && node(st.bone);
  const e = n ? new THREE.Euler().setFromQuaternion(n.quaternion, "XYZ") : new THREE.Euler();
  $("#rx").value = THREE.MathUtils.radToDeg(e.x); $("#ry").value = THREE.MathUtils.radToDeg(e.y); $("#rz").value = THREE.MathUtils.radToDeg(e.z);
}

function applyPose() {
  if (!vrm) return;
  const pose = evaluateTracks(st.tracks, st.time);
  for (const b of boneNames()) { const n = node(b); if (pose[b]) n.quaternion.fromArray(pose[b]); else n.quaternion.identity(); }
  syncSliders();
}

// ---------- keys ----------
function addKey(bone, t, q) {
  if (!q) { const n = node(bone); if (!n) return; q = n.quaternion.toArray(); }
  const k = (st.tracks[bone] ||= []);
  const i = k.findIndex((x) => Math.abs(x.t - t) < 1e-6);
  if (i >= 0) k[i].q = q.slice(); else { k.push({ t, q: q.slice() }); k.sort((a, b) => a.t - b.t); }
  drawTimeline(); applyPose();
}
function removeKey(bone, t) {
  const k = st.tracks[bone]; if (!k) return;
  const i = k.findIndex((x) => Math.abs(x.t - t) < 1e-6);
  if (i >= 0) k.splice(i, 1);
  if (!k.length) delete st.tracks[bone];
  if (st.selKey && st.selKey.bone === bone && Math.abs(st.selKey.t - t) < 1e-6) st.selKey = null;
  drawTimeline(); applyPose();
}
const exportJSON = () => ({ version: 1, duration: st.duration, tracks: cloneTracks(st.tracks) });
function importJSON(o) {
  st.duration = Number(o.duration) || 4;
  st.tracks = {};
  for (const [b, k] of Object.entries(o.tracks || {})) if (k.length) st.tracks[b] = k.map((x) => ({ t: Number(x.t), q: x.q.map(Number) })).sort((a, b) => a.t - b.t);
  st.selKey = null;
  setTime(Math.min(st.time, st.duration));
  drawTimeline(); applyPose();
}

// ---------- time / playback ----------
function setTime(t) {
  st.time = Math.max(0, Math.min(st.duration, t));
  body.dataset.time = st.time.toFixed(3);
  $("#playhead").style.left = `${(st.time / st.duration) * 100}%`;
  applyPose();
}
function play() { st.playing = true; body.dataset.playing = "1"; $("#play").textContent = "Pause"; }
function pause() { st.playing = false; body.dataset.playing = "0"; $("#play").textContent = "Play"; }
let speed = 1;

// ---------- timeline ----------
function drawTimeline() {
  const ruler = $("#ruler");
  let r = "";
  for (let s = 0; s <= st.duration + 1e-9; s += 0.5) r += `<span style="left:${(s / st.duration) * 100}%">${Number.isInteger(s) ? s + "s" : "·"}</span>`;
  ruler.innerHTML = r;
  $("#rows").innerHTML = Object.entries(st.tracks).map(([b, k]) => `<div class="trk"><b>${b}</b>${k.map((x) => `<div class="key${st.selKey && st.selKey.bone === b && Math.abs(st.selKey.t - x.t) < 1e-6 ? " sel" : ""}" data-bone="${b}" data-t="${x.t.toFixed(3)}" style="left:${(x.t / st.duration) * 100}%"></div>`).join("")}</div>`).join("");
  $("#playhead").style.left = `${(st.time / st.duration) * 100}%`;
}
$("#rows").addEventListener("pointerdown", (e) => {
  const k = e.target.closest(".key"); if (!k) return;
  const b = k.dataset.bone, t = st.tracks[b]?.find((x) => x.t.toFixed(3) === k.dataset.t)?.t;
  if (t === undefined) return;
  st.selKey = { bone: b, t };
  if (node(b)) selectBone(b);
  drawTimeline();
});
const rulerTime = (e) => { const r = $("#ruler").getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * st.duration; };
$("#ruler").addEventListener("pointerdown", (e) => {
  $("#ruler").setPointerCapture(e.pointerId); setTime(rulerTime(e));
  const mv = (ev) => setTime(rulerTime(ev));
  const up = () => { $("#ruler").removeEventListener("pointermove", mv); $("#ruler").removeEventListener("pointerup", up); };
  $("#ruler").addEventListener("pointermove", mv); $("#ruler").addEventListener("pointerup", up);
});

// ---------- UI ----------
$("#bone").addEventListener("change", (e) => selectBone(e.target.value));
for (const id of ["rx", "ry", "rz"]) $("#" + id).addEventListener("input", () => {
  const n = st.bone && node(st.bone); if (!n) return;
  const d = THREE.MathUtils.degToRad;
  n.quaternion.setFromEuler(new THREE.Euler(d(+$("#rx").value), d(+$("#ry").value), d(+$("#rz").value), "XYZ"));
});
$("#addkey").addEventListener("click", () => st.bone && addKey(st.bone, st.time));
$("#play").addEventListener("click", () => (st.playing ? pause() : play()));
$("#speed").addEventListener("change", (e) => { speed = Number(e.target.value); });
$("#frame").addEventListener("click", () => framing(true));
$("#reset").addEventListener("click", () => framing(false));
const download = (blob, name) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
$("#export-json").addEventListener("click", () => download(new Blob([JSON.stringify(exportJSON(), null, 1)], { type: "application/json" }), "animation.json"));
$("#export-glb").addEventListener("click", async () => download(new Blob([await exportGLB()], { type: "model/gltf-binary" }), `${st.model}_edit.glb`));
$("#import-json").addEventListener("change", async (e) => { const f = e.target.files[0]; if (f) importJSON(JSON.parse(await f.text())); e.target.value = ""; });
addEventListener("keydown", (e) => {
  if (e.target.matches?.("select, input[type=text], input[type=number], textarea")) return;
  if (e.key === "k" || e.key === "K") { if (st.bone) addKey(st.bone, st.time); }
  else if ((e.key === "Delete" || e.key === "Backspace") && st.selKey) { removeKey(st.selKey.bone, st.selKey.t); e.preventDefault(); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    const ts = [...new Set(Object.values(st.tracks).flatMap((k) => k.map((x) => x.t)))].sort((a, b) => a - b);
    const t = e.key === "ArrowRight" ? ts.find((x) => x > st.time + 1e-6) : ts.reverse().find((x) => x < st.time - 1e-6);
    if (t !== undefined) setTime(t);
    e.preventDefault();
  }
});

// ---------- GLB export ----------
async function exportGLB() {
  const tracks = [], saved = boneNames().map((b) => [b, node(b).quaternion.clone()]);
  for (const [b, keys] of Object.entries(st.tracks)) {
    const raw = vrm.humanoid.getRawBoneNode(b); if (!raw || !node(b)) continue;
    const times = [], vals = [];
    for (const k of keys) { node(b).quaternion.fromArray(k.q); vrm.humanoid.update(); times.push(k.t); vals.push(...raw.quaternion.toArray()); }
    tracks.push(new THREE.QuaternionKeyframeTrack(`${raw.name}.quaternion`, times, vals));
  }
  for (const [b, q] of saved) node(b).quaternion.copy(q);
  vrm.humanoid.update();
  const clip = new THREE.AnimationClip("edit", st.duration, tracks);
  return new GLTFExporter().parseAsync(vrm.scene, { binary: true, animations: [clip] });
}

// ---------- loop ----------
let last = performance.now();
function renderFrame(dt) {
  if (vrm) vrm.update(dt);
  renderer.render(scene, camera);
}
function tick(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (st.playing) {
    let t = st.time + dt * speed;
    if (t >= st.duration) { if ($("#loop").checked) t = t % st.duration; else { t = st.duration; pause(); } }
    setTime(t);
  }
  renderFrame(dt);
  requestAnimationFrame(tick);
}

const app = { renderer, scene, camera, controls, gizmo, vrm: null, setModel, selectBone, setTime, play, pause, addKey, removeKey, evaluate: (t) => evaluateTracks(st.tracks, t), exportJSON, importJSON, exportGLB };
window.app = app;

st.models = await (await fetch("../../anim/base/models/index.json")).json();
$("#models").innerHTML = st.models.map((m) => `<button data-model="${m.id}" title="${m.name}"><img src="${m.thumb}" alt="${m.name}"></button>`).join("");
$("#models").addEventListener("click", (e) => { const b = e.target.closest("button[data-model]"); if (b) setModel(b.dataset.model); });
drawTimeline();
setTime(0);
requestAnimationFrame(tick);
await setModel(st.models[0].id);
