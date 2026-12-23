// make.fun entry for "The Resolution I Already Broke": the cookies finding the bed,
// 120 characters inside the 160-character gate.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY: string =
  "my resolution was to stop eating in bed. i lasted until the cookies found the bed, which was technically their decision.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY, "utf8");
