# UI and Logic Contracts: Flappy Ghost MVP

## Player-Facing Contract

- Ready: show the ghost, zero score, and instructions to press Space or click to start.
- Active: show the ghost, one green pipe pair, dark floor, and current score. Space keydown,
  including browser repeats, and a game-area click each trigger a flap.
- Game over: freeze play, show the final score and instructions to press Space or click to restart.
  A subsequent repeated Space keydown is a valid restart input.
- Start and restart enter active play immediately and apply the initiating input's flap. Restart
  restores score and positions; a collision itself never constitutes the restart input.
- Show a light blue play area; retain readable controls and a visible play area at 320 x 480 and
  1920 x 1080 without scrolling or text obscuring gameplay.

## Logic Boundary

The logic module exposes operations equivalent to the following; names may be finalized during
implementation without changing the observable behavior:

| Operation | Inputs | Output and guarantees |
|-----------|--------|-----------------------|
| Create initial state | Explicit configuration, including initial geometry and tuning | Fresh `ready` state and zero score; no browser access. |
| Apply control action | Current state and one action | Updated state; ready/game-over starts or restarts and flaps; active flaps. |
| Advance one tick | Current state and explicit fixed duration | Updated state, including physics, time-ordered collisions and pass, and pipe recycling. |

All state transitions are deterministic for the same state, configuration, actions, and tick
durations. Treat input state as immutable or return independent new state so tests and restarts do
not share accidental mutations. No operation reads browser globals, wall-clock time, or randomness.

## Browser Adapter Boundary

- Render the logic state's ghost rectangle with the platform ghost emoji and render pipes using the
  same geometry. The full fixed ghost display rectangle defines collision, not emoji pixels.
- Use one monotonic time basis for animation and input receipt. Advance due ticks before applying
  an input; do not apply the input to simulated time preceding its receipt. A fresh run resets
  accumulated time so it starts from the initial state.
- Use Space `keydown` events including repeats; prevent default Space scrolling when the game owns
  keyboard input. Handle clicks only in the game area. Do not turn a single collision into an input.
- Clamp and reset animation timing as specified in [plan.md](../plan.md). The renderer must not
  make game-rule or scoring decisions independently of the logic module.