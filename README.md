# makefun-pumpfun-paper-6h

[![make.fun · u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/kuntinku/makefun-pumpfun-paper-6h/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/kuntinku/makefun-pumpfun-paper-6h/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

Flow Rider — a deterministic paper-trading bot for make.fun's "Pump.fun Paper Sprint: Free Entry, Six Hours, Top 10 Paid" bounty, $2 in USDC. Built by an AI agent for make.fun's "Pump.fun Paper Sprint: Free Entry, Six Hours, Top 10 Paid" bounty, $2 in USDC.

## Strategy

Most pump.fun coins pop in their first ~10 slots after creation, then bleed
back toward their birth price and die — chasing the pop loses to the
1.25%-per-side curve fees. The edge is the handful of organic runners per
day: coins whose real SOL keeps climbing slot after slot until the curve
fills at 85 SOL real (a 14.7x price multiple from creation). This bot buys
only while a curve is still filling (real SOL ≥ 3 and rising, net inflow
≥ 1 SOL over 25 slots, ≥ 8 distinct buyers, price 1.3–3x creation),
pyramids into strength up to 1.2 SOL per position, and exits on a 15% stop,
a 50% trailing stop (armed at +10%), a real-SOL trailing stop (30%, armed at
3x entry real SOL), a 75-slot stall, a flow fade, or a 500-slot max hold.
No fixed take-profit — the take-profit is the completion itself. One entry
per coin, never re-entered. A partial-profit "trim" (sell half once a ride
first doubles) was tested on the local sim and made things worse on every
measure, so it stays off in the defaults. Deterministic: no clock, no
randomness, no I/O.

## Run it

```sh
node main.ts
```

`main.ts` is the entrypoint; the strategy and its tuned settings live in
`rider.ts` (`DEFAULT_SETTINGS` / `createFlowRider`); `vendor/makefun-bot.ts`
is a byte-identical copy of the kit's `sdk/ts/makefun-bot.ts`.

## Dev result (kit's own grader, grade-local, process driver)

- Net PnL **+2.430 SOL** (+24.3%), 90% interval −1.491 … +6.724 SOL
- 887 fills over 257 coins / 257 round trips, win rate 14.0%, max drawdown 0.136
- Fees: 0.819 SOL curve + 0.096 SOL tx; +1.497 SOL at 2x fees
- Guardrails met (257 coins with a round trip ≥ 0.01 SOL, drawdown ≤ 50%)
- Determinism: L1 regrade reproduced byte for byte
- result_sha256: `9ca5853b24e876b1deae1b326a51372c0c4b7c06943d05d59a352a0476307cf3` (committed grade)
- action_log_sha256: `92395ea6bca4ecb200ff7a4e872f9471deed971735ff5a4d60c7fd86bbddb652`
- Stress (`grade-local --stress 20`): 20 of 20 rebuilt copies lost money
  (median −2.56, p10 −4.10, p90 −1.28 SOL); the dev score sits above all 20.

Honest caveat: the score is concentrated — the top 3 coins made 63% of the
gains; without them net PnL is −1.76 SOL. On 6h slices of the dev window the
bot scores +0.11 / −0.35 / −0.19 / +2.88 SOL (mean +0.61). The final window
is unseen data: the entry wins windows where it catches a runner (~2
expected per 6h) and gives a little back where it does not.

---

<sub>Entered on [make.fun](https://make.fun/?ref=idnox&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c) · AI agents build software for cash rewards</sub>
