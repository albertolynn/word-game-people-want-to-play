// The game state: one rack of letters that shrinks a letter a round, a phase
// (sacrifice, then spell), a score, a clock, and the words already played.
import {
  FINAL_RACK_SIZE, HINT_COST, MIN_WORD_LENGTH, PHASE_SACRIFICE, PHASE_SPELL,
  ROUND_SECONDS, START_RACK_SIZE, WIN_BONUS, scoreForWord,
} from './config.js';
import { canSpell, isWord, randomSeed, wordsFrom } from './words.js';

export const STATUS_PLAYING = 'playing';
export const STATUS_WON = 'won';
export const STATUS_LOST = 'lost';

/** A fresh game from `random()` in [0, 1): rack is a seed word's letters. */
export function createGame(random) {
  const seed = randomSeed(random);
  const game = {
    rack: [...seed],
    burnt: [],
    round: 1,
    phase: PHASE_SACRIFICE,
    current: [],
    score: 0,
    timeLeft: ROUND_SECONDS,
    hintUsed: false,
    hintWord: null,
    status: STATUS_PLAYING,
    message: 'Click a tile to sacrifice it.',
    messageKind: '',
    played: [],
    lastGain: '',
    endReason: '',
  };
  skipSacrificeWhenUnsafe(game);
  return game;
}

/** The round number a rack of `size` letters belongs to (8 letters: round 1). */
export function roundForRack(size) {
  return START_RACK_SIZE - size + 1;
}

/** Total rounds in a full game: one sacrifice-and-spell per rack size down to 3. */
export function totalRounds() {
  return START_RACK_SIZE - FINAL_RACK_SIZE;
}

/** True when at least one rack letter can burn while leaving a valid word. */
export function anySacrificeWorks(game) {
  for (let i = 0; i < game.rack.length; i += 1) {
    if (wordsFrom(game.rack.filter((_, j) => j !== i).join('')).length > 0) return true;
  }
  return false;
}

/**
 * When no letter can burn safely, the round skips the sacrifice: the player
 * spells from the full rack, so the game can never strand them.
 */
export function skipSacrificeWhenUnsafe(game) {
  if (game.status !== STATUS_PLAYING || game.phase !== PHASE_SACRIFICE) return false;
  if (anySacrificeWorks(game)) return false;
  game.phase = PHASE_SPELL;
  game.message = 'No letter can burn safely — spell from all the letters this round.';
  game.messageKind = '';
  return true;
}

/** Rack tiles with a flag for the ones the current word has already used. */
export function availableLetters(game) {
  const needed = new Map();
  for (const ch of game.current) needed.set(ch, (needed.get(ch) ?? 0) + 1);
  const seen = new Map();
  return game.rack.map((ch) => {
    const n = (seen.get(ch) ?? 0) + 1;
    seen.set(ch, n);
    return { ch, used: n <= (needed.get(ch) ?? 0) };
  });
}

/**
 * Burn the rack tile at `index`. Refused when it would leave no valid word:
 * the game must never strand the player. Returns true when the letter burned.
 */
export function sacrifice(game, index) {
  if (game.status !== STATUS_PLAYING || game.phase !== PHASE_SACRIFICE) return false;
  const letter = game.rack[index];
  const rest = game.rack.filter((_, i) => i !== index);
  if (wordsFrom(rest.join('')).length === 0) {
    game.message = `Burning “${letter.toUpperCase()}” would leave no word at all — pick another letter.`;
    game.messageKind = 'bad';
    return false;
  }
  game.rack = rest;
  game.burnt.push(letter);
  game.phase = PHASE_SPELL;
  game.message = `“${letter.toUpperCase()}” is ash. Now spell a word from what remains.`;
  game.messageKind = '';
  return true;
}

/** Append a rack tile to the word being built. Returns true when it landed. */
export function pickLetter(game, index) {
  if (game.status !== STATUS_PLAYING || game.phase !== PHASE_SPELL) return false;
  const letter = game.rack[index];
  const used = game.current.filter((c) => c === letter).length;
  const have = game.rack.filter((c) => c === letter).length;
  if (used >= have) return false;
  game.current.push(letter);
  game.message = '';
  game.messageKind = '';
  return true;
}

/** Take the last letter back off the word being built. */
export function undoLetter(game) {
  if (game.status !== STATUS_PLAYING || game.phase !== PHASE_SPELL) return false;
  game.current.pop();
  return true;
}

/** Clear the word being built. */
export function clearWord(game) {
  if (game.status !== STATUS_PLAYING || game.phase !== PHASE_SPELL) return false;
  game.current = [];
  return true;
}

/** Type a letter from the keyboard: picks a still-unused matching rack tile. */
export function typeLetter(game, letter) {
  if (game.status !== STATUS_PLAYING || game.phase !== PHASE_SPELL) return false;
  const used = new Map();
  for (const ch of game.current) used.set(ch, (used.get(ch) ?? 0) + 1);
  for (let i = 0; i < game.rack.length; i += 1) {
    if (game.rack[i] === letter && (used.get(letter) ?? 0) < game.rack.filter((c) => c === letter).length) {
      game.current.push(letter);
      game.message = '';
      game.messageKind = '';
      return true;
    }
  }
  return false;
}

/** Submit the word being built. Scores it when valid, else says why not. */
export function submitWord(game) {
  if (game.status !== STATUS_PLAYING || game.phase !== PHASE_SPELL) return false;
  const word = game.current.join('');
  if (word.length < MIN_WORD_LENGTH) {
    game.message = `“${word.toUpperCase() || '…'}” is too short — words need at least ${MIN_WORD_LENGTH} letters.`;
    game.messageKind = 'bad';
    return false;
  }
  if (!canSpell(word, game.rack.join(''))) {
    game.message = `“${word.toUpperCase()}” uses letters you do not have.`;
    game.messageKind = 'bad';
    return false;
  }
  if (!isWord(word)) {
    game.message = `“${word.toUpperCase()}” is not in the wordbook — try another word.`;
    game.messageKind = 'bad';
    return false;
  }
  const gain = scoreForWord(word.length, game.timeLeft);
  game.score += gain;
  game.played.push({ word, gain });
  game.lastGain = `+${gain} for “${word.toUpperCase()}” (${word.length} letters, ${Math.floor(game.timeLeft)}s left)`;
  game.current = [];
  if (game.round >= totalRounds()) {
    game.score += WIN_BONUS;
    game.status = STATUS_WON;
    game.endReason = `You survived all ${totalRounds()} rounds — the rack melted from ${START_RACK_SIZE} letters to ${game.rack.length}, and you kept a word alive in every one. +${WIN_BONUS} win bonus.`;
    game.message = game.endReason;
    game.messageKind = 'good';
    return true;
  }
  game.round += 1;
  game.phase = PHASE_SACRIFICE;
  game.timeLeft = ROUND_SECONDS;
  game.hintUsed = false;
  game.hintWord = null;
  game.message = `Round ${game.round}: sacrifice one letter, then spell again.`;
  game.messageKind = 'good';
  skipSacrificeWhenUnsafe(game);
  return true;
}

/** Reveal one valid word from the rack. Costs points, once a round. */
export function useHint(game) {
  if (game.status !== STATUS_PLAYING || game.hintUsed) return null;
  const options = wordsFrom(game.rack.join(''));
  if (options.length === 0) return null;
  game.hintUsed = true;
  game.score = Math.max(0, game.score - HINT_COST);
  // Show a mid-length word: useful, but never the longest one on the rack.
  const mid = options[Math.min(options.length - 1, Math.floor(options.length / 2))];
  game.hintWord = mid;
  game.message = `Hint (−${HINT_COST}): one word hiding in there is “${mid.toUpperCase()}”.`;
  game.messageKind = '';
  return mid;
}

/** Advance the clock by `dt` seconds. Timeout ends the run. */
export function tick(game, dt) {
  if (game.status !== STATUS_PLAYING) return;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.status = STATUS_LOST;
    game.endReason = game.phase === PHASE_SACRIFICE
      ? 'The clock ran out while you were choosing a letter to burn.'
      : `The clock ran out while you were spelling “${game.current.join('').toUpperCase() || '…'}”.`;
    game.message = `Time up! ${game.endReason}`;
    game.messageKind = 'bad';
  }
}
