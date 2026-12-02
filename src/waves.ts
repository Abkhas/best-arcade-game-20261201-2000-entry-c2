// VOIDSLING II — the nine named waves. Wave 6 is HEAT WAVE, the new
// mechanic's home: the field itself cooks and the shard economy matters
// most. Wave 8, THE KING RETURNS, is the frozen save state.

import { WAVE_NAMES } from './config';

export interface WaveDef {
  name: string;
  rocks: number;
  shards: number;
  flares: number;
  boss: boolean;
  heatCreep: boolean;
}

export function waveDef(wave: number): WaveDef {
  const name = WAVE_NAMES[(wave - 1) % WAVE_NAMES.length];
  return {
    name,
    rocks: Math.min(4 + wave * 2, 22),
    shards: Math.min(10 + wave * 3, 34),
    flares: wave >= 4 ? Math.min(wave - 2, 5) : 0,
    boss: wave === 3 || wave === 8,
    heatCreep: wave >= 6,
  };
}

export function allWaveNames(): readonly string[] {
  return WAVE_NAMES;
}

/** The three between-wave upgrade choices. Each one answers a different
 * pressure: heat, burst economy, or slingshot efficiency. */
export function upgradeChoices(): { label: string; detail: string }[] {
  return [
    {
      label: 'VENT HEAT FASTER',
      detail: 'Shards vent +2 HEAT each — cool down twice as fast.',
    },
    {
      label: '+1 BURST CHARGE',
      detail: 'Carry one more BURST. Costs 10 shards each, as ever.',
    },
    {
      label: 'COOLER SLINGSHOT',
      detail: 'Slingshot passes run 30% cooler — fly closer, longer.',
    },
  ];
}
