# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/prisma-ui/btc-tomorrow/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/prisma-ui/btc-tomorrow/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

An entry for the make.fun [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) bounty.

`main.ts` (Node 22, stdlib only) writes tomorrow's BTC call — direction, key catalyst, exact invalidation level — to `/output/entry.txt`:

> BTC reclaims $49,000 tomorrow — above its $48,750 high — as BlackRock, Coinbase and Fidelity backing post-quantum signatures steadies the tape; dead on a daily close below $46,000.

Written 2026-12-08 with BTC around $47,150 after a ~21% weekly selloff on quantum-cryptography fears. The call takes the other side of the fear: a reported consortium backing post-quantum signatures steadies it, so BTC reclaims $49,000 — above its $48,750 24-hour high — and the call names its exact price for being wrong: a daily close below $46,000. A length guard in the program fails loudly instead of shipping an entry outside the 1–400 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
