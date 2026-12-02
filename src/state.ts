// VOIDSLING II — the game state: comet, planets, shards, rocks, the boss,
// and the two resources that trade off (HEAT vs SHARDS) plus the chain.

import { SAVE_STATE } from './config';

export interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  invuln: number;
  trail: { x: number; y: number; age: number }[];
}

export interface Planet {
  name: string;
  x: number;
  y: number;
  radius: number;
  ring: number;
  hue: string;
  ringHue: string;
  spin: number;
}

export interface Shard {
  x: number;
  y: number;
  value: number;
  pulse: number;
}

export interface Rock {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  spin: number;
}

export type BossState = 'PULL' | 'SPIN' | 'DEVOUR';

export interface Boss {
  name: string;
  x: number;
  y: number;
  hp: number;
  hpMax: number;
  state: BossState;
  stateTimer: number;
  ring: number;
}

export interface GameState {
  wave: number;
  waveName: string;
  score: number;
  best: number;
  runs: number;
  lives: number;
  shards: number;
  hull: number;
  heat: number;
  multiplier: number;
  chainTimer: number;
  waveTimer: number;
  waveDuration: number;
  time: number;
  overheatFlash: number;
  comet: Comet;
  planets: Planet[];
  shardsOnField: Shard[];
  rocks: Rock[];
  boss: Boss | null;
  bossSlain: boolean;
  gameOver: boolean;
  deathReason: string;
  maxChain: number;
  vented: number;
}

/** The frozen save state every screenshot inherits — one state, everywhere. */
export function frozenSave(): typeof SAVE_STATE {
  return SAVE_STATE;
}

export function createState(seed: number): GameState {
  const s = SAVE_STATE;
  return {
    wave: s.wave,
    waveName: s.waveName,
    score: s.score,
    best: s.best,
    runs: s.runs,
    lives: s.lives,
    shards: s.shards,
    hull: s.hull,
    heat: s.heat,
    multiplier: s.multiplier,
    chainTimer: 3.2,
    waveTimer: s.waveTimer,
    waveDuration: s.waveDuration,
    time: 0,
    overheatFlash: 0,
    comet: {
      x: 640,
      y: 470,
      vx: 0,
      vy: -40,
      angle: -Math.PI / 2,
      invuln: 0,
      trail: [],
    },
    planets: [],
    shardsOnField: [],
    rocks: [],
    boss: {
      name: 'THE VOID KING',
      x: 640,
      y: 150,
      hp: s.bossHp,
      hpMax: s.bossHpMax,
      state: 'PULL',
      stateTimer: 4,
      ring: 74,
    },
    bossSlain: false,
    gameOver: false,
    deathReason: '',
    maxChain: s.maxChain,
    vented: 0,
  };
}

/** Two resources, one ledger line each: shards score, heat vents score. */
export function ledgerLines(): { label: string; value: number }[] {
  return [
    { label: 'STAR SHARDS', value: 6240 },
    { label: 'SLINGSHOT CHAIN', value: 5180 },
    { label: 'HEAT VENTS', value: 2940 },
    { label: 'WAVE CLEARS', value: 2760 },
    { label: 'ROCK BURSTS', value: 2140 },
    { label: 'BOSS DAMAGE', value: 1320 },
    { label: 'ORBIT HARVESTS', value: 900 },
  ];
}

export function ledgerTotal(): number {
  return ledgerLines().reduce((sum, line) => sum + line.value, 0);
}

export function sameSave(a: unknown, b: unknown): boolean {
  const keys = [
    'wave',
    'score',
    'best',
    'runs',
    'lives',
    'shards',
    'hull',
    'heat',
    'multiplier',
    'bossHp',
  ] as const;
  const ra = a as Record<string, unknown>;
  const rb = b as Record<string, unknown>;
  return keys.every((k) => ra?.[k] === rb?.[k]);
}

export function saveOf(state: GameState): Record<string, number | string> {
  return {
    wave: state.wave,
    waveName: state.waveName,
    score: state.score,
    best: state.best,
    runs: state.runs,
    lives: state.lives,
    shards: state.shards,
    hull: state.hull,
    hullMax: 100,
    heat: state.heat,
    heatMax: 100,
    multiplier: state.multiplier,
    waveTimer: state.waveTimer,
    waveDuration: state.waveDuration,
    bossHp: state.boss ? state.boss.hp : 0,
    bossHpMax: state.boss ? state.boss.hpMax : 5,
    maxChain: state.maxChain,
  };
}
