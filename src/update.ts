// VOIDSLING II — the simulation step. Thrust, slingshot (with HEAT),
// shards (score + hull repair + HEAT vent), BURST, ORBIT LOCK, rocks,
// flares, and the boss. The interlock lives here: speed costs HEAT,
// shards are the only coolant, and spending shards cuts your cooling.

import { BURST, COMET, HEAT, HULL, ORBIT, SLING, VIEW } from './config';
import type { GameState } from './state';
import { applySlingshot, checkOverheat, clampToView, creepHeat, decayChain } from './planets';
import { burstHitsBoss, damageBoss, updateBoss } from './boss';

export function step(state: GameState, input: { up: boolean; down: boolean; left: boolean; right: boolean }, dt: number): void {
  if (state.gameOver) return;
  state.time += dt;
  state.waveTimer = Math.max(0, state.waveTimer - dt);
  if (state.overheatFlash > 0) state.overheatFlash -= dt;

  const c = state.comet;
  if (input.left) c.angle -= COMET.turnRate * dt;
  if (input.right) c.angle += COMET.turnRate * dt;
  if (input.up) {
    c.vx += Math.cos(c.angle) * COMET.thrust * dt;
    c.vy += Math.sin(c.angle) * COMET.thrust * dt;
  }
  if (input.down) {
    c.vx -= Math.cos(c.angle) * COMET.reverseThrust * dt;
    c.vy -= Math.sin(c.angle) * COMET.reverseThrust * dt;
  }
  // Drag + speed cap.
  const drag = Math.exp(-COMET.drag * dt);
  c.vx *= drag;
  c.vy *= drag;
  const speed = Math.hypot(c.vx, c.vy);
  if (speed > COMET.maxSpeed) {
    c.vx = (c.vx / speed) * COMET.maxSpeed;
    c.vy = (c.vy / speed) * COMET.maxSpeed;
  }
  c.x += c.vx * dt;
  c.y += c.vy * dt;
  if (c.invuln > 0) c.invuln -= dt;

  // Trail (for the renderer's glow).
  c.trail.unshift({ x: c.x, y: c.y, age: 0 });
  if (c.trail.length > 26) c.trail.pop();
  for (const t of c.trail) t.age += dt;

  // The slingshot: speed + chain + HEAT.
  const slung = applySlingshot(state, dt);
  if (slung && state.multiplier < SLING.maxMultiplier) {
    state.multiplier = Math.min(SLING.maxMultiplier, state.multiplier + 1);
    state.maxChain = Math.max(state.maxChain, state.multiplier);
  }
  decayChain(state, dt);
  creepHeat(state, dt);
  checkOverheat(state);
  clampToView(state);

  // Shards: score, hull repair, and the only HEAT vent.
  for (let i = state.shardsOnField.length - 1; i >= 0; i--) {
    const sh = state.shardsOnField[i];
    const d = Math.hypot(c.x - sh.x, c.y - sh.y);
    if (d < 26) {
      state.shardsOnField.splice(i, 1);
      state.shards += 1;
      state.score += 40 * state.multiplier;
      state.hull = Math.min(HULL.max, state.hull + HULL.shardRepair);
      state.heat = Math.max(0, state.heat - HEAT.ventPerShard);
      state.vented += 1;
    }
  }

  // Rocks drift and hurt.
  for (let i = state.rocks.length - 1; i >= 0; i--) {
    const r = state.rocks[i];
    r.x += r.vx * dt;
    r.y += r.vy * dt;
    if (r.x < -40 || r.x > VIEW.width + 40 || r.y < -40 || r.y > VIEW.height + 40) {
      state.rocks.splice(i, 1);
      continue;
    }
    const d = Math.hypot(c.x - r.x, c.y - r.y);
    if (d < r.radius + COMET.radius && c.invuln <= 0) {
      state.rocks.splice(i, 1);
      state.hull = Math.max(0, state.hull - HULL.rockDamage);
      state.multiplier = 1;
      c.invuln = COMET.respawnInvuln;
      if (state.hull <= 0) {
        state.gameOver = true;
        state.deathReason = 'THE VOID KILLS';
      }
    }
  }

  updateBoss(state, dt);
}

/** BURST: spend 10 shards, clear rocks in a radius, crack the Void King. */
export function doBurst(state: GameState): boolean {
  if (state.shards < BURST.cost || state.gameOver) return false;
  state.shards -= BURST.cost;
  const c = state.comet;
  let cleared = 0;
  for (let i = state.rocks.length - 1; i >= 0; i--) {
    const r = state.rocks[i];
    if (Math.hypot(c.x - r.x, c.y - r.y) < BURST.radius) {
      state.rocks.splice(i, 1);
      cleared += 1;
      state.score += BURST.rockScore * state.multiplier;
    }
  }
  if (burstHitsBoss(state, BURST.bossRange)) {
    damageBoss(state, 1);
    state.score += 200 * state.multiplier;
  }
  return cleared > 0 || state.bossSlain;
}

/** ORBIT LOCK: spend 5 shards, hold a safe orbit, harvest 20 next wave. */
export function doOrbitLock(state: GameState): boolean {
  if (state.shards < ORBIT.cost || state.gameOver) return false;
  state.shards -= ORBIT.cost;
  state.comet.invuln = Math.max(state.comet.invuln, ORBIT.duration);
  state.score += ORBIT.harvest * state.multiplier;
  return true;
}
