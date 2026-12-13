// One home recipe line: a dish and the trick that makes it taste like home.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mom's chicken soup: squeeze the lemon in off the heat and drop the rind in the pot — that's the exact taste of being called in from the rain.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
