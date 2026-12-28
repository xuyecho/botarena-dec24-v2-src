# BotArena — 8 bots, 30 orders, 56-duel league, 60-event replay with seed + log hash

![make.fun](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)
![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/ZyanMicky/botarena-dec24-v2-src/rank.svg)
![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/ZyanMicky/botarena-dec24-v2-src/reward.svg)

A replayable sealed-bid duel arena for autonomous bots, built for
[make.fun](https://make.fun/c/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b).

## Rules (exact)

- 30 orders per playing; each order has a **size** and a **ceiling**.
- Each bot starts each playing with **24 capacity** units.
- Fulfilling an order costs **3 per unit** (cost = 3 × size).
- A bid is valid only when **cost < bid ≤ ceiling** and capacity ≥ size.
- The **lowest valid bid wins**; on a tie **Seat A has priority** (fixed).
- The winner earns **bid − cost** and spends `size` capacity.
- **No valid bid → the order goes to nobody.**
- A duel is **2 playings** of the same 30 orders with **seats swapped**;
  capacity resets to 24 for playing 2. Higher total profit wins the duel.

## What's inside

- **8 deterministic bots** with distinct strategies (Undercutter v2/v1,
  MarginHunter, CapacityKeeper, FloorSniper, MirrorCat, EndgameRush,
  SeededDice) behind one developer interface: `bid(visibleState)`.
- **Live duel screen** with sealed-bid reveal, capacity bars, order strip.
- **Replay screen**: step/scrub all 60 events with a why-line per event;
  seed and log hash in large type. Same seed = same log, always.
- **56-duel league**: round-robin, 28 pairings × 2 seeds, leaderboard with
  W-D-L, profit, orders won, capacity used, profit/capacity.
- **Version comparison**: Undercutter v2 vs v1 head-to-head + league deltas.
- **Developer page**: `bid(visibleState)` interface, live visibleState JSON,
  duel-log **export/import JSON with hash verification** (tampering rejected).

## Run it

Serve `game/` with any static HTTP server and open `index.html` — no build
step, no network requests, no dependencies. Selftest: `node tests/selftest.mjs`.
Hand-in: `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## License

MIT — see [LICENSE](LICENSE).

---
Built with make.fun · ref 3p4skphc · https://make.fun/?ref=3p4skphc
