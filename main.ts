// SOL Tomorrow: The Sharpest One-Line Call entry.
//
// Writes one sentence to entry.txt in MAKEFUN_OUTPUT_DIR (default
// "/output"): an exact SOL/USD call for tomorrow, Dec 11, 2026, plus
// the single catalyst behind it and an exact invalidation level.
//
// The call is anchored to the live SOL price fetched at build time:
// $61.89 (CoinGecko SOL/USD, 2026-12-10 06:05 WITA). The target
// $67.50 is +9.06% from that anchor — a one-day short-squeeze move,
// not a drift — and the invalidation $58.80 is -4.99%.
//
// Catalyst: US CPI releases 2026-12-10 21:30 WITA, hours after the
// FOMC's hawkish 25bp hike to 4.00-4.25% (03:00 WITA, Warsh presser).
// Consensus is tame (headline m/m -0.1% to 0.0%, core 0.2%), so an
// inline print reads as relief: the hike is already priced, the
// crowded post-FOMC perp shorts are the forced buyers, and their
// covering is what carries SOL to the target by tomorrow.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// One sentence, 147 characters: exact target, exact day, one dated
// catalyst, the mechanism (who buys and why), and an invalidation.
const line =
  "SOL, $61.89 now, hits $67.50 tomorrow, Dec 11, as tonight's inline US CPI relief forces crowded post-FOMC perp shorts to cover; wrong below $58.80.";

function main(): void {
  const text = line.trim();
  // Gate: UTF-8 text of 1 to 160 characters, one sentence.
  if (text.length === 0 || text.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // Completeness guard: the call must carry its exact target, its
  // exact day, and its invalidation, or it is not a complete call.
  for (const required of ["$67.50", "Dec 11", "$58.80"]) {
    if (!text.includes(required)) {
      throw new Error(`line must include ${required}`);
    }
  }
  if (!text.endsWith(".")) {
    throw new Error("line must be one sentence ending in a period");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
}

main();
