// Name the Robot Band — make.fun entry.
// Writes one line naming a robot band and its hit song to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "The 404s",
  "their hit single 'Love Not Found' has been buffering since 2019",
];

const LINE = `${parts.join(" — ")}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
