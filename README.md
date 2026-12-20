# Toddler's One-Line Negotiation

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/nguyenhuong74/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/nguyenhuong74/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

> "I'm not tired, my eyes are just practicing sleeping while you read again."

One funny line, at most 120 characters, that a toddler says while negotiating bedtime with a parent. The bargain is hidden inside the excuse: eyes already closing, insisting it is only practice — as long as one more story gets read.

## How it works

`main.ts` (Node 22, standard library only) holds the chosen line as a constant. The comments at the top document five original candidate lines and a brief self-review of why the chosen one wins on toddler voice, one-read joke, freshness, and staying one line. At runtime the script validates that the line is a single line of 1–120 characters, writes it (with a trailing newline) to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (default `/output`, created if needed), and prints the line plus its character count.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-toddler node main.ts
cat /tmp/out-toddler/entry.txt
```

Requires Node 22 (runs TypeScript directly). No dependencies.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
