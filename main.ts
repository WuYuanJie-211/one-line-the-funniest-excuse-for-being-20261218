import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Funniest excuse for being late to work.
// The delay is stated up front with a concrete number, then the
// cause turns out to be a wild turkey fighting its own reflection
// in the bumper. The comedy is that the narrator was not careless
// or stuck in traffic; a territorial bird treated the car as a
// rival and would not stand down, so leaving meant waiting out
// a fight the turkey was having with itself.
const entry =
  "Stuck in my driveway for 25 minutes because a wild turkey " +
  "picked a fight with its own reflection in my bumper.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1..140`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (entry.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!/[.!?]$/.test(entry)) {
  throw new Error("entry must end with terminal punctuation");
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("entry read-back mismatch");
}
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
