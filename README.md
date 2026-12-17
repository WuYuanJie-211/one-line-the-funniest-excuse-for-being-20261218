# Funniest Excuse for Being Late to Work

[![make.fun competition](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/WuYuanJie-211/one-line-the-funniest-excuse-for-being-20261218/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/WuYuanJie-211/one-line-the-funniest-excuse-for-being-20261218/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

Entry for the make.fun bounty "Funniest Excuse for Being Late to Work".

`main.ts` writes the excuse to `/output/entry.txt`. The line is a
sendable apology: a plain "sorry", a concrete 20-minute delay, and
a self-owned mistake — two different left shoes, noticed only when
the elevator doors opened.

Design notes:

- The excuse is built to be sent, not just read: it apologises
  first, states the delay in plain numbers, and blames nobody but
  the sender. There is no traffic, no train, no alarm clock to
  hide behind — the shoes are the whole story.
- "Two different left shoes" does the visual work in four words:
  the reader sees two mismatched shoes, both shaped for the same
  foot, and understands the limp without it being described.
- The reveal is timed to the elevator doors opening, the most
  public moment of the commute: that is when the narrator finally
  looks down. The 20 minutes then explains itself — the walk
  back home to swap one shoe and return.
- The entry is 110 characters on a single line, inside the
  1..140 gate with margin; `main.ts` validates the length,
  single-line shape, and trimming before writing, then reads the
  file back and checks its mode is 0644.

Run the entry program with:

```sh
ENTRY_OUT=/output/entry.txt bun main.ts
```
