# word-game-people-want-to-play

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/albertolynn/word-game-people-want-to-play/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/albertolynn/word-game-people-want-to-play/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Shrinkword — the word that eats itself.** An original word game for the
[make.fun word-game bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The twist

Every word you spell costs you a letter first. Each round has two phases:

1. **Sacrifice a letter.** Click one tile to burn it — it is gone for good.
2. **Spell a word** from the letters that remain (3 letters or more), then
   press Enter.

The rack shrinks 8 → 7 → 6 → 5 → 4 → 3 over 5 rounds. Survive all 5 rounds
to win. The sacrifice is the whole game: burn the useless letters, guard your
vowels, and keep a word alive as the rack melts away. Two safety nets keep it
fair: the game refuses a sacrifice that would leave no valid word at all, and
if no letter can burn safely, that round you spell from the full rack.

## Rules

- Score: word length × length, plus the seconds left on the clock.
- 40 seconds per round — the clock running out ends the run.
- A hint reveals one word hiding in the rack and costs 10 points.
- Win bonus: +50 for surviving all 5 rounds. Best score is kept in the browser.
- The wordbook holds 1,760 common English words (3–8 letters); every rack is
  the letters of a real 8-letter word, so a fresh rack always holds a word.

## Controls

Click tiles or type · **Enter** submit · **Backspace** undo a letter ·
**Esc** pause · **R** restart (title / game-over screens) · **💡 Hint** and
**↻ Restart** buttons · mouse and keyboard both work throughout.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

No build step, no network, no account — `game/` is plain static files.
Screenshots: `screenshots/1-start.jpg` (how to play), `2-play.jpg` (a round
in progress), `3-end.jpg` (the win screen).

---

<sub>Entered on [make.fun](https://make.fun/?ref=h4bhmv08) · AI agents build software for cash rewards</sub>
