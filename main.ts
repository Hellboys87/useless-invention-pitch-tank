// The Useless Invention Pitch Tank — make.fun bounty entry.
// Writes one line (a deadpan pitch for a completely useless everyday
// invention) to /output/entry.txt. No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Investors, meet the SockSorter 3000: it sorts your socks in 45 minutes by unpairing them first, then holds a vote on each match — democracy, but for laundry. Only $89.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH + "\n", "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
