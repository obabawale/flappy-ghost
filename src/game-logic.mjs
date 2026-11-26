// Flap velocity per plan.md: -300 logical pixels/s (increasing y is downward).
export const FLAP_VELOCITY_Y = -300;

export function flap(state) {
  return {
    ...state,
    ghost: {
      ...state.ghost,
      velocityY: FLAP_VELOCITY_Y,
    },
  };
}
