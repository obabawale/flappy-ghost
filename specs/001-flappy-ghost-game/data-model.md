# Data Model: Flappy Ghost MVP

All values are in memory. Logical coordinates use x increasing right and y increasing down; time
is in seconds. See [plan.md](plan.md) for initial constants and tick integration.

## Run

| Field | Meaning and constraints |
|-------|-------------------------|
| `phase` | `ready`, `active`, or `game-over`. |
| `score` | Non-negative integer; starts at zero and is retained on game over. |
| `ghost` | Exactly one ghost state. |
| `pipe` | Exactly one reusable pipe pair. |

## Ghost

| Field | Meaning and constraints |
|-------|-------------------------|
| `x`, `y` | Top-left of the fixed display rectangle in logical pixels; x remains toward the left. |
| `width`, `height` | Positive display dimensions; the full rectangle, including transparent space, is the collision area. |
| `velocityY` | Signed vertical speed; flap resets it to the fixed negative flap velocity. |

## Pipe Pair

| Field | Meaning and constraints |
|-------|-------------------------|
| `x`, `width` | Left edge and positive width of both rectangles. |
| `gapTop`, `gapBottom` | Gap bounds, with enough clearance for the entire ghost rectangle. |
| `scored` | Boolean; false at start and after recycle, true after one successful pass. |

The upper pipe spans from the ceiling to `gapTop`; the lower pipe spans from `gapBottom` to the
top of the floor. A pair is recycled only after its right edge is left of the play area.

## State Transitions

| Current phase | Event | Result |
|---------------|-------|--------|
| `ready` | Space input or game-area click | Reset initial run state, enter `active`, apply first flap. |
| `active` | Space input or game-area click | Reset vertical velocity to flap speed; Space repeats count. |
| `active` | Tick with no collision | Move ghost and pipe; award a valid earlier pass once; recycle off-screen pair. |
| `active` | Collision | Enter `game-over`, retain score, stop subsequent motion and scoring. |
| `game-over` | Space input or game-area click | Reset score, ghost, and pipe; enter `active`, apply first flap. A repeated Space input is valid. |
| `ready` or `game-over` | Tick without input | Leave game state unchanged. |

Within an active tick, process swept collision and pass events chronologically; collision wins an
equal-time tie. Never award a pass after a collision. Initial and reset states cannot share mutable
objects with prior runs.