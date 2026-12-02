// Particle target shapes for the "What I do" HUD. Each returns [x, y, size, alpha] for point i at time t,
// in a -1..1 coordinate space.
export const N = 960;
export type Pt = [number, number, number, number];

function rectPerimeter(u: number, x0: number, y0: number, w: number, h: number): [number, number] {
  let p = u * 2 * (w + h);
  if (p < w) return [x0 + p, y0];
  p -= w;
  if (p < h) return [x0 + w, y0 + p];
  p -= h;
  if (p < w) return [x0 + w - p, y0 + h];
  p -= w;
  return [x0, y0 + h - p];
}

function browser(i: number, t: number): Pt {
  const f = i / N;
  if (f < 0.42) {
    const q = rectPerimeter(f / 0.42, -0.62, -0.44, 1.24, 0.88);
    return [q[0], q[1], 1.1, 1];
  }
  if (f < 0.52) {
    const u = (f - 0.42) / 0.1;
    return [-0.62 + u * 1.24, -0.3, 0.9, 0.8];
  }
  if (f < 0.55) {
    const k = Math.floor((f - 0.52) / 0.01);
    const a = ((f * 997) % 1) * Math.PI * 2;
    return [-0.55 + k * 0.06 + Math.cos(a) * 0.012, -0.37 + Math.sin(a) * 0.012, 1, 1];
  }
  const j = i - Math.floor(0.55 * N);
  const cols = 18;
  const cx = j % cols;
  const cy = Math.floor(j / cols);
  const x = -0.54 + cx * 0.064;
  const y = Math.min(0.38, -0.2 + cy * 0.05);
  const block = cx < 5 && cy < 9 ? 1 : cy % 3 === 0 ? 0.55 : 0.85;
  const shimmer = 0.6 + 0.4 * Math.sin(t * 3 - cx * 0.4 - cy * 0.3);
  return [x, y, 0.8 * block, shimmer];
}

function sphere(i: number, t: number): Pt {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
  const th = Math.PI * (1 + Math.sqrt(5)) * i;
  const x = Math.cos(th) * Math.sin(phi);
  const y = Math.cos(phi);
  const z = Math.sin(th) * Math.sin(phi);
  const a = t * 0.6;
  const rx = x * Math.cos(a) + z * Math.sin(a);
  const rz = -x * Math.sin(a) + z * Math.cos(a);
  const b = 0.35;
  const ry = y * Math.cos(b) - rz * Math.sin(b);
  const rz2 = y * Math.sin(b) + rz * Math.cos(b);
  const p = 1.8 / (2.6 + rz2);
  const fire = Math.max(0, Math.sin(t * 2.2 + i * 0.37)) > 0.985 ? 2 : 1;
  return [rx * 0.62 * p, ry * 0.62 * p, (0.6 + (rz2 + 1) * 0.45) * fire, 0.35 + (rz2 + 1) * 0.32];
}

function orbits(i: number, t: number): Pt {
  const rings = [0.18, 0.34, 0.5, 0.66];
  const counts = [90, 180, 270, 420];
  let acc = 0;
  let r = 0;
  for (r = 0; r < 4; r++) {
    if (i < acc + counts[r]) break;
    acc += counts[r];
  }
  if (r > 3) r = 3;
  const k = i - acc;
  const dir = r % 2 ? -1 : 1;
  const a = (k / counts[r]) * Math.PI * 2 + t * (0.5 - r * 0.08) * dir;
  const pulse = Math.pow(Math.max(0, Math.cos(a - t * 1.7 * dir * (r + 1))), 24);
  return [Math.cos(a) * rings[r], Math.sin(a) * rings[r], 0.7 + pulse * 2.2, 0.35 + pulse * 0.65];
}

function wave(i: number, t: number): Pt {
  const side = 31;
  const x = ((i % side) / (side - 1) - 0.5) * 1.15;
  const y = (Math.floor(i / side) / (side - 1) - 0.5) * 1.15;
  const d = Math.sqrt(x * x + y * y);
  const w = Math.sin(d * 9 - t * 3.2);
  return [x, y + w * 0.035, 0.6 + (w + 1) * 0.55, d > 0.62 ? 0 : 0.35 + (w + 1) * 0.32];
}

function devices(i: number, t: number): Pt {
  const f = i / N;
  if (f < 0.34) {
    const q = rectPerimeter(f / 0.34, -0.66, -0.34, 0.66, 0.44);
    return [q[0], q[1], 1, 1];
  }
  if (f < 0.44) {
    const u = (f - 0.34) / 0.1;
    return [-0.74 + u * 0.82, 0.14 + (u < 0.06 || u > 0.94 ? 0.02 : 0), 1, 1];
  }
  if (f < 0.66) {
    const q = rectPerimeter((f - 0.44) / 0.22, 0.32, -0.3, 0.3, 0.56);
    return [q[0], q[1], 1, 1];
  }
  if (f < 0.86) {
    const v = (f - 0.66) / 0.2;
    return [v * 0.3 - 0.02, -0.02 - Math.sin(v * Math.PI) * 0.08, 0.7, 0.35];
  }
  const k = i - Math.floor(0.86 * N);
  const s = (t * 0.5 + k * 0.071) % 1;
  return [-0.02 + s * 0.32, -0.02 - Math.sin(s * Math.PI) * 0.08, 1.8, 1];
}

let VY: [number, number][] | null = null;
function buildVY(): [number, number][] {
  const c = document.createElement("canvas");
  c.width = 400;
  c.height = 260;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.font = "900 230px Inter, Arial, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("VY", 200, 140);
  const d = g.getImageData(0, 0, 400, 260).data;
  const pts: [number, number][] = [];
  for (let y = 0; y < 260; y += 5)
    for (let x = 0; x < 400; x += 5) if (d[(y * 400 + x) * 4 + 3] > 128) pts.push([(x - 200) / 300, (y - 140) / 300]);
  return pts.length ? pts : [[0, 0]];
}
function vy(i: number, t: number): Pt {
  if (!VY) VY = buildVY();
  if (i >= VY.length) {
    const a = i * 2.399 + t * 0.2;
    const r = 0.55 + (i % 7) * 0.012;
    return [Math.cos(a) * r, Math.sin(a) * r, 0.5, 0.25];
  }
  const p = VY[i];
  const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 2.4)), 8) * 0.06;
  return [p[0] * beat, p[1] * beat, 1.1, 1];
}

export const SHAPES = [browser, sphere, orbits, wave, devices, vy];
