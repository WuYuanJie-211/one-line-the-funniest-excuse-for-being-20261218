import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Funniest excuse for being late to work.
// The excuse has to be sendable to a real boss, so it opens with a
// plain apology and a concrete delay, then owns the mistake: the
// narrator grabbed a left shoe from two different pairs and walked
// all the way to the elevator without noticing. The reveal lands
// when the elevator doors open — the most public possible moment
// to look down — which is why the delay is 20 minutes, not two:
// that is the walk back home to swap one shoe and return.
const entry =
  "Sorry I'm 20 minutes late — I put on two different left shoes " +
  "and only noticed when the elevator doors opened.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1..140`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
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
