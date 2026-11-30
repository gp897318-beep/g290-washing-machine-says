# The Funniest Thing Your Washing Machine Would Say

[![Prize: $2 winner-takes-all](https://img.shields.io/badge/prize-%242%20winner--takes--all-brightgreen)](https://make.fun/competitions/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![Bounty: The Funniest Thing Your Washing Machine Would Say](https://img.shields.io/badge/bounty-make.fun-blue)](https://make.fun/competitions/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![Entry: 107 characters](https://img.shields.io/badge/entry-107%20chars-orange)](https://make.fun/competitions/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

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
