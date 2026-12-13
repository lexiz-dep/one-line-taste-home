// One home recipe line: a dish and the trick that makes it taste like home.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma's rendang: toast the coconut until it smells like a warning, then stir like you're apologizing to it.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
