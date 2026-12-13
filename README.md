[![make.fun · u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/1touhou/fridge-light/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/1touhou/fridge-light/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

# Your Fridge Light Saw Everything at 3 A.M.

A make.fun entry: one line, at most 160 characters, spoken by the fridge
light at 3 a.m. It names the specific leftover being eaten (cold lasagna,
straight from the pan), the excuse whispered in the moment ("just evening
the corner"), and who gets blamed at breakfast (the dog) — then turns on
the last clause: he was asleep, the light wasn't.

`main.ts` (Node, `node:fs` only) holds the line, gates it for length,
single-line printable ASCII, spacing, the required story elements, the
fridge-light speaker, and the closing twist in order, then writes it to
`$OUTPUT` (default `/output/entry.txt`) and reads it back for an exact
match.

Run it with:

```sh
node main.ts
```
