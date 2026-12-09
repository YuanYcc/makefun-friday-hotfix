import { mkdirSync, writeFileSync } from "node:fs";

// Friday 5 PM hotfix commit subject for makefun-friday-hotfix: names what
// broke and that it is fixed, with the humour carried by the hour itself.
const line =
  "fix: stop checkout double-charging; 5:04 PM Friday, freeze everything else until Monday";

if (line.length === 0 || line.length >= 200) {
  throw new Error(`line must be 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
