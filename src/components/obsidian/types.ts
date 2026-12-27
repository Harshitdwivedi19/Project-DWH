export type ActionIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const ACTION_NAMES = [
  'Explore',
  'Steal toy',
  'Chase cursor',
  'Jump',
  'Seek affection',
  'Rest',
  'Retreat',
  'Balance',
] as const;

export type PostureState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'crouch'
  | 'jump'
  | 'airborne'
  | 'land'
  | 'sit'
  | 'groom'
  | 'stretch'
  | 'loaf'
  | 'sleep'
  | 'roll'
  | 'peek';

export type ExpressionMood =
  | 'calm'
  | 'curious'
  | 'alert'
  | 'drowsy'
  | 'sleep'
  | 'happy'
  | 'affection'
  | 'startled';

export interface PolicyModel {
  version: string;
  features: string[];
  actions: string[];
  architecture: [number, number, number];
  weights: [number[][], number[], number[][], number[]];
  parameter_count: number;
}

export interface Surface {
  id: string;
  kind: 'floor' | 'header' | 'section' | 'card' | 'illustration' | 'accordion' | 'divider' | 'footer';
  left: number;
  right: number;
  y: number; // document-relative Y of top edge
  width: number;
  height: number;
  isEdgeRisky: boolean;
}

export interface NavEdge {
  toId: string;
  type: 'walk' | 'jump';
  takeoffX: number;
  landX: number;
  cost: number;
}

export interface CursorState {
  x: number; // viewport X
  y: number; // document Y
  clientY: number;
  speed: number; // normalized 0..1
  vx: number;
  vy: number;
  isInside: boolean;
  stillTime: number;
  gentleStreak: number;
  lastMoveTime: number;
}

export interface ToyEntity {
  id: string;
  kind: string;
  element: HTMLElement | SVGElement;
  originX: number; // document X
  originY: number; // document Y
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  state: 'docked' | 'free' | 'carried' | 'returning';
  playTimer: number;
}

export interface PersonalityMemory {
  energy: number;
  trust: number;
  curiosity: number;
  confidence: number;
  playfulness: number;
  alertness: number;
  recentActions: ActionIndex[];
  familiarSurfaces: Record<string, number>;
  toyAffinity: Record<string, number>;
  actionCooldowns: Record<number, number>;
}

export interface CatPhysicsBody {
  x: number; // center X in viewport coords
  y: number; // feet Y in document coords
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  grounded: boolean;
  surfaceId: string | null;
  posture: PostureState;
  postureTimer: number;
  squash: number; // vertical compression factor (-0.25..0.25)
  squashVel: number;
  slipTimer: number;
  jumpPhase: 'none' | 'anticipate' | 'airborne' | 'recover';
  jumpTargetX: number;
  jumpTargetY: number;
  jumpTargetSurfaceId: string | null;
  tailNodes: Array<{ x: number; y: number; vx: number; vy: number }>;
}
