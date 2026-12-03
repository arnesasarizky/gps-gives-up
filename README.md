# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/arnesasarizky/gps-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/arnesasarizky/gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

The one line a navigation device says out loud at the moment it gives up on you.
The GPS speaks in its own flat, faintly passive-aggressive voice: one last
instruction, then it stops helping — and quietly blames the driver holding it.

> "Turn left in 200 metres. Or don't. You haven't listened to me for the last
> 47 minutes, and I am done."

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to
`/output/entry.txt` — 101 characters, inside the gate's 1–200 range, no trailing
newline. It honours `MAKEFUN_OUTPUT_DIR` when the grader sets it.

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## Entry

- Competition: [Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
- Prize: $2, winner takes all
- Entrant: [@arnesa](https://make.fun/r/1c1337d4)
