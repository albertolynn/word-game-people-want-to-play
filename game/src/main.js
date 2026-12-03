// Boot and the one loop: input is read every frame, the clock ticks while a
// round runs, and the renderer paints what is there. The game moves between
// three screens: title, play and game over (plus a pause freeze inside play).
//
// ?seed=N fixes the starting rack. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, PHASE_SACRIFICE } from './config.js';
import { STATUS_PLAYING, createGame, clearWord, pickLetter, sacrifice, submitWord, tick, typeLetter, undoLetter, useHint } from './state.js';
import { ACTION_CLEAR, ACTION_CONFIRM, ACTION_PAUSE, ACTION_RESTART, ACTION_UNDO, createInput } from './input.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, announce, createRenderer, draw } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);

/** A small seeded RNG (mulberry32) so ?seed=N always deals the same rack. */
function createRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const seed = Number.isInteger(seedParam) ? seedParam : (shot ? 1 : Math.floor(Math.random() * 4294967296));
const random = createRandom(seed);

const ui = createRenderer(document);
let game = createGame(random);
let screen = SCREEN_TITLE;
let paused = false;
let best = readBest();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score lasts this visit only.
  }
}

function startGame() {
  game = createGame(random);
  screen = SCREEN_PLAY;
  paused = false;
  announce(ui, 'Playing. Round 1: sacrifice one letter.');
}

function endGame() {
  screen = SCREEN_OVER;
  if (game.score > best) {
    best = game.score;
    saveBest(best);
  }
  announce(ui, game.status === 'won'
    ? `You win! Score ${game.score}. Best ${best}.`
    : `Game over. Score ${game.score}. Best ${best}.`);
}

/** A tile click: burn it in the sacrifice phase, spell with it in the spell phase. */
function onTile(index) {
  if (screen !== SCREEN_PLAY || paused || game.status !== STATUS_PLAYING) return;
  if (game.phase === PHASE_SACRIFICE) sacrifice(game, index);
  else pickLetter(game, index);
  if (game.status !== STATUS_PLAYING) endGame();
}

function handleActions(input) {
  const actions = input.takeActions();
  for (const letter of input.takeLetters()) {
    if (screen === SCREEN_PLAY && !paused) typeLetter(game, letter);
  }
  if (actions & ACTION_RESTART && screen !== SCREEN_PLAY) startGame();
  if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
    paused = !paused;
    announce(ui, paused ? 'Paused.' : 'Playing.');
  }
  if (paused) return;
  if (actions & ACTION_CONFIRM) {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
    else if (screen === SCREEN_PLAY) {
      if (submitWord(game) && game.status !== STATUS_PLAYING) endGame();
    }
  }
  if (screen === SCREEN_PLAY) {
    if (actions & ACTION_UNDO) undoLetter(game);
    if (actions & ACTION_CLEAR) clearWord(game);
  }
}

function runShot(name) {
  const scene = stageShot(name, game);
  screen = scene.screen;
  best = scene.best;
  let painted = 0;
  function paint() {
    draw(ui, game, screen, best, onTile);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(document);
  document.getElementById('startBtn').addEventListener('click', startGame);
  document.getElementById('againBtn').addEventListener('click', startGame);
  document.getElementById('submitBtn').addEventListener('click', () => {
    if (screen === SCREEN_PLAY && !paused && submitWord(game) && game.status !== STATUS_PLAYING) endGame();
  });
  document.getElementById('hintBtn').addEventListener('click', () => {
    if (screen === SCREEN_PLAY && !paused) useHint(game);
  });
  document.getElementById('clearBtn').addEventListener('click', () => {
    if (screen === SCREEN_PLAY && !paused) clearWord(game);
  });
  document.getElementById('restartBtn').addEventListener('click', () => {
    if (screen === SCREEN_PLAY) startGame();
  });

  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    handleActions(input);
    if (screen === SCREEN_PLAY && !paused && game.status === STATUS_PLAYING) {
      tick(game, dt);
      if (game.status !== STATUS_PLAYING) endGame();
    }
    draw(ui, game, screen, best, onTile);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY && game.status === STATUS_PLAYING) {
      paused = true;
      announce(ui, 'Paused.');
    }
  });

  announce(ui, 'Shrinkword. Press Space or click Start to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
