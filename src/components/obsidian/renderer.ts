import type { CatPose } from './anatomy';
import type { CatPhysicsBody, ToyEntity } from './types';

const FUR_BASE = '#30323B';
const FUR_SHADE = '#23252C';
const FUR_DARK = '#111318';
const FUR_HIGHLIGHT = '#414450';
const EYE_GREEN = '#C8E58B';
const EAR_PINK = '#AF8494';

export function renderObsidianScene(
  ctx: CanvasRenderingContext2D,
  body: CatPhysicsBody,
  pose: CatPose,
  toys: ToyEntity[],
  scrollY: number,
  carryingCursor: boolean = false
): void {
  const s = pose.scale;
  const f = pose.facing;

  // 1. Render any detached interactive toys
  for (let i = 0; i < toys.length; i++) {
    const toy = toys[i];
    if (toy.state === 'docked') continue;
    const screenY = toy.y - scrollY;
    if (screenY < -40 || screenY > ctx.canvas.height + 40) continue;

    ctx.save();
    ctx.translate(toy.x, screenY);
    ctx.rotate(toy.rotation);
    if (toy.kind === 'asterisk') {
      ctx.fillStyle = '#08090B';
      ctx.strokeStyle = '#C8F36B';
      ctx.lineWidth = 2;
      ctx.font = '700 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText('✳', 0, 0);
      ctx.fillText('✳', 0, 0);
    } else if (toy.kind === 'token-block') {
      ctx.fillStyle = '#111318';
      ctx.strokeStyle = '#C8F36B';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-5, -5, 10, 10);
      ctx.strokeRect(-5, -5, 10, 10);
    } else {
      ctx.fillStyle = '#C8F36B';
      ctx.strokeStyle = '#111318';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, toy.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Convert cat coordinates from document-space to viewport-space
  const catScreenY = body.y - scrollY;
  if (catScreenY < -140 || catScreenY > window.innerHeight + 140) {
    return;
  }

  const toScreen = (pt: { x: number; y: number }) => ({
    x: pt.x,
    y: pt.y - scrollY,
  });

  const pelvis = toScreen(pose.pelvis);
  const mid = toScreen(pose.midSpine);
  const chest = toScreen(pose.chest);
  const head = toScreen(pose.head);

  // 2. Subtle contact shadow on ground surface
  if (body.grounded) {
    ctx.save();
    ctx.fillStyle = 'rgba(8, 9, 11, 0.22)';
    ctx.beginPath();
    ctx.ellipse(body.x, catScreenY + 1, 24 * s, 4.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 3. Thick, bushy, curved plush tail
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pelvis.x, pelvis.y);
  for (let i = 0; i < body.tailNodes.length; i++) {
    const n = body.tailNodes[i];
    const prev = i === 0 ? pelvis : { x: body.tailNodes[i - 1].x, y: body.tailNodes[i - 1].y - scrollY };
    const cx = (prev.x + n.x) * 0.5;
    const cy = (prev.y + (n.y - scrollY)) * 0.5;
    ctx.quadraticCurveTo(prev.x, prev.y, cx, cy);
  }
  const tailTip = body.tailNodes[body.tailNodes.length - 1];
  ctx.lineTo(tailTip.x, tailTip.y - scrollY);
  ctx.strokeStyle = FUR_DARK;
  ctx.lineWidth = 16.5 * s;
  ctx.stroke();
  ctx.strokeStyle = FUR_BASE;
  ctx.lineWidth = 14 * s;
  ctx.stroke();
  // Fluffy tail tip highlight
  ctx.fillStyle = FUR_HIGHLIGHT;
  ctx.beginPath();
  ctx.arc(tailTip.x, tailTip.y - scrollY, 5 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Helper to draw an anatomically tapered, plush limb (wide thigh/shoulder -> slim ankle -> rounded paw)
  const drawLimb = (
    pts: { x: number; y: number }[],
    color: string,
    radii: number[]
  ) => {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const screenPts = pts.map((p) => ({ x: p.x, y: p.y - scrollY }));

    // Draw tapered segments (outline pass then fill pass for seamless joints)
    const drawTaperedPass = (extraWidth: number, strokeStyle: string) => {
      for (let i = 0; i < screenPts.length - 1; i++) {
        const a = screenPts[i];
        const b = screenPts[i + 1];
        const rA = (radii[i] ?? radii[radii.length - 1]) * s + extraWidth;
        const rB = (radii[i + 1] ?? radii[radii.length - 1]) * s + extraWidth;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        ctx.fillStyle = strokeStyle;
        ctx.beginPath();
        ctx.moveTo(a.x + nx * rA, a.y + ny * rA);
        ctx.lineTo(b.x + nx * rB, b.y + ny * rB);
        ctx.arc(b.x, b.y, rB, Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
        ctx.lineTo(a.x - nx * rA, a.y - ny * rA);
        ctx.arc(a.x, a.y, rA, Math.atan2(-ny, -nx), Math.atan2(ny, nx), false);
        ctx.closePath();
        ctx.fill();
      }
    };

    drawTaperedPass(1.3, FUR_DARK);
    drawTaperedPass(0, color);

    // Rounded plush paw pad with subtle toe lines
    const paw = screenPts[screenPts.length - 1];
    ctx.fillStyle = color;
    ctx.strokeStyle = FUR_DARK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(paw.x + f * 1.8 * s, paw.y - 1.5 * s, 4.8 * s, 3.2 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle feline toe notches
    ctx.beginPath();
    ctx.moveTo(paw.x + f * 3.6 * s, paw.y - 0.8 * s);
    ctx.lineTo(paw.x + f * 5.2 * s, paw.y - 0.6 * s);
    ctx.moveTo(paw.x + f * 2.4 * s, paw.y - 2.4 * s);
    ctx.lineTo(paw.x + f * 4.2 * s, paw.y - 2.2 * s);
    ctx.strokeStyle = FUR_DARK;
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  };

  // 4. Far-side limbs (when not loafing)
  if (!pose.pawsTucked) {
    drawLimb(pose.hindFar, FUR_SHADE, [5.6, 4.0, 2.8, 2.4]);
    drawLimb(pose.frontFar, FUR_SHADE, [4.2, 3.2, 2.7, 2.4]);
  }

  // 5. Smooth, chubby, compact feline torso (clean anatomical curve from haunch to chest)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pelvis.x - f * 12 * s, pelvis.y + 2 * s);
  ctx.bezierCurveTo(
    pelvis.x - f * 12 * s,
    pelvis.y - 12 * s,
    chest.x + f * 6 * s,
    chest.y - 13 * s,
    chest.x + f * 12 * s,
    chest.y - 5 * s
  );
  ctx.bezierCurveTo(
    chest.x + f * 15 * s,
    chest.y + 11 * s,
    mid.x + f * 2 * s,
    mid.y + 14 * s,
    pelvis.x - f * 7 * s,
    pelvis.y + 12 * s
  );
  ctx.quadraticCurveTo(
    pelvis.x - f * 13 * s,
    pelvis.y + 10 * s,
    pelvis.x - f * 12 * s,
    pelvis.y + 2 * s
  );
  ctx.closePath();

  // Volumetric torso gradient (top light -> rich charcoal -> deep underbelly)
  const bodyGrad = ctx.createLinearGradient(
    mid.x,
    mid.y - 13 * s,
    mid.x,
    mid.y + 14 * s
  );
  bodyGrad.addColorStop(0, FUR_HIGHLIGHT);
  bodyGrad.addColorStop(0.4, FUR_BASE);
  bodyGrad.addColorStop(1, FUR_SHADE);
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = FUR_DARK;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Subtle fluffy chest ruff
  ctx.fillStyle = FUR_HIGHLIGHT;
  ctx.beginPath();
  ctx.arc(chest.x + f * 7 * s, chest.y + 1.5 * s, 5.2 * s, 0, Math.PI * 2);
  ctx.arc(chest.x + f * 8.5 * s, chest.y + 5.2 * s, 4.4 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6. Near-side limbs (or tucked loaf paws)
  if (pose.pawsTucked) {
    ctx.save();
    ctx.fillStyle = FUR_SHADE;
    ctx.strokeStyle = FUR_DARK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(chest.x + f * 5 * s, catScreenY - 2.5 * s, 5.5 * s, 2.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else {
    drawLimb(pose.hindNear, FUR_BASE, [6.2, 4.3, 3.0, 2.5]);
    drawLimb(pose.frontNear, FUR_BASE, [4.6, 3.5, 2.9, 2.5]);
  }

  // 7. Anime-inspired head with broad fluffy cheeks & independent ears
  ctx.save();
  ctx.translate(head.x, head.y);
  ctx.rotate(pose.headTilt);

  const drawEar = (side: -1 | 1, angle: number) => {
    ctx.save();
    ctx.translate(side * 8.5 * s, -9 * s);
    ctx.rotate(angle + side * 0.22);
    ctx.beginPath();
    ctx.moveTo(-5.5 * s, 3 * s);
    ctx.lineTo(0, -11 * s);
    ctx.lineTo(5.5 * s, 3 * s);
    ctx.closePath();
    ctx.fillStyle = FUR_BASE;
    ctx.fill();
    ctx.strokeStyle = FUR_DARK;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Muted pink inner ear
    ctx.beginPath();
    ctx.moveTo(-2.6 * s, 1.5 * s);
    ctx.lineTo(0, -6.5 * s);
    ctx.lineTo(2.6 * s, 1.5 * s);
    ctx.closePath();
    ctx.fillStyle = EAR_PINK;
    ctx.fill();
    ctx.restore();
  };

  drawEar(-1, pose.earLeftAngle);
  drawEar(1, pose.earRightAngle);

  // Broad fluffy cheeks & rounded anime head silhouette with radial fur shading
  ctx.beginPath();
  ctx.ellipse(0, 1.5 * s, 17.5 * s, 13.8 * s, 0, 0, Math.PI * 2);
  const headGrad = ctx.createRadialGradient(-2 * s, -4 * s, 2 * s, 0, 2 * s, 19 * s);
  headGrad.addColorStop(0, FUR_HIGHLIGHT);
  headGrad.addColorStop(0.48, FUR_BASE);
  headGrad.addColorStop(1, FUR_SHADE);
  ctx.fillStyle = headGrad;
  ctx.fill();
  ctx.strokeStyle = FUR_DARK;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Broad fluffy cheek tufts (left & right)
  ctx.fillStyle = FUR_BASE;
  ctx.beginPath();
  ctx.arc(-15.5 * s, 2.5 * s, 4.5 * s, 0, Math.PI * 2);
  ctx.arc(-14.2 * s, 6.2 * s, 3.8 * s, 0, Math.PI * 2);
  ctx.arc(15.5 * s, 2.5 * s, 4.5 * s, 0, Math.PI * 2);
  ctx.arc(14.2 * s, 6.2 * s, 3.8 * s, 0, Math.PI * 2);
  ctx.fill();

  // 8. Independent Eye & Eyelid System (expressive green anime eyes)
  const eyeShiftX = f * 2.5 * s;
  const eyePositions = [
    { ex: eyeShiftX - 6.2 * s, ey: 0.2 * s },
    { ex: eyeShiftX + 6.2 * s, ey: 0.2 * s },
  ];

  for (const { ex, ey } of eyePositions) {
    if (pose.isSleeping || pose.eyeOpenness < 0.12) {
      // Separate curved closed eyelid per eye (never a single connected horizontal line)
      ctx.beginPath();
      ctx.arc(ex, ey + 0.5 * s, 3.6 * s, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.strokeStyle = FUR_DARK;
      ctx.lineWidth = 1.7;
      ctx.stroke();
    } else if (pose.mood === 'happy') {
      // Joyful upward-curved anime happy eyes (^ ^)
      ctx.beginPath();
      ctx.arc(ex, ey + 1.8 * s, 3.6 * s, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.strokeStyle = EYE_GREEN;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      // Subtle rosy happy cheek blush
      ctx.fillStyle = 'rgba(175, 132, 148, 0.45)';
      ctx.beginPath();
      ctx.ellipse(ex, ey + 4.2 * s, 3.0 * s, 1.5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const rx = 3.8 * s;
      const ry = 4.4 * s * pose.eyeOpenness;
      // Outer iris depth ring
      ctx.fillStyle = '#9BC25B';
      ctx.beginPath();
      ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      // Luminous green iris
      ctx.fillStyle = EYE_GREEN;
      ctx.beginPath();
      ctx.ellipse(ex, ey + 0.3 * s, rx * 0.86, ry * 0.86, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vertical feline pupil
      ctx.fillStyle = FUR_DARK;
      ctx.beginPath();
      ctx.ellipse(
        ex + pose.pupilOffsetX * 0.45,
        ey + pose.pupilOffsetY * 0.35,
        1.15 * s * pose.pupilScale,
        Math.max(1.2 * s, ry * 0.72),
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Drowsy upper eyelid curve (without closing eye)
      if (pose.mood === 'drowsy') {
        ctx.fillStyle = FUR_BASE;
        ctx.beginPath();
        ctx.ellipse(ex, ey - ry * 0.65, rx * 1.05, ry * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dual specular highlights
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex - 1.0 * s, ey - ry * 0.35, 1.05 * s, 0, Math.PI * 2);
      ctx.arc(ex + 0.8 * s, ey + ry * 0.25, 0.5 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Soft muzzle cushion & subtle feline mouth ("ω")
  ctx.fillStyle = FUR_HIGHLIGHT;
  ctx.beginPath();
  ctx.ellipse(eyeShiftX - 1.8 * s, 6.2 * s, 2.8 * s, 2.0 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(eyeShiftX + 1.8 * s, 6.2 * s, 2.8 * s, 2.0 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = FUR_DARK;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(eyeShiftX - 1.6 * s, 6.1 * s, 1.6 * s, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(eyeShiftX + 1.6 * s, 6.1 * s, 1.6 * s, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();

  // Tiny muted pink nose
  ctx.fillStyle = EAR_PINK;
  ctx.beginPath();
  ctx.moveTo(eyeShiftX - 1.4 * s, 4.1 * s);
  ctx.lineTo(eyeShiftX + 1.4 * s, 4.1 * s);
  ctx.lineTo(eyeShiftX, 5.6 * s);
  ctx.closePath();
  ctx.fill();

  // Fine delicate whiskers
  ctx.strokeStyle = 'rgba(220, 224, 232, 0.36)';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(eyeShiftX - 6 * s, 5.2 * s);
  ctx.lineTo(eyeShiftX - 17 * s, 4.0 * s);
  ctx.moveTo(eyeShiftX - 6 * s, 6.4 * s);
  ctx.lineTo(eyeShiftX - 17 * s, 7.2 * s);
  ctx.moveTo(eyeShiftX + 6 * s, 5.2 * s);
  ctx.lineTo(eyeShiftX + 17 * s, 4.0 * s);
  ctx.moveTo(eyeShiftX + 6 * s, 6.4 * s);
  ctx.lineTo(eyeShiftX + 17 * s, 7.2 * s);
  ctx.stroke();

  // Carried mouse cursor held in Obsidian's mouth
  if (carryingCursor) {
    ctx.save();
    ctx.translate(eyeShiftX + f * 3.5 * s, 7.2 * s);
    ctx.rotate(f * 0.35);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#111318';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 14);
    ctx.lineTo(4, 10.5);
    ctx.lineTo(7, 15.5);
    ctx.lineTo(9, 14.5);
    ctx.lineTo(6, 9.5);
    ctx.lineTo(10.5, 9.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  // 9. Floating "Z z z" snooze animation when sleeping
  if (pose.isSleeping) {
    const tNow = performance.now() / 1000;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const glyphs = ['z', 'z', 'Z'];
    for (let i = 0; i < 3; i++) {
      const cycle = (tNow * 0.48 + i * 0.33) % 1;
      const zx = head.x + f * (12 * s) + Math.sin(cycle * Math.PI * 2 + i) * 5 * s;
      const zy = head.y - 14 * s - cycle * 28 * s;
      const alpha = Math.sin(cycle * Math.PI) * 0.9;
      const zSize = Math.round((8 + i * 2.5 + cycle * 3) * s);
      ctx.font = `700 ${zSize}px ui-monospace, SFMono-Regular, sans-serif`;
      ctx.fillStyle = i === 2
        ? `rgba(200, 243, 107, ${alpha.toFixed(2)})`
        : `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
      ctx.fillText(glyphs[i], zx, zy);
    }
    ctx.restore();
  }
}
