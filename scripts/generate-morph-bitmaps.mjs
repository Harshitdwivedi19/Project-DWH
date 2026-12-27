import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const GRID = 100;

function isoProject(x, y, z, cx = 600, cy = 620, scale = 1) {
  const sx = cx + (x - z) * 0.866 * scale;
  const sy = cy + (x + z) * 0.5 * scale - y * scale;
  return [sx.toFixed(1), sy.toFixed(1)];
}

function isoBoxSvg(x, y, z, w, h, d, topCol, leftCol, rightCol, stroke = '#111318') {
  const p000 = isoProject(x - w / 2, y, z - d / 2);
  const p100 = isoProject(x + w / 2, y, z - d / 2);
  const p101 = isoProject(x + w / 2, y, z + d / 2);
  const p001 = isoProject(x - w / 2, y, z + d / 2);

  const p010 = isoProject(x - w / 2, y + h, z - d / 2);
  const p110 = isoProject(x + w / 2, y + h, z - d / 2);
  const p111 = isoProject(x + w / 2, y + h, z + d / 2);
  const p011 = isoProject(x - w / 2, y + h, z + d / 2);

  return `
    <polygon points="${p010} ${p110} ${p111} ${p011}" fill="${topCol}" stroke="${stroke}" stroke-width="2" />
    <polygon points="${p001} ${p101} ${p111} ${p011}" fill="${leftCol}" stroke="${stroke}" stroke-width="2" />
    <polygon points="${p100} ${p101} ${p111} ${p110}" fill="${rightCol}" stroke="${stroke}" stroke-width="2" />
  `;
}

function buildCompanySvg() {
  const parts = [];
  // Subtle isometric orbital base ring
  parts.push(`<ellipse cx="600" cy="640" rx="430" ry="215" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="4" stroke-dasharray="12 10" />`);
  parts.push(`<ellipse cx="600" cy="640" rx="280" ry="140" fill="none" stroke="rgba(200,243,107,0.42)" stroke-width="4" />`);

  // Back satellite modules
  parts.push(isoBoxSvg(-250, -40, -180, 125, 110, 125, '#E8ECF2', '#9BA3B0', '#5B6270'));
  parts.push(isoBoxSvg(220, 20, -210, 130, 130, 130, '#E8ECF2', '#9BA3B0', '#5B6270'));

  // Connecting pathways to central core
  const cMid = isoProject(0, 40, 0);
  const pods = [
    isoProject(-250, 15, -180),
    isoProject(220, 85, -210),
    isoProject(-240, -20, 210),
    isoProject(250, 10, 190),
    isoProject(0, 250, 0),
  ];
  for (const p of pods) {
    parts.push(`<line x1="${cMid[0]}" y1="${cMid[1]}" x2="${p[0]}" y2="${p[1]}" stroke="#C8F36B" stroke-width="6" stroke-opacity="0.85" />`);
  }

  // Central Founder Vision Core (multi-tiered lime + luminous white)
  parts.push(isoBoxSvg(0, -120, 0, 190, 90, 190, '#D4D9E2', '#8D96A5', '#4D5360'));
  parts.push(isoBoxSvg(0, -20, 0, 145, 145, 145, '#D8FA8A', '#C8F36B', '#8CB838'));
  parts.push(isoBoxSvg(0, 135, 0, 95, 95, 95, '#FFFFFF', '#DCE2EA', '#9CA5B4'));

  // Front satellite modules
  parts.push(isoBoxSvg(-240, -75, 210, 120, 105, 120, '#FFFFFF', '#B2BAC6', '#676E7D'));
  parts.push(isoBoxSvg(250, -55, 190, 135, 120, 135, '#FFFFFF', '#B2BAC6', '#676E7D'));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
    <rect width="1200" height="1200" fill="none" />
    ${parts.join('\n')}
  </svg>`;
}

function buildProductSvg() {
  const parts = [];

  // Layer 1 (Bottom): Data Substrate slab
  parts.push(isoBoxSvg(0, -220, 0, 380, 42, 380, '#CFD6E0', '#87909E', '#4F5663'));

  // Vertical signal conduits (back)
  const corners = [
    [-145, -145],
    [145, -145],
    [-145, 145],
    [145, 145],
  ];
  for (const [cx, cz] of corners) {
    const b = isoProject(cx, -175, cz);
    const t = isoProject(cx, 185, cz);
    parts.push(`<line x1="${b[0]}" y1="${b[1]}" x2="${t[0]}" y2="${t[1]}" stroke="rgba(255,255,255,0.45)" stroke-width="5" stroke-dasharray="10 8" />`);
  }

  // Layer 2 (Middle): Logic & Computational Engine Core
  parts.push(isoBoxSvg(0, -45, 0, 340, 34, 340, '#E3E8EF', '#9AA3B2', '#5B6270'));
  // Glowing lime processor core on top of middle slab
  parts.push(isoBoxSvg(0, -8, 0, 165, 58, 165, '#E2FC9E', '#C8F36B', '#8AB534'));
  parts.push(isoBoxSvg(-115, -8, 65, 55, 32, 55, '#FFFFFF', '#BCC4D0', '#737B8A'));
  parts.push(isoBoxSvg(115, -8, -65, 55, 32, 55, '#FFFFFF', '#BCC4D0', '#737B8A'));

  // Center laser conduit
  const cBot = isoProject(0, 50, 0);
  const cTop = isoProject(0, 175, 0);
  parts.push(`<line x1="${cBot[0]}" y1="${cBot[1]}" x2="${cTop[0]}" y2="${cTop[1]}" stroke="#C8F36B" stroke-width="8" />`);

  // Layer 3 (Top): Precision Interface Surface
  parts.push(isoBoxSvg(0, 165, 0, 360, 30, 360, '#FFFFFF', '#C6CDD8', '#7D8594'));
  // Tactile raised surface elements on top plane
  parts.push(isoBoxSvg(-60, 198, -30, 140, 16, 110, '#D8FA8A', '#C8F36B', '#8CB838'));
  parts.push(isoBoxSvg(90, 198, 55, 95, 16, 160, '#F5F7FA', '#B8C0CD', '#6E7685'));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
    <rect width="1200" height="1200" fill="none" />
    ${parts.join('\n')}
  </svg>`;
}

async function sampleBufferToBitmap(pngBuffer) {
  const { data, info } = await sharp(pngBuffer)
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

      let sumLum = 0;
      let maxLum = 0;
      let limeVotes = 0;
      let count = 0;

      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const idx = (y * width + x) * channels;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3] / 255;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) * a;
          sumLum += lum;
          if (lum > maxLum) maxLum = lum;
          if (a > 0.25 && g - r > 12 && g - b > 35) limeVotes++;
          count++;
        }
      }

      const avgLum = sumLum / Math.max(1, count);
      const strength = Math.min(255, avgLum * 1.15 + maxLum * 0.2);
      const level = Math.round((strength / 255) * 15);

      if (level <= 1) {
        out += '.';
      } else {
        const clamped = Math.min(15, Math.max(1, level));
        const isLime = limeVotes > count * 0.15;
        const base = isLime ? 64 : 96;
        out += String.fromCharCode(base + clamped);
      }
    }
  }

  return out;
}

async function main() {
  const root = process.cwd();
  const companyPng = await sharp(Buffer.from(buildCompanySvg())).png().toBuffer();
  const productPng = await sharp(Buffer.from(buildProductSvg())).png().toBuffer();

  const companyBitmap = await sampleBufferToBitmap(companyPng);
  const productBitmap = await sampleBufferToBitmap(productPng);

  const outPath = path.join(root, 'src', 'lib', 'morphBitmaps.json');
  fs.writeFileSync(
    outPath,
    JSON.stringify({
      grid: GRID,
      company: companyBitmap,
      product: productBitmap,
    })
  );
  console.log(`Generated ${outPath} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
