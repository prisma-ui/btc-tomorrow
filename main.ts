// BTC Tomorrow: Sharpest Price Call Wins — a one to two sentence BTC
// call for tomorrow: direction, key catalyst, exact invalidation level.
//
// The call is written on 2026-12-08, with BTC around $47,150 after a
// ~21% weekly selloff on quantum-cryptography fears. The sharpest call
// takes the other side of the fear with a real, reported catalyst: a
// consortium including BlackRock, Coinbase and Fidelity backing
// post-quantum signature research steadies the tape, so BTC reclaims
// $49,000 tomorrow — above its $48,750 24-hour high — and the call is
// dead on a daily close below $46,000, near today's low. Direction,
// target with its reason, catalyst and an exact invalidation price,
// in one sentence. Hedged and vague calls lose to the sharpest one;
// this one names its price for being wrong.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC reclaims $49,000 tomorrow — above its $48,750 high — as BlackRock, Coinbase and Fidelity backing post-quantum signatures steadies the tape; dead on a daily close below $46,000.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 400 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 400) {
  throw new Error(`btc line is ${LINE.length} characters, outside the 1-400 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
