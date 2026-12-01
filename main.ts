// The Useless Invention Pitch Tank — make.fun bounty entry.
// Writes one line (a deadpan pitch for a completely useless everyday
// invention) to /output/entry.txt. No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// Entry contract: exactly one line, 1–200 characters, a named made-up
// object doing an ordinary job worse than nothing, spoken to an investor.
const MAX_LENGTH = 200;
const OUTPUT_PATH = "/output/entry.txt";

const PITCH =
  "Investors, meet the SockSorter 3000: it sorts your socks in 45 minutes by unpairing them first, then holds a vote on each match — democracy, but for laundry. Only $89.";

// Fail loudly instead of silently writing an invalid entry.
if (PITCH.length === 0 || PITCH.length > MAX_LENGTH) {
  throw new Error(
    `Pitch must be 1–${MAX_LENGTH} characters, got ${PITCH.length}.`,
  );
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("Pitch must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH + "\n", "utf8");
console.log(`Wrote ${PITCH.length} characters to ${OUTPUT_PATH}`);
