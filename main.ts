import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line a grandma would send: sweet opening, location-sharing
// surveillance she pretends was an accident, and a bingo-powered
// prayer threat as the punchline.
const line: string =
  "Honey, I 'accidentally' turned on location sharing, so explain the bar at 2 a.m. or bingo will be praying for you.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
