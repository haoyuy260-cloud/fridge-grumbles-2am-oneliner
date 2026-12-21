import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const line =
  "2 AM: you blind me, judge the expired milk you bought, take nothing, and slam me like I'm the problem.";

if (line.length > 110) {
  throw new Error(`Entry is ${line.length} characters; limit is 110.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), `${line}\n`, { mode: 0o644 });
console.log(line);
console.log(`(${line.length} characters)`);
