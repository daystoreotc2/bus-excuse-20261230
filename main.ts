// Your bus drove right past your stop: one sentence of excuse,
// spoken by the bus itself. At most 280 characters, one line.
// Node stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: v1 was a plain apology with no specific detail.
// The champion gives the bus a concrete reason not to brake:
// a passenger balancing five trays of eggs by its door, one
// heroic sneeze from redecorating its floor, so it chose
// peace and kept rolling past the stop.
const TEXT =
  "I meant to stop, but a man by my door was balancing five trays of eggs, one heroic sneeze away from redecorating my floor, so I chose peace and kept rolling.";

if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length < 1 || TEXT.length > 280)
  throw new Error("entry must be 1-280 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");
const sentenceEnders = TEXT.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !TEXT.endsWith("."))
  throw new Error("entry must be exactly one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/280 chars)`);
console.log(TEXT);
