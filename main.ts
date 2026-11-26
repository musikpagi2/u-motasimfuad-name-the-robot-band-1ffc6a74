// Name the Robot Band — make.fun entry.
// Writes one line naming a robot band and its hit song to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const bandName = "The 404s";
const hitSong = "'Love Not Found'";
const hook = "has been buffering since 2019";

const LINE = `${bandName} — their hit single ${hitSong} ${hook}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
