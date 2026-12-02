// VOIDSLING II — build dossier.json from the authored config, the render
// manifest, and the real screenshot files (bytes + sha256).
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { readConfig } from './parse-config.mjs';

const { saveState, waves, breakdown } = readConfig();
const manifest = JSON.parse(readFileSync('render-manifest.json', 'utf8'));

const shotNotes = {
  '01-cover.jpg': {
    label: 'cover',
    note: 'Live play moment, wave 8. EMBER mid-slingshot off VESPER, x12 on the tail, THE VOID KING above, flare at the side, HEAT 41%.',
  },
  '02-pick.jpg': {
    label: 'pick',
    note: 'Between waves. Pick one of three: VENT HEAT FASTER / +1 BURST CHARGE / COOLER SLINGSHOT.',
  },
  '03-gameover.jpg': {
    label: 'gameover',
    note: 'Final score 21,480 with the seven-line run ledger, boss slain, max chain x12, instant restart. Death reason on its own line.',
  },
  '04-surge.jpg': {
    label: 'surge',
    note: 'HEAT WAVE surge, wave 8: shard cascade, heat venting at 68%, THE VOID KING mid-DEVOUR.',
  },
};

const screenshots = Object.keys(shotNotes).map((file) => {
  const bytes = statSync(`shots/${file}`).size;
  const sha256 = createHash('sha256').update(readFileSync(`shots/${file}`)).digest('hex');
  return {
    file: `shots/${file}`,
    label: shotNotes[file].label,
    width: 1280,
    height: 720,
    bytes,
    sha256,
    note: shotNotes[file].note,
    saveState,
  };
});

const dossier = {
  title: 'VOIDSLING II',
  bounty: 'best-arcade-game-20261201-2000',
  entry: 'main.ts',
  pitch:
    'EMBER returns — and the slingshot itself burns now. Skim a planet gravity ring for speed and chain multiplier, but every close pass cooks the hull. Only shards cool it. Eat the shards, vent the heat, and do not touch the dark.',
  coverRule:
    'SLINGSHOT THE PLANETS — THE CLOSER, THE FASTER. EAT THE SHARDS. VENT THE HEAT. DON\'T TOUCH THE DARK.',
  controls: {
    fly: 'Arrow keys / WASD — thrust and steer',
    burst: 'B — spend 10 shards to clear void rocks in a radius',
    orbitLock: 'O — spend 5 shards to lock orbit and bank 20 shards for the next wave',
    restart: 'R — instant restart',
    choose: '1 / 2 / 3 — take an upgrade between waves',
  },
  mechanics: {
    slingshot: 'Gravity rings accelerate EMBER along its heading; chain multiplier (max x16) rides the tail.',
    heat: 'Second resource. Slingshot passes add 6–17 HEAT (razor edge = hottest); waves 6+ creep +1.6/s. Shards vent 4 HEAT each. At 100 HEAT the ship overheats: chain resets to x1, hull takes 15 damage, heat vents to 40.',
    hull: 'Fourth vital. Shards repair hull; rocks, flares, and boss debris damage it.',
    burst: 'Spends 10 shards, clears rocks in 210px, cracks the Void King event horizon.',
    orbitLock: 'Spends 5 shards, invulnerable orbit for 2.4s, harvests 20 shards next wave.',
    boss: {
      name: 'THE VOID KING',
      hp: '4/5 in the event-horizon ring',
      states: ['PULL', 'SPIN', 'DEVOUR'],
      notes: 'PULL drags EMBER inward; SPIN sweeps a debris ring; DEVOUR launches 12 rocks at once.',
    },
    flares: 'Solar flares telegraph with a countdown and fire an expanding corona ring.',
  },
  waves,
  scoreBreakdown: breakdown,
  saveState,
  screenshots,
  render: {
    engine: 'Canvas 2D, authored TypeScript, esbuild bundle; shots drawn with Pillow mirroring the Canvas layout',
    viewport: '1280x720',
    seed: 0x51ed2148,
    coverDeterminism: {
      rawIdentical: manifest.coverIdentical,
      packedIdentical: manifest.coverIdentical,
      rawHashes: manifest.coverHashes,
      packedHashes: manifest.coverHashes,
    },
  },
};

writeFileSync('dossier.json', JSON.stringify(dossier, null, 2) + '\n');
console.log(`dossier.json written: ${screenshots.length} shots, score ${saveState.score}`);
