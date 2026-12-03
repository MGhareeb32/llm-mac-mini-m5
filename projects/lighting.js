import { CompressedCubeTexture, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace, RGBAFormat } from 'three';

export async function loadLighting(name) {
  const url = new URL('./lighting/' + name + '.ktx', import.meta.url);
  const response = await fetch(url);
  if (!response.ok) throw new Error('Lighting file unavailable');
  const buffer = await response.arrayBuffer();
  const header = new DataView(buffer);
  const size = header.getUint32(36, true);
  const levels = header.getUint32(56, true);
  if (header.getUint32(0) !== 0xab4b5458 || header.getUint32(52, true) !== 6) {
    throw new Error('Invalid lighting cubemap');
  }
  const faces = Array.from({ length: 6 }, () => ({ width: size, height: size, mipmaps: [] }));
  let offset = 64 + header.getUint32(60, true);
  for (let level = 0; level < levels; level++) {
    const width = Math.max(1, size >> level);
    const bytes = header.getUint32(offset, true);
    offset += 4;
    if (bytes !== width * width * 8) throw new Error('Invalid lighting level');
    for (const face of faces) {
      face.mipmaps.push({ width, height: width, data: new Uint16Array(buffer, offset, bytes / 2) });
      offset += bytes;
    }
  }
  const map = new CompressedCubeTexture(faces, RGBAFormat, HalfFloatType);
  map.colorSpace = LinearSRGBColorSpace;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter;
  map.isPMREMTexture = true;
  map.needsUpdate = true;
  return map;
}
