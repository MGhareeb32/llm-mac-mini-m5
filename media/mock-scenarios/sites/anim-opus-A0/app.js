import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { VRMLoaderPlugin, VRMUtils, VRMHumanBoneList } from '@pixiv/three-vrm';
import * as Anim from './anim.js';

const $ = (id) => document.getElementById(id);
const body = document.body;
const canvas = $('view');
const panelEl = $('panel');
const timelineEl = $('timeline');

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x3a3f48);
const pmrem = new THREE.PMREMGenerator(renderer);
const roomEnv = new RoomEnvironment();
scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
scene.environmentIntensity = 0.7;
roomEnv.dispose();
pmrem.dispose();

const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100);
camera.position.set(0, 1.2, 4);

const LIGHT_DIR = new THREE.Vector3(0.7, 3.2, 1.1).normalize();
const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
keyLight.position.copy(LIGHT_DIR).multiplyScalar(5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.radius = 4;
keyLight.shadow.blurSamples = 16;
keyLight.shadow.bias = -0.0004;
keyLight.shadow.normalBias = 0.02;
scene.add(keyLight, keyLight.target);

const ground = new THREE.Mesh(
  new THREE.CircleGeometry(6, 64),
  new THREE.MeshStandardMaterial({ color: 0x8a9099, roughness: 0.95, metalness: 0 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Gizmo is created before OrbitControls so its pointerdown runs first and can disable orbiting.
const gizmo = new TransformControls(camera, canvas);
gizmo.setMode('rotate');
gizmo.setSpace('local');
gizmo.setSize(0.8);
const gizmoHelper = gizmo.getHelper();
scene.add(gizmoHelper);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = false;
controls.minDistance = 0.3;
controls.maxDistance = 20;
controls.maxPolarAngle = THREE.MathUtils.degToRad(84); // keep the camera above the ground so it stays in view

gizmo.addEventListener('dragging-changed', (e) => { controls.enabled = !e.value; });
gizmo.addEventListener('objectChange', () => {
  if (state.vrm) state.vrm.humanoid.update();
  syncSliders();
});

// ---------- state ----------
const state = {
  models: [],
  modelId: null,
  vrm: null,
  info: null,           // { box, chest }
  tracks: Anim.createTracks(),
  duration: Anim.DEFAULT_DURATION,
  time: 0,
  playing: false,
  playAnchorWall: 0,
  playAnchorTime: 0,
  speed: 1,
  loop: true,
  bone: null,
  selectedKey: null,    // { bone, t }
  loadToken: 0,
  lift: 0,              // vertical principal-point shift in half-heights, set by camera framing
  loadPromise: null,
  frameWaiters: [],
};

const loader = new GLTFLoader();
loader.register((parser) => new VRMLoaderPlugin(parser));

// ---------- pose ----------
const _q = new THREE.Quaternion();
const _e = new THREE.Euler(0, 0, 0, 'XYZ');
const _v = new THREE.Vector3();

function boneNode(name) {
  return state.vrm ? state.vrm.humanoid.getNormalizedBoneNode(name) : null;
}

function modelBones(vrm) {
  return VRMHumanBoneList.filter((name) => vrm.humanoid.getNormalizedBoneNode(name));
}

// Sets every normalized bone of the current model to the evaluation at state.time (rest pose if unkeyed).
function applyPose() {
  const vrm = state.vrm;
  if (!vrm) return;
  const pose = Anim.evaluate(state.tracks, state.time);
  for (const name of VRMHumanBoneList) {
    const node = vrm.humanoid.getNormalizedBoneNode(name);
    if (!node) continue;
    const q = pose[name];
    if (q) node.quaternion.set(q[0], q[1], q[2], q[3]);
    else node.quaternion.identity();
  }
  vrm.humanoid.update();
  syncSliders();
}

// ---------- time / playback ----------
function setTime(t) {
  t = Number(t);
  if (!Number.isFinite(t)) return;
  state.time = Math.min(Math.max(t, 0), state.duration);
  if (state.playing) { state.playAnchorWall = performance.now(); state.playAnchorTime = state.time; }
  applyPose();
  syncTimeUI();
}

function play() {
  if (state.playing) return;
  if (!state.loop && state.time >= state.duration) state.time = 0;
  state.playing = true;
  state.playAnchorWall = performance.now();
  state.playAnchorTime = state.time;
  syncPlayUI();
}

function pause() {
  if (!state.playing) return;
  advancePlayback(performance.now());
  state.playing = false;
  syncPlayUI();
}

function advancePlayback(now) {
  let t = state.playAnchorTime + ((now - state.playAnchorWall) / 1000) * state.speed;
  const d = state.duration;
  if (t >= d) {
    if (state.loop) {
      t %= d;
      state.playAnchorWall = now;
      state.playAnchorTime = t;
    } else {
      t = d;
      state.playing = false;
      syncPlayUI();
    }
  }
  state.time = t;
  applyPose();
  syncTimeUI();
}

function setSpeed(s) {
  if (state.playing) { advancePlayback(performance.now()); state.playAnchorWall = performance.now(); state.playAnchorTime = state.time; }
  state.speed = s;
}

function setDuration(d) {
  d = Number(d);
  if (!Number.isFinite(d) || d <= 0) return;
  state.duration = d;
  $('duration').value = String(d);
  buildRuler();
  renderTracks();
  setTime(Math.min(state.time, d));
}

// ---------- keys ----------
function currentQuat(bone) {
  const node = boneNode(bone);
  if (!node) return null;
  const q = node.quaternion;
  return [q.x, q.y, q.z, q.w];
}

function addKey(bone, t = state.time, q) {
  if (!bone) return null;
  if (t == null) t = state.time;
  if (!q) q = currentQuat(bone);
  if (!q) return null;
  const key = Anim.addKey(state.tracks, bone, Number(t), q);
  state.selectedKey = { bone, t: key.t };
  renderTracks();
  applyPose();
  return key;
}

function removeKey(bone, t) {
  const ok = Anim.removeKey(state.tracks, bone, Number(t));
  if (!ok) return false;
  const sk = state.selectedKey;
  if (sk && sk.bone === bone && Math.abs(sk.t - t) < 5e-4) state.selectedKey = null;
  renderTracks();
  applyPose();
  return true;
}

function exportJSON() {
  return Anim.toJSON(state.tracks, state.duration);
}

function importJSON(obj) {
  const { tracks, duration } = Anim.fromJSON(obj);
  state.tracks = tracks;
  state.selectedKey = null;
  state.duration = duration;
  $('duration').value = String(duration);
  buildRuler();
  renderTracks();
  setTime(Math.min(state.time, duration));
}

// ---------- selection / sliders ----------
const sliders = ['rx', 'ry', 'rz'].map((id) => $(id));
const sliderOut = ['rx-val', 'ry-val', 'rz-val'].map((id) => $(id));

function selectBone(name) {
  const node = name ? boneNode(name) : null;
  state.bone = node ? name : null;
  const sel = $('bone');
  if (state.bone) sel.value = state.bone;
  else sel.value = '';
  if (node) gizmo.attach(node);
  else gizmo.detach();
  for (const s of sliders) s.disabled = !node;
  syncSliders();
  renderTracks();
}

function syncSliders() {
  const node = state.bone ? boneNode(state.bone) : null;
  if (!node) {
    sliders.forEach((s, i) => { s.value = '0'; sliderOut[i].textContent = '0'; });
    return;
  }
  _e.setFromQuaternion(node.quaternion, 'XYZ');
  const deg = [_e.x, _e.y, _e.z].map((r) => THREE.MathUtils.radToDeg(r));
  sliders.forEach((s, i) => {
    s.value = String(deg[i]);
    sliderOut[i].textContent = deg[i].toFixed(0);
  });
}

function onSliderInput() {
  const node = state.bone ? boneNode(state.bone) : null;
  if (!node) return;
  const r = sliders.map((s) => THREE.MathUtils.degToRad(Number(s.value)));
  _e.set(r[0], r[1], r[2], 'XYZ');
  node.quaternion.setFromEuler(_e);
  state.vrm.humanoid.update();
  sliders.forEach((s, i) => { sliderOut[i].textContent = Number(s.value).toFixed(0); });
}

// ---------- camera ----------
function freeArea() {
  const w = window.innerWidth, h = window.innerHeight;
  const pw = Math.min(panelEl.getBoundingClientRect().width, w);
  const th = Math.min(timelineEl.getBoundingClientRect().height, h);
  return { w, h, pw, th, fw: Math.max(w - pw, 1), fh: Math.max(h - th, 1) };
}

function updateViewOffset() {
  const a = freeArea();
  camera.aspect = a.w / a.h;
  // Shift the principal point to the center of the free canvas area (right of the panel, above the timeline),
  // lifted by state.lift (in half-heights) so the framed character, not just its chest, is centered there.
  camera.setViewOffset(a.w, a.h, -a.pw / 2, a.th / 2 + state.lift * a.h / 2, a.w, a.h);
  camera.updateProjectionMatrix();
}

// Distance from the chest target that fits the whole character into the free area, and the matching lift.
// front: the view looks along -Z (character faces +Z); otherwise the horizontal extent is taken in any direction.
function fitView(info, front) {
  const a = freeArea();
  const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const tanVFree = tanV * (a.fh / a.h);
  const tanHFree = tanV * (a.w / a.h) * (a.fw / a.w);
  const { box, chest } = info;
  const margin = 1.12;
  const halfV = (box.max.y - box.min.y) / 2;
  const dx = Math.max(box.max.x - chest.x, chest.x - box.min.x);
  const dz = Math.max(box.max.z - chest.z, chest.z - box.min.z);
  const halfH = front ? dx : Math.hypot(dx, dz);
  const near = front ? box.max.z - chest.z : halfH;
  const dist = Math.max((halfV * margin) / tanVFree, (halfH * margin) / tanHFree) + near;
  const centerY = (box.max.y + box.min.y) / 2;
  return { dist, lift: (chest.y - centerY) / (dist * tanV) };
}

function placeCamera(dir, front) {
  const fit = fitView(measure(state.vrm), front);
  state.lift = fit.lift;
  updateViewOffset();
  controls.target.copy(state.info.chest);
  camera.position.copy(state.info.chest).addScaledVector(dir, fit.dist);
  camera.up.set(0, 1, 0);
  controls.update();
}

function frameCharacter() {
  if (!state.info) return;
  const dir = new THREE.Vector3().copy(camera.position).sub(controls.target);
  if (dir.lengthSq() < 1e-8) dir.set(0, 0, 1);
  placeCamera(dir.normalize(), false);
}

function resetCamera() {
  if (!state.info) return;
  placeCamera(new THREE.Vector3(0, 0, 1), true);
}

// Bounding box of the character in its current pose (skinned boxes are cached by three.js, so recompute them).
function measure(vrm) {
  vrm.scene.updateMatrixWorld(true);
  vrm.scene.traverse((o) => {
    if (o.isSkinnedMesh) { o.skeleton.update(); o.computeBoundingBox(); }
  });
  const box = new THREE.Box3().setFromObject(vrm.scene);
  const chestNode = ['chest', 'upperChest', 'spine', 'hips'].map((n) => vrm.humanoid.getNormalizedBoneNode(n)).find(Boolean);
  const chest = chestNode ? chestNode.getWorldPosition(new THREE.Vector3()) : box.getCenter(new THREE.Vector3());
  return { box, chest };
}

function placeStage(info) {
  const { box } = info;
  ground.position.set((box.min.x + box.max.x) / 2, box.min.y, (box.min.z + box.max.z) / 2);
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const r = Math.max(size.x, size.y, size.z) * 0.75 + 0.3;
  keyLight.target.position.copy(c);
  keyLight.position.copy(c).addScaledVector(LIGHT_DIR, r * 2.5);
  const sc = keyLight.shadow.camera;
  sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r;
  sc.near = 0.1; sc.far = r * 5;
  sc.updateProjectionMatrix();
}

// ---------- model loading ----------
function waitFrame() {
  return new Promise((resolve) => state.frameWaiters.push(resolve));
}

function setModel(id) {
  const entry = state.models.find((m) => m.id === id);
  if (!entry) return Promise.reject(new Error(`Unknown model ${id}`));
  const token = ++state.loadToken;
  body.dataset.model = id;
  body.dataset.ready = '0';
  state.modelId = id;
  setStatus(`Loading ${entry.name}…`);
  syncModelButtons();
  const p = loader.loadAsync(entry.file).then(async (gltf) => {
    const vrm = gltf.userData.vrm;
    if (token !== state.loadToken) {
      VRMUtils.deepDispose(gltf.scene);
      return state.loadPromise;
    }
    VRMUtils.rotateVRM0(vrm);
    vrm.scene.traverse((o) => {
      if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; }
    });
    swapModel(vrm);
    setStatus(entry.name);
    await waitFrame();
  }).catch((err) => {
    if (token === state.loadToken) setStatus(`Failed to load ${entry.name}: ${err.message}`);
    throw err;
  });
  state.loadPromise = p;
  return p;
}

function swapModel(vrm) {
  const old = state.vrm;
  const keepBone = state.bone;
  gizmo.detach();
  if (old) {
    scene.remove(old.scene);
    VRMUtils.deepDispose(old.scene);
  }
  state.vrm = vrm;
  app.vrm = vrm;
  scene.add(vrm.scene);
  vrm.update(0); // consume the look-at initial apply so it cannot override keyed eye bones later
  state.info = measure(vrm); // rest pose: places the ground and light
  placeStage(state.info);
  buildBoneList(vrm);
  applyPose();
  resetCamera(); // frames the posed character
  selectBone(keepBone && vrm.humanoid.getNormalizedBoneNode(keepBone) ? keepBone : null);
}

// ---------- GLB export ----------
function exportMaterial(m) {
  if (!m || !m.isMToonMaterial) return m;
  return new THREE.MeshStandardMaterial({
    name: m.name,
    color: m.color.clone(),
    map: m.map || null,
    normalMap: m.normalMap || null,
    emissive: m.emissive ? m.emissive.clone() : new THREE.Color(0),
    emissiveMap: m.emissiveMap || null,
    transparent: m.transparent,
    opacity: m.opacity,
    alphaTest: m.alphaTest,
    side: m.side,
    roughness: 1,
    metalness: 0,
  });
}

async function exportGLB() {
  const vrm = state.vrm;
  if (!vrm) throw new Error('No model loaded');
  const humanoid = vrm.humanoid;
  const saved = new Map();
  for (const name of modelBones(vrm)) saved.set(name, humanoid.getNormalizedBoneNode(name).quaternion.clone());

  const toRest = () => {
    for (const name of saved.keys()) humanoid.getNormalizedBoneNode(name).quaternion.identity();
    humanoid.update();
  };

  // Raw bone rotation is a fixed left/right product of the normalized rotation, so sampling at the keys
  // (plus 0 and duration) reproduces the slerp evaluation exactly under the glTF LINEAR interpolation.
  const tracks = [];
  const d = state.duration;
  for (const bone of Object.keys(state.tracks)) {
    const norm = humanoid.getNormalizedBoneNode(bone);
    const raw = humanoid.getRawBoneNode(bone);
    if (!norm || !raw) continue;
    const list = state.tracks[bone];
    const times = [...new Set([0, ...list.map((k) => k.t), d])].sort((a, b) => a - b);
    const values = [];
    let prev = null;
    toRest();
    for (const t of times) {
      const q = Anim.evaluateTrack(list, t);
      norm.quaternion.set(q[0], q[1], q[2], q[3]);
      humanoid.update();
      const r = raw.quaternion;
      let x = r.x, y = r.y, z = r.z, w = r.w;
      if (prev && prev[0] * x + prev[1] * y + prev[2] * z + prev[3] * w < 0) { x = -x; y = -y; z = -z; w = -w; }
      prev = [x, y, z, w];
      values.push(x, y, z, w);
    }
    norm.quaternion.identity();
    tracks.push(new THREE.QuaternionKeyframeTrack(`${raw.uuid}.quaternion`, times, values));
  }
  const clip = new THREE.AnimationClip('edit', d, tracks);

  toRest();
  if (vrm.nodeConstraintManager) vrm.nodeConstraintManager.update();
  if (vrm.springBoneManager) vrm.springBoneManager.reset();
  vrm.scene.updateMatrixWorld(true);

  const swapped = [];
  vrm.scene.traverse((o) => {
    if (!o.isMesh) return;
    const orig = o.material;
    const base = Array.isArray(orig) ? orig.find((m) => !m.isOutline) || orig[0] : orig;
    const repl = exportMaterial(base);
    swapped.push([o, orig, repl !== base ? repl : null]);
    o.material = repl;
  });
  try {
    return await new GLTFExporter().parseAsync(vrm.scene, { binary: true, animations: [clip], trs: true });
  } finally {
    for (const [o, orig, temp] of swapped) { o.material = orig; if (temp) temp.dispose(); }
    for (const [name, q] of saved) humanoid.getNormalizedBoneNode(name).quaternion.copy(q);
    humanoid.update();
  }
}

function download(data, filename, type) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// ---------- UI ----------
function setStatus(text) { $('status').textContent = text; }

function buildModelButtons() {
  const wrap = $('models');
  wrap.textContent = '';
  for (const m of state.models) {
    const b = document.createElement('button');
    b.dataset.model = m.id;
    b.title = m.name;
    const img = document.createElement('img');
    img.src = m.thumb;
    img.alt = m.name;
    const span = document.createElement('span');
    span.textContent = m.name;
    b.append(img, span);
    b.addEventListener('click', () => { setModel(m.id).catch((e) => console.warn(e)); });
    wrap.appendChild(b);
  }
}

function syncModelButtons() {
  for (const b of $('models').children) b.classList.toggle('active', b.dataset.model === state.modelId);
}

function buildBoneList(vrm) {
  const sel = $('bone');
  sel.textContent = '';
  const none = document.createElement('option');
  none.value = '';
  none.textContent = '— select a bone —';
  sel.appendChild(none);
  for (const name of modelBones(vrm)) {
    const o = document.createElement('option');
    o.value = name;
    o.textContent = name;
    sel.appendChild(o);
  }
  sel.value = '';
}

function buildRuler() {
  const ruler = $('ruler');
  ruler.textContent = '';
  const d = state.duration;
  const major = d <= 6 ? 1 : d <= 20 ? 2 : Math.ceil(d / 10);
  const minor = major / 4;
  const n = Math.floor(d / minor + 1e-6);
  for (let i = 0; i <= n; i++) {
    const t = i * minor;
    const tick = document.createElement('div');
    const isMajor = Math.abs(t / major - Math.round(t / major)) < 1e-6;
    tick.className = isMajor ? 'tick major' : 'tick';
    tick.style.left = `${(t / d) * 100}%`;
    if (isMajor) {
      const s = document.createElement('span');
      s.textContent = `${+t.toFixed(2)}s`;
      tick.appendChild(s);
    }
    ruler.appendChild(tick);
  }
}

function renderTracks() {
  const wrap = $('tracks');
  wrap.textContent = '';
  const d = state.duration;
  const order = VRMHumanBoneList.filter((b) => state.tracks[b]);
  for (const b of Object.keys(state.tracks)) if (!order.includes(b)) order.push(b);
  const sk = state.selectedKey;
  for (const bone of order) {
    const row = document.createElement('div');
    row.className = 'track' + (bone === state.bone ? ' selected' : '');
    row.dataset.track = bone;
    const label = document.createElement('div');
    label.className = 'tl-gutter';
    label.textContent = bone;
    const lane = document.createElement('div');
    lane.className = 'lane';
    for (const k of state.tracks[bone]) {
      const m = document.createElement('div');
      m.className = 'key';
      if (sk && sk.bone === bone && Math.abs(sk.t - k.t) < 5e-4) m.classList.add('selected');
      m.dataset.bone = bone;
      m.dataset.t = k.t.toFixed(3);
      m.title = `${bone} @ ${k.t.toFixed(3)} s`;
      m.style.left = `${Math.min(Math.max(k.t / d, 0), 1) * 100}%`;
      lane.appendChild(m);
    }
    row.append(label, lane);
    wrap.appendChild(row);
  }
}

function selectKey(bone, t) {
  const list = state.tracks[bone];
  const key = list && list.find((k) => Math.abs(k.t - t) < 5e-4);
  if (!key) return;
  state.selectedKey = { bone, t: key.t };
  pause();
  setTime(key.t);
  selectBone(bone);
}

function syncTimeUI() {
  const t = state.time;
  const s = t.toFixed(3);
  if (body.dataset.time !== s) {
    body.dataset.time = s;
    $('time-label').textContent = `${s} s`;
  }
  $('playhead').style.left = `${(t / state.duration) * 100}%`;
}

function syncPlayUI() {
  body.dataset.playing = state.playing ? '1' : '0';
  $('play').textContent = state.playing ? 'Pause' : 'Play';
}

function timeFromX(el, clientX) {
  const r = el.getBoundingClientRect();
  return Math.min(Math.max((clientX - r.left) / r.width, 0), 1) * state.duration;
}

function bindScrub(el) {
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const target = e.target.closest('.key');
    if (target) {
      selectKey(target.dataset.bone, Number(target.dataset.t));
      e.preventDefault();
      return;
    }
    const area = e.target.closest('#ruler, .lane') || el;
    el.setPointerCapture(e.pointerId);
    const move = (ev) => setTime(timeFromX(area, ev.clientX));
    const up = () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    move(e);
    e.preventDefault();
  });
}

function bindUI() {
  $('bone').addEventListener('change', (e) => selectBone(e.target.value || null));
  for (const s of sliders) s.addEventListener('input', onSliderInput);
  $('addkey').addEventListener('click', () => addKey(state.bone, state.time));
  $('delkey').addEventListener('click', deleteSelectedKey);
  $('play').addEventListener('click', () => (state.playing ? pause() : play()));
  $('loop').addEventListener('change', (e) => { state.loop = e.target.checked; });
  $('speed').addEventListener('change', (e) => setSpeed(Number(e.target.value)));
  $('duration').addEventListener('change', (e) => setDuration(e.target.value));
  $('frame').addEventListener('click', frameCharacter);
  $('reset').addEventListener('click', resetCamera);
  $('export-json').addEventListener('click', () => {
    download(JSON.stringify(exportJSON(), null, 1), 'animation.json', 'application/json');
  });
  $('export-glb').addEventListener('click', async () => {
    setStatus('Exporting GLB…');
    try {
      const buf = await exportGLB();
      download(buf, `${state.modelId || 'character'}-edit.glb`, 'model/gltf-binary');
      setStatus('GLB exported');
    } catch (err) {
      setStatus(`Export failed: ${err.message}`);
    }
  });
  $('import-json').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      importJSON(JSON.parse(await file.text()));
      setStatus(`Imported ${file.name}`);
    } catch (err) {
      setStatus(`Import failed: ${err.message}`);
    }
    e.target.value = '';
  });
  bindScrub($('ruler'));
  bindScrub($('tracks'));

  window.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && /^(text|number|search|email|password)$/.test(t.type)))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'k' || e.key === 'K') {
      if (state.bone) addKey(state.bone, state.time);
      e.preventDefault();
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      deleteSelectedKey();
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const kt = e.key === 'ArrowLeft' ? Anim.prevKeyTime(state.tracks, state.time) : Anim.nextKeyTime(state.tracks, state.time);
      if (kt != null) setTime(kt);
      e.preventDefault();
    }
  }, true);
}

function deleteSelectedKey() {
  const sk = state.selectedKey;
  if (sk) removeKey(sk.bone, sk.t);
}

// ---------- resize / loop ----------
let lastW = 0, lastH = 0, lastDpr = 0;
function syncSize() {
  const w = window.innerWidth, h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (w === lastW && h === lastH && dpr === lastDpr) return;
  lastW = w; lastH = h; lastDpr = dpr;
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  updateViewOffset();
}
window.addEventListener('resize', syncSize);

let lastFrame = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  syncSize();
  if (state.playing) advancePlayback(performance.now());
  if (state.vrm) state.vrm.update(dt);
  renderer.render(scene, camera);
  if (state.frameWaiters.length) {
    const waiters = state.frameWaiters;
    state.frameWaiters = [];
    if (state.vrm) body.dataset.ready = '1';
    for (const r of waiters) r();
  }
}

// ---------- boot ----------
const app = {
  renderer, scene, camera, controls, gizmo, vrm: null,
  setModel, selectBone, setTime, play, pause, addKey, removeKey,
  evaluate: (t) => Anim.evaluate(state.tracks, t),
  exportJSON, importJSON, exportGLB,
  get time() { return state.time; },
  get duration() { return state.duration; },
};
window.app = app;

async function boot() {
  syncSize();
  bindUI();
  buildRuler();
  renderTracks();
  syncTimeUI();
  syncPlayUI();
  // Upload the gizmo's geometry once up front so selecting a bone later never changes the GPU resource counts.
  const dummy = new THREE.Object3D();
  scene.add(dummy);
  gizmo.attach(dummy);
  renderer.render(scene, camera);
  gizmo.detach();
  scene.remove(dummy);
  requestAnimationFrame(frame);

  const res = await fetch('../../anim/base/models/index.json');
  state.models = await res.json();
  buildModelButtons();
  if (state.models.length) await setModel(state.models[0].id);
}

boot().catch((err) => { console.warn(err); setStatus(`Error: ${err.message}`); });
