import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const GRID = 100;
const CONTOUR_SIZE = 240;
const TARGET_STROKES = 280;

async function sampleBinaryPng(filePath) {
  const { data, info } = await sharp(filePath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const cellW = width / GRID;
  const cellH = height / GRID;
  let out = '';

  for (let gy = 0; gy < GRID; gy++) {
    const y0 = Math.floor(gy * cellH);
    const y1 = Math.min(height, Math.floor((gy + 1) * cellH));
    for (let gx = 0; gx < GRID; gx++) {
      const x0 = Math.floor(gx * cellW);
      const x1 = Math.min(width, Math.floor((gx + 1) * cellW));

      let sumA = 0;
      let maxA = 0;
      let limeVotes = 0;
      let count = 0;

      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const idx = (y * width + x) * channels;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          sumA += a;
          if (a > maxA) maxA = a;
          if (a > 40 && g - r > 12 && g - b > 40) limeVotes++;
          count++;
        }
      }

      const avgA = sumA / Math.max(1, count);
      const strength = Math.min(255, avgA * 1.45 + maxA * 0.25);
      const level = Math.round((strength / 255) * 15);

      if (level <= 0) {
        out += '.';
      } else {
        const clamped = Math.min(15, Math.max(1, level));
        const isLime = limeVotes > count * 0.04;
        const base = isLime ? 64 : 96;
        out += String.fromCharCode(base + clamped);
      }
    }
  }

  return out;
}

/**
 * Computes Sobel spatial differentiation (dI/dx, dI/dy) on the foreground-masked
 * portrait luminance, then performs RK2 streamline integration along the edge
 * tangent field to produce realistic, curved facial and silhouette strokes.
 */
async function extractIntegratedContours(binaryMaskPath) {
  const { data, info } = await sharp(binaryMaskPath)
    .resize(CONTOUR_SIZE, CONTOUR_SIZE)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const lum = new Float32Array(W * H);

  // 1. Integral / smoothed luminance field from alpha + RGB
  for (let i = 0; i < W * H; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const a = data[i * 4 + 3] / 255;
    lum[i] = ((0.299 * r + 0.587 * g + 0.114 * b) / 255) * a;
  }

  // Light 3x3 Gaussian smoothing before differentiation to suppress pixel noise
  const smooth = new Float32Array(W * H);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      let acc = 0;
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const w = kx === 0 && ky === 0 ? 4 : kx === 0 || ky === 0 ? 2 : 1;
          acc += lum[(y + ky) * W + (x + kx)] * w;
        }
      }
      smooth[y * W + x] = acc / 16;
    }
  }

  // 2. Spatial differentiation (Sobel Gx, Gy) -> gradient magnitude & tangent field
  const gxField = new Float32Array(W * H);
  const gyField = new Float32Array(W * H);
  const magField = new Float32Array(W * H);

  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const idx = y * W + x;
      const tl = smooth[(y - 1) * W + (x - 1)];
      const tc = smooth[(y - 1) * W + x];
      const tr = smooth[(y - 1) * W + (x + 1)];
      const ml = smooth[y * W + (x - 1)];
      const mr = smooth[y * W + (x + 1)];
      const bl = smooth[(y + 1) * W + (x - 1)];
      const bc = smooth[(y + 1) * W + x];
      const br = smooth[(y + 1) * W + (x + 1)];

      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      gxField[idx] = gx;
      gyField[idx] = gy;
      magField[idx] = Math.hypot(gx, gy);
    }
  }

  // Collect high-gradient seed points sorted by edge strength
  const seeds = [];
  for (let y = 6; y < H - 6; y += 2) {
    for (let x = 6; x < W - 6; x += 2) {
      const m = magField[y * W + x];
      if (m > 0.14) {
        seeds.push({ x, y, m });
      }
    }
  }
  seeds.sort((a, b) => b.m - a.m);

  // 3. RK2 streamline integration along edge tangents (-gy, gx)
  const visited = new Uint8Array(W * H);
  const strokes = [];

  const sampleTangent = (px, py, prevDx, prevDy) => {
    const ix = Math.max(1, Math.min(W - 2, Math.round(px)));
    const iy = Math.max(1, Math.min(H - 2, Math.round(py)));
    const idx = iy * W + ix;
    const m = magField[idx];
    if (m < 0.08) return null;
    let tx = -gyField[idx] / m;
    let ty = gxField[idx] / m;
    if (tx * prevDx + ty * prevDy < 0) {
      tx = -tx;
      ty = -ty;
    }
    return { tx, ty, m };
  };

  for (const seed of seeds) {
    if (strokes.length >= TARGET_STROKES) break;
    const sIdx = seed.y * W + seed.x;
    if (visited[sIdx]) continue;

    let x = seed.x;
    let y = seed.y;
    const m0 = magField[sIdx];
    let dx = -gyField[sIdx] / m0;
    let dy = gxField[sIdx] / m0;

    const pts = [[x, y]];
    const stepLen = 2.0;

    for (let step = 0; step < 10; step++) {
      const k1 = sampleTangent(x, y, dx, dy);
      if (!k1) break;
      const midX = x + k1.tx * stepLen * 0.5;
      const midY = y + k1.ty * stepLen * 0.5;
      const k2 = sampleTangent(midX, midY, k1.tx, k1.ty);
      if (!k2) break;

      x += k2.tx * stepLen;
      y += k2.ty * stepLen;
      dx = k2.tx;
      dy = k2.ty;

      const ix = Math.round(x);
      const iy = Math.round(y);
      if (ix < 2 || ix >= W - 2 || iy < 2 || iy >= H - 2) break;
      pts.push([x, y]);
      for (let vy = -1; vy <= 1; vy++) {
        for (let vx = -1; vx <= 1; vx++) {
          visited[(iy + vy) * W + (ix + vx)] = 1;
        }
      }
    }

    if (pts.length >= 3) {
      const p0 = pts[0];
      const p1 = pts[pts.length - 1];
      const span = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      if (span >= 3.5) {
        // Store compact normalized [x1, y1, x2, y2, isLime] (4-digit precision)
        const isHeadFeature = p0[1] / H > 0.22 && p0[1] / H < 0.48 && seed.m > 0.35;
        strokes.push([
          Number((p0[0] / W).toFixed(4)),
          Number((p0[1] / H).toFixed(4)),
          Number((p1[0] / W).toFixed(4)),
          Number((p1[1] / H).toFixed(4)),
          isHeadFeature ? 1 : 0,
        ]);
      }
    }
  }

  return strokes;
}

async function main() {
  const root = process.cwd();
  const side = await sampleBinaryPng(path.join(root, 'public', 'me-binary.png'));
  const front = await sampleBinaryPng(path.join(root, 'public', 'me1-binary.png'));

  const portraitPayload = { grid: GRID, side, front };
  const outPortrait = path.join(root, 'src', 'lib', 'portraitData.json');
  fs.writeFileSync(outPortrait, JSON.stringify(portraitPayload));

  const frontContours = await extractIntegratedContours(
    path.join(root, 'public', 'me1-binary.png')
  );
  const outContours = path.join(root, 'src', 'lib', 'portraitContours.json');
  fs.writeFileSync(outContours, JSON.stringify(frontContours));

  console.log(
    `Generated portraitData.json (${(fs.statSync(outPortrait).size / 1024).toFixed(1)} KB) and portraitContours.json (${frontContours.length} integrated strokes, ${(fs.statSync(outContours).size / 1024).toFixed(1)} KB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
