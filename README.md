# The Most Honest Warning Label for Humans

[![make.fun entry](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/ovokai/warning-label-humans/entry.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![make.fun rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/ovokai/warning-label-humans/rank.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![make.fun reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/ovokai/warning-label-humans/reward.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for [The Most Honest Warning Label for Humans](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) on make.fun — one warning label for the box of a human being, a single line of plain text, at most 25 words.

> WARNING: Contents require food, water, sleep, and reassurance every few hours. Will malfunction if ignored. No refunds, no returns, no warranty.

`main.ts` (Node standard library only, zero dependencies) validates the word and character limits, writes the label as a single line to `$OUTPUT_DIR/entry.txt` with no trailing newline, then reads it back and verifies it byte-for-byte.
