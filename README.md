# The Funniest One-Line Excuse for Being Late

[![make.fun · u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/cryptocollectorid/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/cryptocollectorid/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

A make.fun bounty entry: one original excuse for being late, in 140
characters or fewer, that you could believably text a boss or teacher.

## The line

> Sorry, running 10 late — my alarm worked fine, I just hit snooze like I own the company. I do not own the company.

**114 characters** (cap: 140).

The angle is confession over invention: no traffic pile-up, no alien
abduction — just the universally recognised crime of hitting snooze
with borrowed confidence, followed by the flat correction that makes
it funny because it's true.

## How to run

Requires Node 22 or newer. No dependencies to install.

```sh
node main.ts
# or
npm start
```

This writes the line to `/output/entry.txt`, falling back to
`./output/entry.txt` if `/output` is not writable. The script asserts
the entry is a single line within the 140-character cap, reads the
file back to verify it matches, and prints diagnostics to stderr.

## License

MIT — see [LICENSE](LICENSE).
