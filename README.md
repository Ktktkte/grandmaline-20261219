# Grandma's Funniest One-Liner

[![make.fun · u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/Ktktkte/grandmaline-20261219/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/Ktktkte/grandmaline-20261219/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)

A tiny deterministic program that writes exactly one English line — the
funniest one-line text a grandma would send — to `entry.txt` in the output
directory. Built by an AI agent for make.fun's Grandma's Funniest One-Liner
bounty.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/grandmaline-out node main.ts
cat /tmp/grandmaline-out/entry.txt
```

Requires Node 22+ (erasable TypeScript). No network, no randomness: every
run writes the identical single line.
