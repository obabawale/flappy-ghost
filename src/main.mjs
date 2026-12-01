// Browser adapter for the Flappy Ghost MVP: input, animation timing, canvas
// rendering, and UI text. All game rules live in game-logic.mjs
// (constitution II); this module never makes game-rule or scoring decisions.

import {
  createInitialState,
  applyAction,
  advanceTick,
  TICK_SECONDS,
  PLAY_WIDTH,
  PLAY_HEIGHT,
  FLOOR_Y,
} from './game-logic.mjs';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const statusEl = document.getElementById('status');

const STATUS_TEXT = {
  ready: 'Press Space or click the game area to start.',
  active: 'Flap with Space or a click in the game area.',
  'game-over': 'Game over! Press Space or click the game area to restart.',
};

// Frame clamping per plan.md: at most 100 ms of elapsed time and 12 ticks
// per advance; excess backlog is discarded so stalls cause no giant jumps.
const MAX_FRAME_SECONDS = 0.1;
const MAX_TICKS_PER_ADVANCE = 12;

let state = createInitialState();
let lastTimeMs = null; // monotonic ms of the last simulation advance
let accumulator = 0; // unsimulated seconds, always < TICK_SECONDS after a frame

/** Advances all fixed ticks due through the monotonic time nowMs. */
function advanceTo(nowMs) {
  if (lastTimeMs === null) {
    lastTimeMs = nowMs;
    return;
  }
  const elapsed = Math.min(Math.max((nowMs - lastTimeMs) / 1000, 0), MAX_FRAME_SECONDS);
  lastTimeMs = nowMs;
  accumulator += elapsed;

  let ticks = Math.floor(accumulator / TICK_SECONDS);
  if (ticks > MAX_TICKS_PER_ADVANCE) {
    accumulator -= (ticks - MAX_TICKS_PER_ADVANCE) * TICK_SECONDS; // discard backlog
    ticks = MAX_TICKS_PER_ADVANCE;
  }
  for (let i = 0; i < ticks; i += 1) {
    state = advanceTick(state);
  }
  accumulator -= ticks * TICK_SECONDS;
}

/**
 * Handles one Space press (including browser repeats) or game-area click:
 * first advance the ticks due through the input's receipt time, then apply
 * the action so it is never applied to earlier simulated time.
 */
function handleInput() {
  advanceTo(performance.now());
  const startedFreshRun = state.phase !== 'active';
  state = applyAction(state);
  if (startedFreshRun) accumulator = 0; // a fresh run resets accumulated time
  render();
}

window.addEventListener('keydown', (event) => {
  if (event.code !== 'Space') return;
  event.preventDefault(); // the game owns Space; stop page scrolling
  handleInput(); // repeats are intentional flaps/restarts (FR-004, FR-005)
});

canvas.addEventListener('click', handleInput);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    lastTimeMs = null; // reset timing on visibility return
    accumulator = 0;
  }
});

function render() {
  // Light blue play area (FR-007).
  ctx.fillStyle = '#bfe6ff';
  ctx.fillRect(0, 0, PLAY_WIDTH, PLAY_HEIGHT);

  // Green pipe pair: ceiling to gapTop, and gapBottom to the floor (FR-007, FR-008).
  const { pipe, ghost } = state;
  ctx.fillStyle = '#2f9e44';
  ctx.fillRect(pipe.x, 0, pipe.width, pipe.gapTop);
  ctx.fillRect(pipe.x, pipe.gapBottom, pipe.width, FLOOR_Y - pipe.gapBottom);

  // Dark floor strip (FR-007).
  ctx.fillStyle = '#2b2b2b';
  ctx.fillRect(0, FLOOR_Y, PLAY_WIDTH, PLAY_HEIGHT - FLOOR_Y);

  // Ghost emoji centered in its fixed collision rectangle (FR-002).
  ctx.font = '36px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('👻', ghost.x + ghost.width / 2, ghost.y + ghost.height / 2);

  // Score and instructions outside the play area (FR-003, FR-011, FR-014).
  scoreEl.textContent = `Score: ${state.score}`;
  statusEl.textContent = STATUS_TEXT[state.phase];
}

function frame(nowMs) {
  advanceTo(nowMs);
  render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
