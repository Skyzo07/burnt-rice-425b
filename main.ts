import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1. Off heat onto damp towel; don't stir or scrape. Lid ajar 1 minute to vent burnt steam.
2. Wide spoon, shallow lifts: move only top rice to a clean bowl, leaving a buffer above char.
3. Bread slice on top, cover 5 minutes to absorb smell; remove, fluff grains apart, no water.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
