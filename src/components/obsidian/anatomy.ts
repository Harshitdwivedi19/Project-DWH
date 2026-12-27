import type {
  CatPhysicsBody,
  CursorState,
  ExpressionMood,
  PersonalityMemory,
} from './types';

export interface Joint2D {
  x: number;
  y: number;
}

export interface CatPose {
  scale: number;
  facing: 1 | -1;
  pelvis: Joint2D;
  lowerSpine: Joint2D;
  midSpine: Joint2D;
  chest: Joint2D;
  neck: Joint2D;
  head: Joint2D;
  headTilt: number;
  earLeftAngle: number;
  earRightAngle: number;
  mood: ExpressionMood;
  eyeOpenness: number; // 0 = closed, 0.45 = drowsy, 1 = awake, 1.15 = startled
  pupilScale: number;
  pupilOffsetX: number;
  pupilOffsetY: number;
  frontNear: [Joint2D, Joint2D, Joint2D, Joint2D]; // scapula, shoulder, elbow, paw
  frontFar: [Joint2D, Joint2D, Joint2D, Joint2D];
  hindNear: [Joint2D, Joint2D, Joint2D, Joint2D]; // hip, knee, hock, paw
  hindFar: [Joint2D, Joint2D, Joint2D, Joint2D];
  pawsTucked: boolean;
  isSleeping: boolean;
  isRolling: boolean;
  breathing: number;
}

/**
 * Analytic 2-bone inverse kinematics solver in 2D.
 */
export function solve2BoneIK(
  root: Joint2D,
  target: Joint2D,
  len1: number,
  len2: number,
  bendDir: 1 | -1
): [Joint2D, Joint2D, Joint2D] {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const maxReach = len1 + len2 - 0.5;
  const minReach = Math.abs(len1 - len2) + 0.5;
  const dist = Math.max(minReach, Math.min(maxReach, Math.hypot(dx, dy) || 0.001));

  const baseAngle = Math.atan2(dy, dx);
  const cosA = (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist);
  const angleA = Math.acos(Math.max(-1, Math.min(1, cosA)));
  const jointAngle = baseAngle + bendDir * angleA;

  const mid: Joint2D = {
    x: root.x + Math.cos(jointAngle) * len1,
    y: root.y + Math.sin(jointAngle) * len1,
  };
  const end: Joint2D = {
    x: root.x + (dx / (Math.hypot(dx, dy) || 1)) * dist,
    y: root.y + (dy / (Math.hypot(dx, dy) || 1)) * dist,
  };
  return [root, mid, end];
}

export function computeCatPose(
  body: CatPhysicsBody,
  cursor: CursorState,
  memory: PersonalityMemory,
  scale: number,
  time: number,
  stridePhase: number,
  blinkAmount: number
): CatPose {
  const f = body.facing;
  const s = scale;
  const speed = Math.abs(body.vx);
  const isMoving = body.grounded && speed > 8;
  const isSleeping = body.posture === 'sleep';
  const isLoaf = body.posture === 'loaf' || isSleeping;
  const isSitting = body.posture === 'sit' || body.posture === 'groom';
  const isCrouching = body.posture === 'crouch' || body.posture === 'peek';
  const isStretching = body.posture === 'stretch';
  // Smooth bell-curve blend (0 -> 1 -> 0) over 0.95s stretch duration
  const stretchBlend = isStretching
    ? Math.sin(Math.max(0, Math.min(1, body.postureTimer / 0.95)) * Math.PI)
    : 0;
  const isRolling = body.posture === 'roll';

  const breathing = Math.sin(time * (isSleeping ? 1.5 : 2.7)) * 1.5 * s;
  const squashY = 1 - body.squash;
  const squashX = 1 + body.squash * 0.45;

  let bodyDrop = 0;
  if (isLoaf) bodyDrop = 13 * s;
  else if (isCrouching) bodyDrop = 7.5 * s;
  else if (isRolling) bodyDrop = 9 * s;

  const groundY = body.y;
  const baseBodyY = groundY - 21 * s * squashY + bodyDrop + breathing * 0.35;

  // Segmented spine: pelvis -> lowerSpine -> midSpine -> chest -> neck -> head
  const pelvis: Joint2D = {
    x: body.x - f * 15 * s * squashX,
    y: isSitting
      ? groundY - 10 * s
      : (baseBodyY + 1 * s) * (1 - stretchBlend) + (groundY - 25 * s) * stretchBlend,
  };

  const chest: Joint2D = {
    x: body.x + f * (13 + 3.5 * stretchBlend) * s * squashX,
    y: isSitting
      ? groundY - 24 * s
      : baseBodyY * (1 - stretchBlend) + (groundY - 10.5 * s) * stretchBlend,
  };

  const lowerSpine: Joint2D = {
    x: pelvis.x + (chest.x - pelvis.x) * 0.33,
    y: pelvis.y + (chest.y - pelvis.y) * 0.33 - 2.5 * s * stretchBlend,
  };

  const midSpine: Joint2D = {
    x: pelvis.x + (chest.x - pelvis.x) * 0.66,
    y: pelvis.y + (chest.y - pelvis.y) * 0.66 + (-1.5 + 4.5 * stretchBlend) * s,
  };

  const neck: Joint2D = {
    x: chest.x + f * (isLoaf ? 4 * s : 6 * s),
    y: chest.y - (isSleeping ? 4 * s : isSitting ? 9 * s : 8 * s),
  };

  // Neck-stabilized head
  const head: Joint2D = {
    x: neck.x + f * (isLoaf ? 3 * s : 4 * s),
    y:
      neck.y -
      (isSleeping ? 2 * s : isLoaf ? 5 * s : isSitting ? 7 * s : 6 * s) +
      breathing * 0.45,
  };

  // Emotional expression mood
  let mood: ExpressionMood = 'calm';
  if (isSleeping) mood = 'sleep';
  else if (memory.alertness > 0.72) mood = 'startled';
  else if (memory.alertness > 0.52) mood = 'alert';
  else if (body.posture === 'loaf' || memory.energy < 0.3) mood = 'drowsy';
  else if ((memory.trust > 0.62 && (body.posture === 'sit' || body.posture === 'idle' || body.posture === 'stretch')) || body.posture === 'roll') mood = 'happy';
  else if (memory.trust > 0.56 && body.posture === 'sit') mood = 'affection';
  else if (body.posture === 'peek' || body.posture === 'crouch') mood = 'curious';

  let eyeOpenness = 1;
  let pupilScale = 1;
  if (mood === 'sleep') eyeOpenness = 0;
  else if (mood === 'drowsy') eyeOpenness = 0.52;
  else if (mood === 'affection') eyeOpenness = 0.65;
  else if (mood === 'startled') {
    eyeOpenness = 1.15;
    pupilScale = 0.65;
  } else if (mood === 'curious') {
    pupilScale = 1.25;
  }
  if (blinkAmount > 0 && mood !== 'sleep') {
    eyeOpenness *= 1 - blinkAmount;
  }

  // Pupil tracking toward cursor
  let pupilOffsetX = f * 0.8 * s;
  let pupilOffsetY = 0;
  if (cursor.isInside && mood !== 'sleep') {
    const dx = cursor.x - head.x;
    const dy = cursor.y - head.y;
    const d = Math.hypot(dx, dy);
    if (d < 450 && d > 1) {
      pupilOffsetX = (dx / d) * 2.3 * s;
      pupilOffsetY = (dy / d) * 1.8 * s;
    }
  }

  // Independent ears
  const earTwitch = Math.sin(time * 4.1) > 0.965 ? 0.22 : 0;
  const alertAngle =
    mood === 'startled' ? -0.24 : mood === 'alert' ? -0.14 : mood === 'drowsy' ? 0.16 : 0.05;
  const earLeftAngle = alertAngle + earTwitch;
  const earRightAngle = alertAngle - Math.sin(time * 2.4) * 0.05;

  // Anti-slide world-space paw placement during stance phase
  const strideAmp = isMoving ? Math.min(15 * s, (speed / 120) * 14 * s) : 0;
  const liftAmp = isMoving ? Math.min(8.5 * s, (speed / 120) * 8 * s) : 0;

  const pawTarget = (restX: number, phaseOffset: number): Joint2D => {
    if (!body.grounded) {
      return { x: restX + f * 5 * s, y: groundY - 6 * s };
    }
    if (isStretching) {
      return { x: restX, y: groundY };
    }
    if (!isMoving) {
      return { x: restX, y: groundY };
    }
    const ph = (stridePhase + phaseOffset) % (Math.PI * 2);
    if (ph < Math.PI) {
      const t = ph / Math.PI;
      return { x: restX + f * (strideAmp * (0.5 - t)), y: groundY };
    }
    const t = (ph - Math.PI) / Math.PI;
    return {
      x: restX + f * (strideAmp * (-0.5 + t)),
      y: groundY - Math.sin(t * Math.PI) * liftAmp,
    };
  };

  // Grooming: lift near front paw toward face rhythmically
  const groomLick = body.posture === 'groom' ? Math.sin(time * 5.2) * 0.5 + 0.5 : 0;

  const frontNearTarget =
    body.posture === 'groom'
      ? { x: head.x + f * 5 * s, y: head.y + (5 - groomLick * 4) * s }
      : isStretching
        ? { x: chest.x + f * (2 + 14 * stretchBlend) * s, y: groundY }
        : pawTarget(chest.x + f * 2 * s, 0);

  const frontFarTarget = isStretching
    ? { x: chest.x + f * (-2 + 12 * stretchBlend) * s, y: groundY }
    : pawTarget(chest.x - f * 2 * s, Math.PI);

  const hindNearTarget = isSitting
    ? { x: pelvis.x + f * 6 * s, y: groundY }
    : pawTarget(pelvis.x - f * 1 * s, Math.PI * 0.55);

  const hindFarTarget = isSitting
    ? { x: pelvis.x + f * 9 * s, y: groundY }
    : pawTarget(pelvis.x + f * 2 * s, Math.PI * 1.55);

  // Sliding scapula approximation
  const scapulaNear: Joint2D = {
    x: chest.x + f * 2 * s,
    y: chest.y + (isMoving ? Math.sin(stridePhase) * 1.5 * s : 0),
  };
  const scapulaFar: Joint2D = {
    x: chest.x - f * 1 * s,
    y: chest.y - (isMoving ? Math.sin(stridePhase) * 1.5 * s : 0),
  };

  const legL1 = 11 * s;
  const legL2 = 11 * s;

  const frontIKNear = solve2BoneIK(
    { x: scapulaNear.x, y: scapulaNear.y + 4 * s },
    frontNearTarget,
    legL1,
    legL2,
    f
  );
  const frontIKFar = solve2BoneIK(
    { x: scapulaFar.x, y: scapulaFar.y + 4 * s },
    frontFarTarget,
    legL1,
    legL2,
    f
  );

  // Digitigrade hind leg: hip -> knee (bends forward) -> hock (backward heel) -> paw
  const hockNearTarget: Joint2D = {
    x: hindNearTarget.x - f * 4.5 * s,
    y: Math.min(hindNearTarget.y - 6.5 * s, pelvis.y + 12 * s),
  };
  const hockFarTarget: Joint2D = {
    x: hindFarTarget.x - f * 4.5 * s,
    y: Math.min(hindFarTarget.y - 6.5 * s, pelvis.y + 12 * s),
  };

  const hindIKNear = solve2BoneIK(
    { x: pelvis.x + f * 1 * s, y: pelvis.y + 2 * s },
    hockNearTarget,
    9.5 * s,
    9.5 * s,
    -f as 1 | -1
  );
  const hindIKFar = solve2BoneIK(
    { x: pelvis.x + f * 3 * s, y: pelvis.y + 2 * s },
    hockFarTarget,
    9.5 * s,
    9.5 * s,
    -f as 1 | -1
  );

  const headTilt =
    body.posture === 'peek'
      ? f * 0.16
      : isRolling
        ? f * 0.35
        : isSleeping
          ? f * 0.18
          : Math.max(-0.12, Math.min(0.12, body.vy * 0.0003 * f));

  return {
    scale: s,
    facing: f,
    pelvis,
    lowerSpine,
    midSpine,
    chest,
    neck,
    head,
    headTilt,
    earLeftAngle,
    earRightAngle,
    mood,
    eyeOpenness,
    pupilScale,
    pupilOffsetX,
    pupilOffsetY,
    frontNear: [scapulaNear, frontIKNear[0], frontIKNear[1], frontIKNear[2]],
    frontFar: [scapulaFar, frontIKFar[0], frontIKFar[1], frontIKFar[2]],
    hindNear: [hindIKNear[0], hindIKNear[1], hindIKNear[2], hindNearTarget],
    hindFar: [hindIKFar[0], hindIKFar[1], hindIKFar[2], hindFarTarget],
    pawsTucked: isLoaf,
    isSleeping,
    isRolling,
    breathing,
  };
}
