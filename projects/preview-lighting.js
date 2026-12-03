import { Color, DirectionalLight, Group } from 'three';

export function lightPreview(scene) {
  scene.background = new Color(0x666769);
  const previewLights = new Group();
  const key = new DirectionalLight(0xffefda, 4);
  key.position.set(3, 4, 2);
  const rim = new DirectionalLight(0xd6e8ff, 3);
  rim.position.set(-3, 2, -1);
  previewLights.add(key, rim);
  scene.add(previewLights);
  return () => scene.remove(previewLights);
}
