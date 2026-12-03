// Paints the game state into the page's DOM: rack tiles, the word being built,
// the clock, the score, and the title / play / end screens.
import { PHASE_SACRIFICE, PHASE_SPELL, ROUND_SECONDS } from './config.js';
import { STATUS_LOST, STATUS_WON, availableLetters, totalRounds } from './state.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** All the elements the renderer owns, looked up once. */
export function createRenderer(doc) {
  return {
    round: doc.getElementById('round'),
    score: doc.getElementById('score'),
    best: doc.getElementById('best'),
    timerFill: doc.getElementById('timerFill'),
    timerText: doc.getElementById('timerText'),
    titlePanel: doc.getElementById('titlePanel'),
    playPanel: doc.getElementById('playPanel'),
    endPanel: doc.getElementById('endPanel'),
    phaseLine: doc.getElementById('phaseLine'),
    rack: doc.getElementById('rack'),
    wordSlots: doc.getElementById('wordSlots'),
    wordLen: doc.getElementById('wordLen'),
    message: doc.getElementById('message'),
    lastScore: doc.getElementById('lastScore'),
    hintBtn: doc.getElementById('hintBtn'),
    clearBtn: doc.getElementById('clearBtn'),
    submitBtn: doc.getElementById('submitBtn'),
    endTitle: doc.getElementById('endTitle'),
    endText: doc.getElementById('endText'),
    finalScore: doc.getElementById('finalScore'),
    finalBest: doc.getElementById('finalBest'),
    wordLog: doc.getElementById('wordLog'),
    status: doc.getElementById('status'),
  };
}

function setText(el, text) {
  if (el.textContent !== text) el.textContent = text;
}

/** Draw the rack tiles: burnt ones stay visible as ash, used ones dim. */
function drawRack(el, game, onTile) {
  el.replaceChildren();
  const tiles = availableLetters(game);
  for (let i = 0; i < game.rack.length; i += 1) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile';
    tile.textContent = game.rack[i].toUpperCase();
    tile.setAttribute('aria-label', `Letter ${game.rack[i].toUpperCase()}`);
    if (game.phase === PHASE_SACRIFICE) tile.classList.add('sacrifice-candidate');
    if (tiles[i].used) tile.classList.add('used');
    tile.addEventListener('click', () => onTile(i));
    el.appendChild(tile);
  }
  for (const letter of game.burnt) {
    const ash = document.createElement('span');
    ash.className = 'tile burnt';
    ash.textContent = letter.toUpperCase();
    ash.setAttribute('aria-label', `Burnt letter ${letter.toUpperCase()}`);
    el.appendChild(ash);
  }
}

/** Draw the word being built as filled letter slots. */
function drawWord(slotsEl, lenEl, game) {
  slotsEl.replaceChildren();
  if (game.current.length === 0) {
    const hint = document.createElement('span');
    hint.className = 'empty-hint';
    hint.textContent = game.phase === PHASE_SACRIFICE ? 'Sacrifice a letter first.' : 'Click tiles or type to spell…';
    slotsEl.appendChild(hint);
  }
  for (const ch of game.current) {
    const slot = document.createElement('span');
    slot.className = 'slot filled';
    slot.textContent = ch.toUpperCase();
    slotsEl.appendChild(slot);
  }
  setText(lenEl, game.current.length === 0 ? '' : `${game.current.length} letters`);
}

/** Draw one frame of the game: scores, clock, panels, rack, word, message. */
export function draw(ui, game, screen, best, onTile) {
  setText(ui.round, `${game.round} / ${totalRounds()}`);
  setText(ui.score, String(game.score));
  setText(ui.best, String(best));
  const pct = Math.max(0, (game.timeLeft / ROUND_SECONDS) * 100);
  ui.timerFill.style.width = `${pct}%`;
  ui.timerFill.classList.toggle('low', game.timeLeft <= 10);
  setText(ui.timerText, `${Math.ceil(game.timeLeft)}s`);

  ui.titlePanel.hidden = screen !== SCREEN_TITLE;
  ui.playPanel.hidden = screen !== SCREEN_PLAY;
  ui.endPanel.hidden = screen !== SCREEN_OVER;

  if (screen === SCREEN_PLAY) {
    setText(ui.phaseLine, game.phase === PHASE_SACRIFICE
      ? `Round ${game.round} — Phase 1 of 2: sacrifice one letter`
      : `Round ${game.round} — Phase 2 of 2: spell a word (${game.rack.length} letters left)`);
    drawRack(ui.rack, game, onTile);
    drawWord(ui.wordSlots, ui.wordLen, game);
    ui.message.className = `message${game.messageKind ? ` ${game.messageKind}` : ''}`;
    setText(ui.message, game.message);
    setText(ui.lastScore, game.lastGain);
    ui.submitBtn.disabled = game.phase !== PHASE_SPELL || game.current.length < 3;
    ui.hintBtn.disabled = game.hintUsed || game.phase !== PHASE_SPELL;
    ui.clearBtn.disabled = game.phase !== PHASE_SPELL || game.current.length === 0;
  }

  if (screen === SCREEN_OVER) {
    setText(ui.endTitle, game.status === STATUS_WON ? '🏆 You win!' : '⏰ Time up — game over');
    setText(ui.endText, game.endReason || (game.status === STATUS_WON
      ? 'You survived all 5 rounds. The rack is done.'
      : 'The clock beat you this time.'));
    setText(ui.finalScore, String(game.score));
    setText(ui.finalBest, String(best));
    ui.wordLog.replaceChildren();
    for (const entry of game.played) {
      const chip = document.createElement('span');
      chip.className = 'played';
      chip.textContent = entry.word.toUpperCase();
      const gain = document.createElement('small');
      gain.textContent = ` +${entry.gain}`;
      chip.appendChild(gain);
      ui.wordLog.appendChild(chip);
    }
  }
}

/** Announce a screen change for screen readers. */
export function announce(ui, text) {
  setText(ui.status, text);
}
