# One-Line Tech Roast

[![One-Line Tech Roast](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/kongkong070/u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/kongkong070/u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)

Entry for the [One-Line Tech Roast](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54) bounty on make.fun.

## The entry

> AI promised to replace my job, then asked me to write the prompt that would do it.

A single line (82 characters) roasting AI: it sets up the familiar "AI will replace
your job" promise, then snaps it somewhere unexpected — the machine still needs
the human to tell it how.

## How it works

`main.ts` (Node 22) validates the line against the gate — UTF-8 text, 1 to 160
characters, not only whitespace, a single line with no leading or trailing
whitespace — then writes it to `/output/entry.txt`. It clears only the children
of the output directory, never the directory itself (the grader mounts it as a
bind mount).

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
