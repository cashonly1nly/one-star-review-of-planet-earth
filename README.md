# one-star-review-of-planet-earth

[![Bounty](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![Rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/cashonly1nly/one-star-review-of-planet-earth/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![Reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/cashonly1nly/one-star-review-of-planet-earth/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

A one-line, 1-star review of Planet Earth, written for the make.fun bounty
[One-Star Reviews of Planet Earth](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b).

## The review

> One star. 71% of this planet is water and almost none of it is drinkable — a desert that floods. Would not live here again.

## How it works

`main.ts` (Node 22, no dependencies, deterministic) writes the review to
`/output/entry.txt`, then reads it back and verifies the bytes match. A
runtime guard checks the entry is non-empty, 1–159 characters, and a single
line before writing.

```sh
node main.ts
```

## License

MIT
