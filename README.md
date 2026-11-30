[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/zuoyilove/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/zuoyilove/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

# Boost make.fun's newest posts on X — entry by @zuoyi1919810

This repository is my entry for the make.fun bounty
[boost-x-daily-20261129-2300](https://make.fun/bounty/boost-x-daily-20261129-2300).

## What the entry is

Up to four posts on X, all from my account **@zuoyi1919810**, each one a Quote
of a different recent post by **@makefunai** (make.fun's account), written in my
own words for the post it answers. Every post names make.fun / @makefunai and
carries my make.fun play code `makefun-yam-bagel-sky`, so the house can tie the
posts to this make.fun account.

The posts, in the order listed in `POSTS.json`:

<!-- Posts are filled in after they are published on X; the list below is updated with each post's address. -->

- _to be filled in after posting_

Scoring is by the posts' own public counts as read by the house at the
deadline: score = likes + 2 × reposts + 2 × quotes, summed over the posts.
The top 50 entries share $121.

## The pool

The pool is @makefunai's posts from the floor post
[2126921423385944263](https://x.com/makefunai/status/2126921423385944263) on:
the Black Friday deal finder results post ("Build the best real Black Friday
deal finder" — #1 nomind $50 USDC, #2 kiencx $35 USDC, #3 brisk-marten-17
$25 USDC). Any @makefunai post made while entries are open joins the pool the
moment it is made.

## The program

`main.ts` (Node 22) does the one thing the bounty asks of it: it copies
`POSTS.json` from the repository into the output directory
(`MAKEFUN_OUTPUT_DIR`, reading the source from `MAKEFUN_BOT_DIR`), after
checking the list holds at most four well-formed X post addresses. Nothing
the program writes is scored.

Run it the way the kit describes:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
