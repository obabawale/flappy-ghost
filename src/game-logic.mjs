// Shared conventions (plan.md): logical pixels, increasing y is downward,
// and every logic operation is pure — input state is never mutated.

/** Fixed upward speed applied by a flap, in logical pixels per second. */
export const FLAP_VELOCITY_Y = -300;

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
