// Pure keyframe model: no DOM, no three.js. Tracks are { bone: [{ t, q: [x, y, z, w] }, ...] } sorted by t.

export const DEFAULT_DURATION = 4;
const TIME_EPS = 5e-4; // keys closer than this (same value at 3 decimals) are the same key

export function createTracks() {
  return {};
}

export function addKey(tracks, bone, t, q) {
  const key = { t, q: [q[0], q[1], q[2], q[3]] };
  const list = tracks[bone] || (tracks[bone] = []);
  let i = 0;
  while (i < list.length && list[i].t < t - TIME_EPS) i++;
  if (i < list.length && Math.abs(list[i].t - t) < TIME_EPS) list[i] = key;
  else list.splice(i, 0, key);
  return key;
}

export function removeKey(tracks, bone, t) {
  const list = tracks[bone];
  if (!list) return false;
  const i = list.findIndex((k) => Math.abs(k.t - t) < TIME_EPS);
  if (i < 0) return false;
  list.splice(i, 1);
  if (list.length === 0) delete tracks[bone];
  return true;
}

// Shortest-path spherical interpolation of [x, y, z, w] quaternions.
export function slerp(a, b, u) {
  let bx = b[0], by = b[1], bz = b[2], bw = b[3];
  let cos = a[0] * bx + a[1] * by + a[2] * bz + a[3] * bw;
  if (cos < 0) { cos = -cos; bx = -bx; by = -by; bz = -bz; bw = -bw; }
  let s0, s1;
  if (cos > 0.9999995) {
    s0 = 1 - u; s1 = u;
  } else {
    const theta = Math.acos(Math.min(1, cos));
    const sin = Math.sin(theta);
    s0 = Math.sin((1 - u) * theta) / sin;
    s1 = Math.sin(u * theta) / sin;
  }
  const x = s0 * a[0] + s1 * bx, y = s0 * a[1] + s1 * by, z = s0 * a[2] + s1 * bz, w = s0 * a[3] + s1 * bw;
  const len = Math.hypot(x, y, z, w) || 1;
  return [x / len, y / len, z / len, w / len];
}

export function evaluateTrack(list, t) {
  const n = list.length;
  if (t <= list[0].t) return list[0].q.slice();
  if (t >= list[n - 1].t) return list[n - 1].q.slice();
  let i = 1;
  while (list[i].t < t) i++;
  const k0 = list[i - 1], k1 = list[i];
  return slerp(k0.q, k1.q, (t - k0.t) / (k1.t - k0.t));
}

export function evaluate(tracks, t) {
  const out = {};
  for (const bone in tracks) out[bone] = evaluateTrack(tracks[bone], t);
  return out;
}

export function allKeyTimes(tracks) {
  const times = [];
  for (const bone in tracks) for (const k of tracks[bone]) times.push(k.t);
  return times.sort((a, b) => a - b);
}

export function prevKeyTime(tracks, t) {
  let best = null;
  for (const kt of allKeyTimes(tracks)) if (kt < t - TIME_EPS) best = kt;
  return best;
}

export function nextKeyTime(tracks, t) {
  for (const kt of allKeyTimes(tracks)) if (kt > t + TIME_EPS) return kt;
  return null;
}

export function toJSON(tracks, duration) {
  const out = { version: 1, duration, tracks: {} };
  for (const bone in tracks) {
    if (tracks[bone].length) out.tracks[bone] = tracks[bone].map((k) => ({ t: k.t, q: k.q.slice() }));
  }
  return out;
}

// Parses the JSON format into { tracks, duration }; throws on malformed input.
export function fromJSON(obj) {
  if (typeof obj === 'string') obj = JSON.parse(obj);
  if (!obj || obj.version !== 1 || typeof obj.tracks !== 'object' || obj.tracks === null) {
    throw new Error('Not a version 1 animation JSON');
  }
  const duration = Number.isFinite(obj.duration) && obj.duration > 0 ? obj.duration : DEFAULT_DURATION;
  const tracks = {};
  for (const bone of Object.keys(obj.tracks)) {
    const list = obj.tracks[bone];
    if (!Array.isArray(list)) throw new Error(`Track ${bone} is not an array`);
    for (const k of list) {
      if (!k || !Number.isFinite(k.t) || !Array.isArray(k.q) || k.q.length !== 4 || !k.q.every(Number.isFinite)) {
        throw new Error(`Bad key in track ${bone}`);
      }
      addKey(tracks, bone, k.t, k.q);
    }
  }
  return { tracks, duration };
}
