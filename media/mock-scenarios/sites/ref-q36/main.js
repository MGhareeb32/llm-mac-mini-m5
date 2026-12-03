import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const body = document.body;
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.AgXToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById("view").appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.backgroundBlurriness = 0.35;
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.01, 100);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
window.app = { renderer, scene, camera };

const mats = {
  gold: new THREE.MeshPhysicalMaterial({ color: new THREE.Color(1.0, 0.766, 0.336), metalness: 1, roughness: 0.18 }),
  bronze: new THREE.MeshPhysicalMaterial({ color: new THREE.Color(0.72, 0.42, 0.2), metalness: 1, roughness: 0.38 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.04, transmission: 1, ior: 1.5, thickness: 0.25, specularIntensity: 1 }),
  leather: new THREE.MeshPhysicalMaterial({ color: 0x6b4226, metalness: 0, roughness: 0.78, sheen: 0.6, sheenRoughness: 0.5, sheenColor: 0x8a6a50 }),
  ceramic: new THREE.MeshPhysicalMaterial({ color: 0xf1ede4, metalness: 0, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.04 }),
  plastic: new THREE.MeshPhysicalMaterial({ color: 0x3d6fa3, metalness: 0, roughness: 0.7 }),
};

const loader = new GLTFLoader();
const pmrem = new THREE.PMREMGenerator(renderer);
const envReady = new HDRLoader().loadAsync("env/studio_small_09_2k.hdr").then((hdr) => {
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const rt = pmrem.fromEquirectangular(hdr);
  hdr.dispose();
  scene.environment = rt.texture;
  scene.background = rt.texture;
});
const index = await (await fetch("assets/index.json")).json();

let current = 0, root = null, material = "gold", token = 0;

const markReady = () => requestAnimationFrame(() => requestAnimationFrame(() => { body.dataset.ready = "1"; }));

function applyMaterial(name) {
  material = name;
  body.dataset.material = name;
  for (const b of document.querySelectorAll("[data-material]")) b.classList.toggle("on", b.dataset.material === name);
  if (root) root.traverse((o) => { if (o.isMesh) o.material = mats[name]; });
}

function frame(obj) {
  const box = new THREE.Box3().setFromObject(obj);
  const s = box.getBoundingSphere(new THREE.Sphere());
  const d = s.radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.15;
  controls.target.copy(s.center);
  camera.position.copy(s.center).add(new THREE.Vector3(0.6, 0.35, 1).normalize().multiplyScalar(d));
  camera.near = d / 100; camera.far = d * 100;
  camera.updateProjectionMatrix();
  controls.update();
}

async function show(i) {
  const my = ++token;
  current = (i + index.length) % index.length;
  const a = index[current];
  body.dataset.ready = "0";
  body.dataset.asset = a.id;
  const [gltf, text] = await Promise.all([loader.loadAsync(`assets/${a.id}.glb`), fetch(`assets/${a.id}.md`).then((r) => r.text()), envReady]);
  if (my !== token) { gltf.scene.traverse((o) => o.geometry?.dispose()); return; }
  if (root) { scene.remove(root); root.traverse((o) => o.geometry?.dispose()); }
  root = gltf.scene;
  root.traverse((o) => { if (o.isMesh) o.geometry.computeVertexNormals(); });
  scene.add(root);
  applyMaterial(material);
  frame(root);
  document.getElementById("name").textContent = a.name;
  document.getElementById("description").textContent = text.trim();
  const img = document.getElementById("source");
  img.src = `assets/${a.id}.png`;
  await img.decode().catch(() => {});
  markReady();
}

document.getElementById("prev").onclick = () => show(current - 1);
document.getElementById("next").onclick = () => show(current + 1);
addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(current - 1); if (e.key === "ArrowRight") show(current + 1); });
for (const b of document.querySelectorAll("[data-material]")) b.onclick = () => { body.dataset.ready = "0"; applyMaterial(b.dataset.material); markReady(); };
addEventListener("resize", () => {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});

renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
show(0);
