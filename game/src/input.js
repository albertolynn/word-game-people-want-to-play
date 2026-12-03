// Keyboard and button input: one queue of actions the loop reads each frame.
// Clicks on tiles go straight to the game through a callback instead.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_RESTART = 4;
export const ACTION_UNDO = 16;
export const ACTION_CLEAR = 32;

/** Wire the keyboard; letters arrive as a queue, actions as flags. */
export function createInput(doc) {
  let actions = 0;
  const letters = [];
  doc.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key;
    // R is both a letter and the restart key: it always types, and it also
    // restarts — but only on the title and game-over screens, never mid-round,
    // so it can never eat a word being spelled.
    if (key === 'r' || key === 'R') {
      actions |= ACTION_RESTART;
      letters.push('r');
      event.preventDefault();
    } else if (/^[a-zA-Z]$/.test(key)) {
      letters.push(key.toLowerCase());
      event.preventDefault();
    } else if (key === 'Enter') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (key === ' ' && event.target === doc.body) {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (key === 'Backspace') {
      actions |= ACTION_UNDO;
      event.preventDefault();
    } else if (key === 'Escape') {
      actions |= ACTION_PAUSE;
    } else if (key === 'Delete') {
      actions |= ACTION_CLEAR;
    }
  });
  return {
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    takeLetters() {
      return letters.splice(0, letters.length);
    },
  };
}
