import { mkdirSync, writeFileSync } from "node:fs";

// Rescue logic: vent acrid steam without stirring char upward, lift only
// the clean top layer leaving a buffer above the scorched base, then let a
// bread slice absorb residual burnt smell — no water, so grains stay fluffy.
const entry = `1. Off heat onto damp towel; don't stir or scrape. Lid ajar 1 minute to vent burnt steam.
2. Wide spoon, shallow lifts: move only top rice to a clean bowl, leaving a buffer above char.
3. Bread slice on top, cover 5 minutes to absorb smell; remove, fluff grains apart, no water.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
