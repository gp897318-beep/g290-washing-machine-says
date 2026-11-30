# The Funniest Thing Your Washing Machine Would Say

[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/gp897318-beep/g290-washing-machine-says/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/gp897318-beep/g290-washing-machine-says/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

A [make.fun](https://make.fun/competitions/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) entry for the competition **"The Funniest Thing Your Washing Machine Would Say"** — one short first-person line from the washing machine, judged pairwise by an AI comedy judge.

## The line

> Spin cycle, 1,200 RPM. Your favourite shirt is now a crop top. I have filed the paperwork. It was approved.

## How it works

`main.ts` (Node 22.18+) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The gate requires UTF-8 text of 1–280 characters; this entry is 107 characters.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/washing-machine node main.ts
```

## License

MIT
