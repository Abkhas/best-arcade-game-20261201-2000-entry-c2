// VOIDSLING II — global tuning, palette, wave names, and the fixed save state
// shared by every screenshot. All numbers on the score sheet are authored here.
//
// The v2 interlock: HEAT. Every slingshot pass cooks the hull — the closer
// the pass, the more HEAT. Shards vent HEAT (4 each) as well as repairing
// hull and scoring. BURST and ORBIT LOCK spend shards, so every spend cuts
// your cooling reserve. The multiplier decays unless you keep chaining
// slingshots, so playing safe bleeds the chain. Two resources trade off:
// HEAT (what the slingshot costs) against SHARDS (what cools and repairs).

export const VIEW = {
  width: 1280,
  height: 720,
} as const;

/** The one save state every screenshot inherits (wave 8, 0:38 left). */
export const SAVE_STATE = {
  wave: 8,
  waveName: 'THE KING RETURNS',
  score: 21480,
  best: 21480,
  runs: 27,
  lives: 2,
  shards: 23,
  hull: 64,
  hullMax: 100,
  heat: 41,
  heatMax: 100,
  multiplier: 12,
  waveTimer: 38,
  waveDuration: 60,
  bossHp: 4,
  bossHpMax: 5,
  maxChain: 12,
} as const;

/** Seven lines that add up, exactly, to 21,480. */
export const SCORE_BREAKDOWN = [
  { label: 'STAR SHARDS', value: 6240 },
  { label: 'SLINGSHOT CHAIN', value: 5180 },
  { label: 'HEAT VENTS', value: 2940 },
  { label: 'WAVE CLEARS', value: 2760 },
  { label: 'ROCK BURSTS', value: 2140 },
  { label: 'BOSS DAMAGE', value: 1320 },
  { label: 'ORBIT HARVESTS', value: 900 },
] as const;

export const WAVE_NAMES = [
  'DRIFT',
  'SHOWER',
  'THE KING',
  'CROSSWIND',
  'ROCK STORM',
  'HEAT WAVE',
  'STARFALL',
  'THE KING RETURNS',
  'DAWN',
] as const;

export const PALETTE = {
  void: '#0a050d',
  ink: '#1a0b16',
  plum: '#3a1332',
  wine: '#6b1d3a',
  rust: '#b8451f',
  ember: '#ff7a2e',
  amber: '#ffb648',
  gold: '#ffd97a',
  cream: '#fff3dd',
  rose: '#ff5c7a',
  pink: '#ffa0bc',
  magenta: '#dd55ff',
  jade: '#7df2cb',
  ice: '#abe4ff',
  coal: '#200f1a',
  heat: '#ff4d2e',
  cool: '#5ce8ff',
} as const;

export const FONTS = {
  display: 'Georgia, "Palatino Linotype", "Book Antiqua", serif',
  ui: '"Trebuchet MS", "Segoe UI", Tahoma, sans-serif',
  mono: '"Lucida Console", "Courier New", monospace',
} as const;

export const COMET = {
  radius: 9,
  turnRate: 3.55, // rad / s
  thrust: 332, // px / s^2
  drag: 0.36, // per second
  maxSpeed: 760,
  reverseThrust: 150,
  respawnInvuln: 2.4,
} as const;

export const SLING = {
  bandStart: 1.06, // × planet radius — touching below the band is fatal
  bandOuter: 1.78,
  speedGain: 430, // extra px/s at the razor edge of the ring
  baseScore: 90,
  chainLife: 5.4,
  maxMultiplier: 16,
} as const;

/** HEAT: the slingshot's price. Closer pass = more heat. Shards vent it. */
export const HEAT = {
  max: 100,
  /** Heat added per slingshot pass, scaled by closeness (razor edge = most). */
  passMin: 6,
  passMax: 17,
  /** Passive heat creep per second once the waves turn hostile (wave 6+). */
  creep: 1.6,
  /** Heat vented per shard eaten. */
  ventPerShard: 4,
  /** Overheat: multiplier resets, hull takes this damage, heat falls to this. */
  overheatDamage: 15,
  overheatReset: 40,
  /** Above this heat the hull warning flashes and the comet trails smoke. */
  warning: 70,
} as const;

export const BURST = {
  cost: 10,
  radius: 210,
  rockScore: 60,
  bossRange: 300,
} as const;

export const ORBIT = {
  cost: 5,
  duration: 2.4,
  harvest: 20,
  range: 340,
} as const;

export const HULL = {
  rockDamage: 24,
  flareDamage: 40,
  bossScrape: 18,
  shardRepair: 0.7,
  max: 100,
} as const;

export const FIXED_SEED = 0x51ed_2148;
