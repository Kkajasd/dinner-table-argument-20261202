// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one unpopular food opinion to /output/entry.txt (UTF-8, 1-180 chars,
// single sentence). Node 22, stdlib only, no network. Deterministic: the same
// bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: the opinion attacks a beloved dinner-table condiment with a
// class metaphor — ranch as mayonnaise that went up in the world and came
// back looking down on everyone. The turn ("finishing school ... came back
// smug") is the joke; the target is universal enough that anyone who has
// sat at a table with a bottle of ranch has a stake in it.
const ENTRY =
  "Ranch dressing is just mayonnaise that went to finishing school and came back smug.";

// Gate check, mirroring the competition rules: 1-180 characters, a single
// sentence, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} characters; must be 1-180`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
const words = ENTRY.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry is ${words} words; must be about 25 max`);
}
if ((ENTRY.match(/\./g) || []).length !== 1) {
  throw new Error("entry must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
