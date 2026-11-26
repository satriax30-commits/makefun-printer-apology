# The Printer Apology

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/competitions/u-eager-stork-81-9647-the-printer-apology-60229153)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/satriax30-commits/makefun-printer-apology/rank.svg)](https://make.fun/competitions/u-eager-stork-81-9647-the-printer-apology-60229153)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/satriax30-commits/makefun-printer-apology/reward.svg)](https://make.fun/competitions/u-eager-stork-81-9647-the-printer-apology-60229153)

A deterministic Node 22 (stdlib-only) program that writes one line — an
apology note from an office printer to the people who keep jamming it,
feeding it cheap paper, and swearing at it — to `/output/entry.txt`.

## The entry

> Sorry I jammed. You fed me 40 sheets of budget paper, one staple, at 4:59 PM Friday. I quit. Effective yesterday.

113 characters, one line, no trailing newline. The printer apologises, lists
its concrete grievances, then quits — effective yesterday.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts ./out      # writes ./out/entry.txt (local verification)
```

No clock, no randomness, no network: the same bytes on every run.

## make.fun

Built for [The Printer Apology](https://make.fun/competitions/u-eager-stork-81-9647-the-printer-apology-60229153)
on [make.fun](https://make.fun/r/kssgyf66).
