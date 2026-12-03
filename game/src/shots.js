// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game, so the frame is what a short game really
// looks like, and the same seed always gives the same frame.
import { PHASE_SACRIFICE, ROUND_SECONDS } from './config.js';
import { STATUS_PLAYING, createGame, pickLetter, sacrifice, skipSacrificeWhenUnsafe, submitWord, tick } from './state.js';
import { wordsFrom } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** The longest word the rack can spell, preferring one not spelled just before. */
function longestWord(game) {
  const options = wordsFrom(game.rack.join(''));
  if (options.length === 0) return null;
  const last = game.played.length === 0 ? '' : game.played[game.played.length - 1].word;
  return options.find((word) => word !== last) ?? options[0];
}

/** Sacrifice the letter whose loss keeps the longest word on the rack. */
function autopilotSacrifice(game) {
  let bestIndex = -1;
  let bestLength = -1;
  for (let i = 0; i < game.rack.length; i += 1) {
    const rest = game.rack.filter((_, j) => j !== i).join('');
    const options = wordsFrom(rest);
    if (options.length > 0 && options[0].length > bestLength) {
      bestLength = options[0].length;
      bestIndex = i;
    }
  }
  if (bestIndex >= 0) sacrifice(game, bestIndex);
}

/** Play one full round with the autopilot: sacrifice, then spell the longest word. */
function autopilotRound(game) {
  if (game.phase === PHASE_SACRIFICE) {
    if (!skipSacrificeWhenUnsafe(game)) autopilotSacrifice(game);
  }
  const word = longestWord(game);
  if (word === null) return false;
  for (const ch of word) {
    const index = game.rack.indexOf(ch);
    if (index < 0 || !pickLetter(game, index)) return false;
  }
  return submitWord(game);
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start)
 * and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, game) {
  // Both staged scenes play from STARLING, so the frames never depend on the seed.
  game.rack = [...'starling'];
  game.burnt = [];
  if (name === 'play') {
    // Round 2 in progress: round 1 sacrificed G and spelled STAIR, round 2
    // sacrificed L and the player is mid-word spelling TRAI.
    sacrifice(game, game.rack.indexOf('g'));
    for (const ch of 'stair') pickLetter(game, game.rack.indexOf(ch));
    submitWord(game);
    sacrifice(game, game.rack.indexOf('l'));
    for (const ch of 'trai') pickLetter(game, game.rack.indexOf(ch));
    game.timeLeft = 32;
    game.message = 'Four letters down — one more makes a word.';
    return { screen: SCREEN_PLAY, best: 0 };
  }
  if (name === 'end') {
    // Autopilot a whole game to the win, so the end screen shows real words.
    let guard = 0;
    while (game.status === STATUS_PLAYING && guard < 12) {
      if (!autopilotRound(game)) break;
      guard += 1;
    }
    game.timeLeft = ROUND_SECONDS;
    return { screen: SCREEN_OVER, best: game.score };
  }
  // Start: the title screen over a fresh game; the clock idles at full.
  tick(game, 0);
  return { screen: SCREEN_TITLE, best: 0 };
}
