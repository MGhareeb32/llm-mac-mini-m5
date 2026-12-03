import { lightPreview } from '../../preview-lighting.js';
import { loadLighting } from '../../lighting.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { HorizontalBlurShader } from 'three/addons/shaders/HorizontalBlurShader.js';
import { VerticalBlurShader } from 'three/addons/shaders/VerticalBlurShader.js';

const ENV_URL = 'env/studio.hdr';
let dirty = true;
const SIZE = 2;  
const SKY_HEIGHT = 2.2;  

const body = document.body;
const ui = {
  canvas: document.getElementById('view'),
  name: document.getElementById('name'),
  counter: document.getElementById('counter'),
  description: document.getElementById('description'),
  source: document.getElementById('source'),
  materialButtons: [...document.querySelectorAll('[data-material]')],
};

const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(projectScene.pixelRatio());
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.9;
renderer.transmissionResolutionScale = 0.5;  

const scene = new THREE.Scene();
let skybox = null;  

function groundedSkybox(map) {
  const material = new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, height: { value: SKY_HEIGHT } },
    vertexShader:  `
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
        gl_Position.z = gl_Position.w; // pin to the far plane
      }`,
    fragmentShader:  `
      #include <common>
      uniform sampler2D map;
      uniform float height;
      varying vec3 vWorld;
      void main() {
        vec3 dir = normalize(vWorld - cameraPosition);
        if (dir.y < 0.0) {
          vec3 floorHit = cameraPosition + dir * (cameraPosition.y / -dir.y);
          dir = normalize(floorHit - vec3(0.0, height, 0.0));
        }
        gl_FragColor = vec4(texture2D(map, equirectUv(dir)).rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  mesh.onBeforeRender = (r, s, cam) => { mesh.position.copy(cam.position); mesh.scale.setScalar(cam.near * 4); mesh.updateMatrixWorld(); };
  return mesh;
}

const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(2.5, 1.6, 4);

const controls = new OrbitControls(camera, ui.canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = false;

window.app = { renderer, scene, camera };

const linear = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace);
const materials = {
  gold: new THREE.MeshStandardMaterial({ color: linear(1.0, 0.64, 0.22), metalness: 1, roughness: 0.15 }),
  glass: new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.04, transmission: 1, ior: 1.5, thickness: 1.2,
    attenuationColor: new THREE.Color('#e6f4f7'), attenuationDistance: 1.5, specularIntensity: 1,
  }),
  leather: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#5a3420'), metalness: 0, roughness: 0.78,
    sheen: 0.6, sheenRoughness: 0.55, sheenColor: new THREE.Color('#b08462'),
  }),
  bronze: new THREE.MeshStandardMaterial({ color: linear(0.72, 0.43, 0.2), metalness: 1, roughness: 0.36 }),
  ceramic: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#efe8dc'), metalness: 0, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.04,
  }),
  plastic: new THREE.MeshStandardMaterial({ color: new THREE.Color('#2f6fd0'), metalness: 0, roughness: 0.65 }),
};
const shadowDarkness = { glass: 0.45 };

const SHADOW_EXTENT = SIZE * 2;
const shadow = (() => {
  const res = 256;
  const rt = new THREE.WebGLRenderTarget(res, res);
  const rtBlur = new THREE.WebGLRenderTarget(res, res);
  rt.texture.generateMipmaps = rtBlur.texture.generateMipmaps = false;
  const group = new THREE.Group();
  group.position.y = 0.002;
  const geo = new THREE.PlaneGeometry(SHADOW_EXTENT, SHADOW_EXTENT).rotateX(Math.PI / 2);
  const plane = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: rt.texture, transparent: true, depthWrite: false, opacity: 1 }));
  plane.scale.y = -1;
  plane.renderOrder = 1;
  const blurPlane = new THREE.Mesh(geo);
  blurPlane.visible = false;
  const cam = new THREE.OrthographicCamera(-SHADOW_EXTENT / 2, SHADOW_EXTENT / 2, SHADOW_EXTENT / 2, -SHADOW_EXTENT / 2, 0, SIZE * 0.45);
  cam.rotation.x = Math.PI / 2;
  group.add(plane, blurPlane, cam);

  const depth = new THREE.MeshDepthMaterial({ depthTest: false, depthWrite: false });
  depth.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      'gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );',
      'gl_FragColor = vec4( vec3( 0.0 ), ( 1.0 - fragCoordZ ) * 2.2 );');
  };
  const hBlur = new THREE.ShaderMaterial(HorizontalBlurShader);
  const vBlur = new THREE.ShaderMaterial(VerticalBlurShader);
  hBlur.depthTest = vBlur.depthTest = false;

  function blur(amount) {
    blurPlane.visible = true;
    blurPlane.material = hBlur;
    hBlur.uniforms.tDiffuse.value = rt.texture;
    hBlur.uniforms.h.value = amount / 256;
    renderer.setRenderTarget(rtBlur);
    renderer.render(blurPlane, cam);
    blurPlane.material = vBlur;
    vBlur.uniforms.tDiffuse.value = rtBlur.texture;
    vBlur.uniforms.v.value = amount / 256;
    renderer.setRenderTarget(rt);
    renderer.render(blurPlane, cam);
    blurPlane.visible = false;
  }

  function update() {
    const bg = scene.background, alpha = renderer.getClearAlpha();
    scene.background = null;
    plane.visible = false;
    if (skybox) skybox.visible = false;
    scene.overrideMaterial = depth;
    renderer.setClearAlpha(0);
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(scene, cam);
    scene.overrideMaterial = null;
    blur(1.2);
    blur(0.5);
    renderer.setRenderTarget(null);
    renderer.setClearAlpha(alpha);
    scene.background = bg;
    plane.visible = true;
    if (skybox) skybox.visible = true;
  }
  return { group, plane, update };
})();
scene.add(shadow.group);

let index = [];
let current = -1;
let model = null;  
let materialName = 'gold';
let loadToken = 0;
let loading = true;
let needReady = false;
const gltfLoader = new GLTFLoader();

function disposeModel(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry.dispose();
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) if (!Object.values(materials).includes(m)) m.dispose();
  });
}

function applyMaterial() {
  const m = materials[materialName];
  if (model) model.traverse((o) => { if (o.isMesh) o.material = m; });
  shadow.plane.material.opacity = shadowDarkness[materialName] ?? 1;
}

function setMaterial(name) {
  dirty = true;
  if (!materials[name]) return;
  materialName = name;
  body.dataset.material = name;
  body.dataset.ready = '0';
  for (const b of ui.materialButtons) b.classList.toggle('active', b.dataset.material === name);
  applyMaterial();
  needReady = true;
}

function frame(root) {
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const s = SIZE / Math.max(size.x, size.y, size.z);
  root.scale.setScalar(s);
  box.setFromObject(root);
  const c = box.getCenter(new THREE.Vector3());
  root.position.set(-c.x, -box.min.y, -c.z);
  box.setFromObject(root);

  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const fov = THREE.MathUtils.degToRad(camera.fov);
  const fit = Math.min(fov, 2 * Math.atan(Math.tan(fov / 2) * camera.aspect));
  const dist = (sphere.radius / Math.sin(fit / 2)) * 1.05;
  const dir = new THREE.Vector3(0.55, 0.32, 1).normalize();
  controls.target.copy(sphere.center);
  camera.position.copy(sphere.center).addScaledVector(dir, dist);
  camera.near = dist / 100;
  camera.far = dist * 20;
  camera.updateProjectionMatrix();
  controls.minDistance = sphere.radius * 1.1;
  controls.maxDistance = dist * 3;
  controls.update();
}

async function show(i) {
  const n = index.length;
  if (!n) return;
  current = ((i % n) + n) % n;
  const { id, name } = index[current];
  const token = ++loadToken;
  loading = true;
  body.dataset.ready = '0';
  body.dataset.asset = id;
  ui.name.textContent = name;
  ui.counter.textContent = `${current + 1} / ${n}`;
  ui.source.alt = name;
  ui.source.src = `assets/${id}.webp`;

  ui.description.textContent = '';
  fetch(`assets/${id}.md`).then(r => r.ok ? r.text() : '').then(text => {
    if (token === loadToken) ui.description.textContent = text.trim();
  }).catch(() => {});
  let gltf;
  try {
    gltf = await gltfLoader.loadAsync(`assets/${id}.glb`, event => {
      if (token === loadToken) projectScene.progress(event);
    });
  } catch (error) {
    if (token === loadToken) projectScene.fail('The 3D model could not be opened. Check your connection and retry.');
    return;
  }
  if (token !== loadToken) { disposeModel(gltf.scene); return; }

  if (model) { scene.remove(model); disposeModel(model); }
  model = new THREE.Group();
  model.add(gltf.scene);
  gltf.scene.traverse((o) => {
    if (o.isMesh && !o.geometry.attributes.normal) o.geometry.computeVertexNormals();
  });
  scene.add(model);
  applyMaterial();
  frame(model);
  shadow.update();
  loading = false;
  needReady = true;
}

function resize() {
  const dpr = projectScene.pixelRatio();
  const w = ui.canvas.clientWidth, h = ui.canvas.clientHeight;
  const buf = renderer.getDrawingBufferSize(new THREE.Vector2());
  if (renderer.getPixelRatio() === dpr && buf.x === Math.floor(w * dpr) && buf.y === Math.floor(h * dpr)) return;
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  dirty = true;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

controls.addEventListener('change', () => { dirty = true; });
renderer.setAnimationLoop(() => {
  resize();
  controls.update();
  if (!dirty && (loading || !needReady)) return;
  dirty = false;
  renderer.render(scene, camera);
  if (needReady && !loading) {
    needReady = false;
    body.dataset.ready = '1';
  }
});

document.getElementById('prev').addEventListener('click', () => show(current - 1));
document.getElementById('next').addEventListener('click', () => show(current + 1));
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
});
for (const b of ui.materialButtons) b.addEventListener('click', () => setMaterial(b.dataset.material));

const fill = new THREE.HemisphereLight(0xffffff, 0x999999, 1.2);
scene.add(fill);
const removePreviewLights = lightPreview(scene);
loadLighting('studio').then(map => {
  scene.environment = map;
  removePreviewLights();
  dirty = true;
}).catch(() => {});
new HDRLoader().loadAsync(ENV_URL).then(hdr => {
  skybox = groundedSkybox(hdr);
  scene.add(skybox);
  dirty = true;
}).catch(() => {});
setMaterial('gold');
index = await fetch('assets/index.json').then(r => r.json());
document.getElementById('prev').disabled = false;
document.getElementById('next').disabled = false;
await show(0);
