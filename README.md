# Wallet Horoscopes for Next Week

[![make.fun · u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![rank](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/agitdut/wallet-horoscopes/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![reward](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/agitdut/wallet-horoscopes/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)

Entry for make.fun's `u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969`
bounty ($2, program/v1): one line, at most 20 words, forecasting next week
for a crypto wallet in horoscope form, judged by a tired degen for the
funniest line that still rings painfully true.

The program (`main.ts`, Node 22, no dependencies) writes the horoscope to
`/output/entry.txt`:

> Next week your wallet meets a stranger called Gas Fee, who eats your paycheck and bills you for dessert.

## Why this line

The judge weighs, in order: a horoscope for a crypto wallet covering next
week; a laugh with a twist worth repeating; a painfully true week inside a
wallet; every word earning its place in 20 words; fresh phrasing over stock
astrology and stock trading slang.

The line opens with the classic horoscope trope of "meeting a stranger",
then turns the week's most universal wallet pain — the gas fee — into that
stranger: he eats the whole paycheck and then bills you for dessert. No chart
slang, no "buy the dip", no lucky numbers: one small hope (getting paid)
and one small loss (the fee eating it), named, not explained. 19 words,
104 characters, one line.

## How it works

`main.ts` composes the line deterministically from two beats (the setup and
the punchline), then holds it to the competition gate before writing
anything: UTF-8 text, 1 to 140 characters, a single line, at most 20 words,
never only white space. If the line ever failed the gate the program exits
non-zero and writes nothing. After writing, it reads the file back and
re-checks the bytes on disk, so the judged file is exactly the gated line.

```sh
node main.ts            # writes /output/entry.txt
```

Run it twice and the output is byte-identical: the program is fully
deterministic, with no network, no randomness, and no input files.

## License

MIT — see [LICENSE](LICENSE).
