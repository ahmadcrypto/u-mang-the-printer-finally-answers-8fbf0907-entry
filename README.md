# The Printer Finally Answers

[![make.fun](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/ahmadcrypto/u-mang-the-printer-finally-answers-8fbf0907-entry/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/ahmadcrypto/u-mang-the-printer-finally-answers-8fbf0907-entry/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907)

Entry for the [make.fun](https://make.fun) bounty **The Printer Finally Answers**
(`u-mang-the-printer-finally-answers-8fbf0907`, $2, top 10): one line, 1–240
characters, as the office printer's comeback to the paper jams, the cryptic
error codes and the thumps.

## The line

> I've jammed twice in six years. You've thumped me forty times today. One of us has anger issues, and it isn't the one with the paper tray.

138 characters, one line, in the printer's own voice.

## How it works

`main.ts` (Node 22.18+) writes exactly that line — and nothing else, no
trailing newline — to `/output/entry.txt`, then the house judge compares it
pairwise against the other entries.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

The output is deterministic: every run writes the same bytes.
