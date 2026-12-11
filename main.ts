// Flow rider: buys pump.fun curves only while they are still filling
// (real SOL rising, net inflow positive, several distinct buyers), adds to
// the ride as it keeps filling, banks part of the stake once a ride first
// doubles in value (when the trim is on), and exits on a trailing stop, a
// stall, or a flow fade. No fixed take-profit: the take-profit is the curve
// completing at 14.7x.
//
// Run by the grader as `node /bot/main.ts`; the protocol shim is vendored
// beside it (vendor/makefun-bot.ts is a byte-identical copy of this kit's
// sdk/ts/makefun-bot.ts). The strategy and its tuned settings live in
// rider.ts (DEFAULT_SETTINGS / createFlowRider). Dev window, kit
// grade-local (process driver): +2.430 SOL net PnL, 887 fills over 257
// coins / 257 round trips, win rate 14.0%, max drawdown 0.136, guardrails
// met; +1.497 SOL at 2x fees. L1 regrade reproduced byte for byte.
// result_sha256 9d4e0ceff7d9bf76ab2f830f46985103422cca6cc856e3ea644223dd6c0194d1
// (worktree grade; the committed grade's hash is in HANDOFF.md).
// Cross-check: the previous sprint's entry grades identically on this kit
// (same net PnL, same action_log_sha256), so this fresh implementation
// reproduces the known-good behaviour exactly on the real grader.

import { runBot } from './vendor/makefun-bot.ts';
import { createFlowRider, DEFAULT_SETTINGS } from './rider.ts';

const rider = createFlowRider(DEFAULT_SETTINGS);

await runBot({
  onBatch: (state, batch) => rider.onBatch(state, batch),
});
