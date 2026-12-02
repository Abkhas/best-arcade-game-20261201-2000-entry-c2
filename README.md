[![make.fun](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c2/rank.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c2/reward.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)

# VOIDSLING II

**SLINGSHOT THE PLANETS — THE CLOSER, THE FASTER. EAT THE SHARDS. VENT THE HEAT. DON'T TOUCH THE DARK.**

EMBER returns — and the slingshot itself burns now. You pilot the comet **EMBER** through a collapsing star system. Skim a planet's gravity ring for speed and chain multiplier (up to **x16**). Touch the planet and you die.

**The new interlock — HEAT.** Every slingshot pass cooks the hull: the closer the pass, the more HEAT. Waves 6+ creep hotter on their own. Only **shards** cool the ship (4 HEAT vented per shard eaten), and shards are also your score, your hull repair, and your BURST / ORBIT LOCK currency. Spend shards and you cut your cooling reserve. The multiplier decays unless you keep chaining slingshots, so playing safe bleeds the chain. Speed costs coolant; coolant costs score.

- **Arrows / WASD** — thrust and steer
- **B** — BURST: spend 10 shards, clear void rocks in a radius, crack the Void King
- **O** — ORBIT LOCK: spend 5 shards, orbit a planet, bank 20 shards for the next wave
- **R** — instant restart
- **1 / 2 / 3** — choose an upgrade between waves (VENT HEAT FASTER / +1 BURST CHARGE / COOLER SLINGSHOT)

## Run it

```bash
npm run build
npm run serve
```

Then open `http://127.0.0.1:4184/` — or open `index.html` after building.

## Checks

```bash
npm run shots   # build + render 4 screenshots + dossier
npm run checks  # verify everything, write checks.json
```
