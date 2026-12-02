# Advent of Code 2026

JavaScript solutions for [Advent of Code 2026](https://adventofcode.com/2026), run with Node.js.

## Repository layout

- `solutions/` — original puzzle solutions
- `optimized/` — optimized counterparts with input paths resolved relative to the scripts
- `input/` — puzzle inputs

## Progress

| Day | Part | Solution | Optimized | Input |
| --- | --- | --- | --- | --- |
| 1 | 1 | [day_1_1.js](solutions/day_1_1.js) | [day_1_1.js](optimized/day_1_1.js) | [day_1_1_input.txt](input/day_1_1_input.txt) |
| 1 | 2 | [day_1_2.js](solutions/day_1_2.js) | [day_1_2.js](optimized/day_1_2.js) | [day_1_2_input.txt](input/day_1_2_input.txt) |

## Run an optimized solution

Run from the repository root:

```sh
node optimized/day_1_1.js
node optimized/day_1_2.js
```

The original scripts use paths relative to the current working directory. Day 1 Part 1 also expects `day_1_input.txt`, which differs from the checked-in filename `input/day_1_1_input.txt`.
