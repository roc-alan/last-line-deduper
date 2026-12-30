# Last-Line Deduper: fastest Node 22 dedup

[![Competition](https://make.fun/api/competitions/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/badge/competition.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![Rank](https://make.fun/api/competitions/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/badge/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![Reward](https://make.fun/api/competitions/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/badge/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

Entry for the make.fun bounty [Last-Line Deduper: fastest Node 22 dedup](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133).

`main.ts` (Node 22) reads the one file in `/input` and writes each distinct line once, keeping the copy at its last occurrence, in the order of those last occurrences, to `/output` with the same id. It walks the lines backwards over the raw bytes with an open-addressing hash table, confirming every hash match byte for byte.
