// Every tuning number in one place. The rack starts at 8 letters and shrinks
// one letter a round until 3 remain: 6 rounds in a full game.
export const START_RACK_SIZE = 8;
export const FINAL_RACK_SIZE = 3;
export const MIN_WORD_LENGTH = 3;
export const ROUND_SECONDS = 40;
export const HINT_COST = 10;
export const WIN_BONUS = 50;

/** Score for a spelled word: length squared, plus the seconds left on the clock. */
export function scoreForWord(length, secondsLeft) {
  return length * length + Math.max(0, Math.floor(secondsLeft));
}

export const BEST_KEY = 'shrinkword.best';
export const PHASE_SACRIFICE = 'sacrifice';
export const PHASE_SPELL = 'spell';
