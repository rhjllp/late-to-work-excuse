// One Line: The Funniest Excuse for Being Late to Work — make.fun entry.
//
// The joke treats the alarm clock as a long-term partner rather than a
// device. "Committed relationship" sets up a domestic scene everyone
// recognises, and then the betrayal lands: the alarm did not fail, it
// chose someone else. That small act of disloyalty is funnier than a
// broken snooze button because it gives the excuse a villain with
// motives, and it lets the speaker sound wounded instead of lazy.
//
// The apology comes first so the line reads as something actually said
// to a manager, and the colon turns the rest into a confession. One
// sentence, under 160 characters, written to /output/entry.txt with
// the gate checked in code and the file verified round-trip, so the
// excuse reaches the judge exactly as delivered at the office door.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "Sorry I'm late: my alarm clock and I are in a committed " +
  "relationship, and this morning it chose to see other people.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (entry.length < 1 || entry.length > 160) {
  throw new Error("Entry must be 1-160 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// One sentence only: the betrayal must land in a single breath, so a
// second full stop would give the manager time to stop believing it.
const stops = entry.split(".").length - 1;
if (stops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
