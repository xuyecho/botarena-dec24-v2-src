// BotArena v2 entrypoint (Node 22, standard library only).
// Hands in game/ + screenshots/ and writes dossier.json with make.fun's
// vendored buildDossier, unchanged. Before that, an authored exhibition
// ladder runs the real duel engine headlessly: all 8 bots duel the champion
// seed set, proving determinism (same seed -> same log hash, twice) and
// printing the ladder the screenshots' league is built from.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
// @ts-ignore plain JS engine shared with the browser app
import { runDuel } from './game/src/engine.js';
// @ts-ignore
import { BOTS, botById } from './game/src/bots.js';
// @ts-ignore
import { runLeague, compareVersions } from './game/src/league-and-compare.js';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// ---- authored exhibition ladder (deterministic, offline, no network) ----
const EXHIBITION_SEED = 20261224;
const featured = runDuel(EXHIBITION_SEED, botById('undercutter'), botById('margin-hunter'));
const featuredAgain = runDuel(EXHIBITION_SEED, botById('undercutter'), botById('margin-hunter'));
if (featured.logHash !== featuredAgain.logHash) {
  throw new Error('determinism broken: same seed gave a different log hash');
}
const league = runLeague();
const compare = compareVersions('undercutter', 'undercutter-v1');
console.log(
  `BotArena: ${BOTS.length} bots, ${league.duels.length} league duels, ` +
  `champion ${league.leaderboard[0].name} ${league.leaderboard[0].version} ` +
  `(${league.leaderboard[0].wins}W, profit ${league.leaderboard[0].profit}); ` +
  `featured seed ${EXHIBITION_SEED} log hash ${featured.logHash}; ` +
  `Undercutter v2 vs v1 delta profit ${compare.deltaProfit >= 0 ? '+' : ''}${compare.deltaProfit}`,
);

// ---- hand in game/ + screenshots/ + dossier.json ----
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
console.log('dossier.json written');
