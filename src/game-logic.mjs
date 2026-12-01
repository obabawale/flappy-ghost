// Pure game logic for the Flappy Ghost MVP (FR-001–FR-015).
// Shared conventions (plan.md): logical pixels, increasing y is downward,
// and every logic operation is pure — input state is never mutated.
// No DOM, canvas, clock, or randomness is read here (constitution II, IV).

export const PLAY_WIDTH = 640;
export const PLAY_HEIGHT = 480;
export const FLOOR_Y = 450;

/** Downward acceleration in logical pixels per second squared (FR-006). */
export const GRAVITY = 900;

/** Fixed upward speed applied by a flap, in logical pixels per second. */
export const FLAP_VELOCITY_Y = -300;

/** Leftward pipe speed in logical pixels per second (FR-008). */
export const PIPE_SPEED = 120;

/** Fixed simulation step in seconds (plan.md). */
export const TICK_SECONDS = 1 / 120;

const GHOST_START = { x: 110, y: 220, width: 40, height: 40, velocityY: 0 };
const PIPE_START = { x: PLAY_WIDTH, width: 64, gapTop: 140, gapBottom: 320, scored: false };

/**
 * Creates a fresh ready-phase run with zero score (FR-001).
 * Initial and reset states never share mutable objects with prior runs.
 */
export function createInitialState() {
  return {
    phase: 'ready',
    score: 0,
    ghost: { ...GHOST_START },
    pipe: { ...PIPE_START },
  };
}

/**
 * Applies a flap to the ghost: replaces its vertical velocity with the
 * fixed upward flap speed (FR-005), whether it was rising or falling.
 *
 * @param {{ghost: {velocityY: number}}} state Current game state; not mutated.
 * @returns {object} New state with the flapped ghost.
 */
export function flap(state) {
  return {
    ...state,
    ghost: {
      ...state.ghost,
      velocityY: FLAP_VELOCITY_Y,
    },
  };
}

/**
 * Applies one Space press or game-area click (data-model.md transitions):
 * ready/game-over start or restart a fresh active run and apply the first
 * flap (FR-004, FR-015); active play just flaps (FR-005).
 */
export function applyAction(state) {
  if (state.phase === 'active') return flap(state);
  return flap({ ...createInitialState(), phase: 'active' });
}

/**
 * Advances one fixed tick of active play: gravity integration, pipe motion,
 * swept inclusive collision (FR-012), once-per-traversal scoring with
 * collision-wins-tie precedence (FR-010, FR-012), game over (FR-013), and
 * off-screen pipe recycling (FR-009). Non-active phases are unchanged.
 */
export function advanceTick(state) {
  if (state.phase !== 'active') return state;

  const { ghost, pipe } = state;
  // Semi-implicit Euler: update velocity, then move with this tick's velocity.
  const velocityY = ghost.velocityY + GRAVITY * TICK_SECONDS;
  const ghostDy = velocityY * TICK_SECONDS;
  const pipeDx = -PIPE_SPEED * TICK_SECONDS;

  const collisionT = Math.min(
    boundaryCollisionTime(ghost, ghostDy),
    pipeCollisionTime(ghost, pipe, ghostDy, pipeDx),
  );
  const passT = pipe.scored ? Infinity : passTime(ghost, pipe, pipeDx);

  // A collision within the tick ends the run; it wins an equal-time tie
  // with a potential pass, so that pass awards no point (FR-012).
  if (collisionT <= 1 && collisionT <= passT) {
    return {
      ...state,
      phase: 'game-over',
      ghost: { ...ghost, y: ghost.y + ghostDy * collisionT, velocityY },
      pipe: { ...pipe, x: pipe.x + pipeDx * collisionT },
    };
  }

  const passed = passT <= 1;
  const score = passed ? state.score + 1 : state.score;

  // Process this traversal's events before recycling the pair (FR-009).
  let nextPipe = { ...pipe, x: pipe.x + pipeDx, scored: pipe.scored || passed };
  if (nextPipe.x + nextPipe.width <= 0) {
    nextPipe = { ...PIPE_START };
  }

  return {
    ...state,
    score,
    ghost: { ...ghost, y: ghost.y + ghostDy, velocityY },
    pipe: nextPipe,
  };
}

/**
 * Tick-fraction interval [on, off] within [0, 1] during which a linearly
 * moving value satisfies `value(t) <= limit` (or `>=` when atLeast), where
 * value(t) = start + delta * t. Returns null when never satisfied.
 * Inclusive comparison implements inclusive edge/corner contact (FR-012).
 */
function thresholdInterval(start, delta, limit, atLeast) {
  const satisfiedAtStart = atLeast ? start >= limit : start <= limit;
  if (delta === 0) return satisfiedAtStart ? [0, 1] : null;
  const cross = (limit - start) / delta;
  const movingToward = atLeast ? delta > 0 : delta < 0;
  if (movingToward) return cross <= 1 ? [Math.max(0, cross), 1] : null;
  return satisfiedAtStart ? [0, Math.min(1, cross)] : null;
}

/** Earliest tick fraction of inclusive ceiling or floor contact, else Infinity. */
function boundaryCollisionTime(ghost, ghostDy) {
  let t = Infinity;
  const ceiling = thresholdInterval(ghost.y, ghostDy, 0, false);
  if (ceiling) t = ceiling[0];
  const floor = thresholdInterval(ghost.y + ghost.height, ghostDy, FLOOR_Y, true);
  if (floor) t = Math.min(t, floor[0]);
  return t;
}

/**
 * Earliest tick fraction of inclusive contact between the ghost's full
 * display rectangle and either pipe rectangle, else Infinity. The sweep is
 * linear in t: the ghost moves vertically and the pipe horizontally.
 */
function pipeCollisionTime(ghost, pipe, ghostDy, pipeDx) {
  const ghostLeft = ghost.x;
  const ghostRight = ghost.x + ghost.width;

  // Inclusive horizontal-overlap window with the pipe pair.
  const overlapStart = ghostRight >= pipe.x ? 0 : (ghostRight - pipe.x) / pipeDx;
  const overlapEnd = (ghostLeft - (pipe.x + pipe.width)) / pipeDx;
  const window0 = Math.max(0, overlapStart);
  const window1 = Math.min(1, overlapEnd);
  if (window0 > window1) return Infinity;

  // Vertical contact: ghost top at/above gapTop hits the upper pipe;
  // ghost bottom at/below gapBottom hits the lower pipe.
  const upper = thresholdInterval(ghost.y, ghostDy, pipe.gapTop, false);
  const lower = thresholdInterval(ghost.y + ghost.height, ghostDy, pipe.gapBottom, true);

  let t = Infinity;
  for (const interval of [upper, lower]) {
    if (!interval) continue;
    const start = Math.max(window0, interval[0]);
    if (start <= Math.min(window1, interval[1])) t = Math.min(t, start);
  }
  return t;
}

/**
 * Tick fraction at which the ghost's left edge reaches the pair's trailing
 * edge (a pass completes strictly after it), else Infinity (FR-010).
 */
function passTime(ghost, pipe, pipeDx) {
  const pipeRight = pipe.x + pipe.width;
  if (ghost.x > pipeRight) return 0;
  const t = (ghost.x - pipeRight) / pipeDx;
  return t <= 1 ? t : Infinity;
}
