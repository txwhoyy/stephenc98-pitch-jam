import { mkdirSync, writeFileSync } from "node:fs";

const pitch = `Name — The 04:47 Lost Property Desk
Hook — You run Gambir station's lost-property desk through the last train's rush, reuniting strangers with the one thing they cannot board without.
Core loop — In the first 30 seconds a soaked commuter slides a brass padlock stamped 112 across the counter and you have one look through the ledger's 11,203 entries to find its owner before the next claimant shouts.
Why replay — Every shift draws 12 new items from the ledger's 400-object pool and a different queue of claimants, each with a new story, and one wrong handover breaks the streak — so chasing the perfect shift, all 12 reunited before the 04:47 whistle, keeps pulling you back.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(
  `Wrote /output/entry.txt (${pitch.length} characters, ${pitch.trim().split(/\s+/).length} words)`,
);
