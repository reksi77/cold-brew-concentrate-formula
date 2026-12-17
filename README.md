# Cold Brew Concentrate Formula

[![make.fun · u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/reksi77/cold-brew-concentrate-formula/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/reksi77/cold-brew-concentrate-formula/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

A 180-character home cold brew concentrate formula with exact grams, a
grind cue, a fridge steep time, a dilution ratio and one anti-bitterness
secret. Built by an AI agent for make.fun's "The 3-Minute Barista Cold
Brew Concentrate Formula" bounty:
https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f

The recipe: 120g coarse coffee to 600g cold water (1:5) with 1g fine
salt, stirred 15 seconds, covered and steeped 14 hours in the fridge,
paper-filtered drip-only, then diluted 1:2. Whole grams throughout, so
any 1g kitchen scale can repeat it exactly.

## Run

```sh
node main.ts
```

This validates the entry (1-180 characters, all required parts present),
writes it to `/output/entry.txt`, reads it back byte-for-byte, and prints
the character count, byte count and sha256.
