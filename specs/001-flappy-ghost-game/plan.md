# Implementation Plan: Flappy Ghost MVP

**Branch**: `001-flappy-ghost-game` | **Date**: 2026-11-26 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-flappy-ghost-game/spec.md`

## Summary

Build the specified single-player browser game using a canvas, a dependency-free browser adapter,
and deterministic game logic independently testable with Node. A fixed-step simulation manages
movement, swept collision detection, scoring, and restarts; the browser adapter renders and passes
Space and mouse inputs to the logic. No application code is produced by this planning phase.

## Technical Context

**Language/Version**: Vanilla JavaScript ES modules (`.mjs`); Node.js 24 LTS or later for tests.

**Primary Dependencies**: None; browser Canvas and animation APIs and Node built-ins only.

**Storage**: In-memory current-run state only; no persistence.

**Testing**: `node --test` with `node:test` and `node:assert/strict`; manual browser acceptance.

**Target Platform**: Current stable desktop Chrome, Edge, Firefox, and Safari.

**Project Type**: Single-page, browser-based arcade game.

**Performance Goals**: Visible response within 100 ms under the test conditions in
[quickstart.md](quickstart.md); simulation step of 1/120 s.

**Constraints**: No framework, game engine, third-party testing framework, external runtime
dependency, bundler, or build tool. Serve native modules over local HTTP for browser validation.

**Scale/Scope**: One player, one reusable pipe pair, one score, and ready/active/game-over states.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Pre-research and post-design assessment |
|-----------|-----------------------------------------|
| TDD | PASS: Plan red, green, and refactor evidence for each behavior; never weaken tests to pass. |
| Separate logic | PASS: `src/game-logic.mjs` contains rules; `src/main.mjs` owns canvas and events. |
| Maintainable modules | PASS: Two cohesive native ES modules with explicit responsibilities. |
| Independent tests | PASS: Pure logic receives time and inputs; it uses no browser globals. |
| Node testing | PASS: `node --test` and Node's built-in assertions. |
| Minimal dependencies | PASS: No third-party dependencies, build tools, or game engine. |
| Traceability | PASS for planning: map each implementation and test to a requirement and scenario. |
| Approved MVP | CONDITIONAL: The spec is marked Draft. Obtain its approval before implementation; do not extend its scope. |

No design violations require a complexity exception. The approval condition is an implementation
gate, not a claim that the draft has already been approved.

## Project Structure

### Documentation (this feature)

```text
specs/001-flappy-ghost-game/
  spec.md
  plan.md
  research.md
  data-model.md
  contracts/ui-and-logic.md
  quickstart.md
  tasks.md                     # Future /speckit-tasks output, not created here
```

### Source Code (repository root)

```text
index.html                     # Canvas and score/instruction UI
styles.css                     # Page, responsive canvas, and readable status styling
src/
  game-logic.mjs               # Pure state, physics, collision, scoring, and restart
  main.mjs                     # Browser input, animation timing, canvas rendering, UI
tests/
  game-logic.test.mjs          # Node tests, including the requested flap test
```

**Structure Decision**: Use the exact requested flat page and two-module split. Keep all automated
logic tests in the existing planned test file; no package manifest is required for `.mjs` or
`node --test`.

### Component Responsibilities

- `index.html`: Provide a labeled canvas and score/status/instruction elements outside the play
  area so text does not obscure gameplay.
- `styles.css`: Provide the light blue play area, dark floor presentation, responsive sizing, and
  readable non-overlapping UI at both specified viewport sizes. Pipes are drawn by the renderer.
- `src/game-logic.mjs`: Create and advance state, handle start/flap/restart actions, compute gravity,
  pipe movement, inclusive collision and pass events, and recycle the pair. It receives inputs and
  elapsed simulation time explicitly; it must not read the DOM, canvas, clock, or random globals.
- `src/main.mjs`: Load the logic module, own `requestAnimationFrame`, translate Space keydown
  (including repeats) and game-area clicks into actions, prevent Space scrolling while playing,
  render the emoji and pipe geometry, and update status and score. Do not ignore repeat events.
- `tests/game-logic.test.mjs`: Exercise the pure logic with `node:test`, including a focused flap
  behavior test and the additional acceptance risks below.

### State, Physics, and Collision

The detailed state and transitions are in [data-model.md](data-model.md); interfaces and input
ordering are in [contracts/ui-and-logic.md](contracts/ui-and-logic.md).

- Use a 640 x 480 logical play area with the floor at y = 450; ghost rectangle 40 x 40 at x = 110,
  y = 220; pipe width 64, starting x = 640, gap y = 140 to 320. These are initial tuning values,
  not new features; preserve a passable gap and viewport requirements when tuning.
- Use gravity 900 logical pixels/s², flap velocity -300 pixels/s, and pipe speed 120 pixels/s.
  Increasing y is downward. Each 1/120 s tick updates vertical velocity by gravity and advances
  position with that tick's velocity; a flap replaces vertical velocity with the fixed flap speed.
  The pipe advances left by speed times tick duration.
- Drive fixed simulation ticks from animation timestamps. Clamp frame elapsed time to 100 ms,
  execute at most 12 ticks, discard excess backlog, and reset timing on visibility return. This
  avoids giant jumps after stalls; no simulation runs outside the active state.
- Before applying an input, advance only the ticks due through the input's monotonic receipt time;
  then apply the input. Preserve the remaining fractional tick, resetting the accumulator when a
  fresh run begins. Never retroactively apply a newly received flap to earlier simulated time.
- Sweep the ghost's full rectangular display area relative to both pipe rectangles and the ceiling
  and floor across each linear tick. Inclusive edge and corner contact is a collision. Compare
  pass and collision times; score an earlier pass, but a collision wins a simultaneous tie.
  Process the old pair's events before recycling it when its right edge leaves the play area.
- A pass occurs once when the ghost's left edge strictly exceeds the pair's right edge without a
  prior collision; recycling resets its scored flag and places the same passable gap at the right.
  Collision stops the run, retains its score, and prevents later events in that run.

### Testing Strategy

1. Before coding, confirm approval of the draft specification and record requirement/scenario IDs.
2. For each behavioral slice, write a failing test, observe the intended failure, add only the
   minimum implementation, then refactor with all tests passing. Record red/green/refactor evidence.
3. Use `node --test` for initial state; flap from rising and falling; gravity; pipe movement and
   recycling; inclusive pipe/corner/ceiling/floor collision and swept high-speed contact; score
   once, reuse, strict edge crossing, and collision/pass ordering; game-over freeze; and reset.
4. Manually verify Canvas layout, both inputs including Space repeats, start/restart first flap,
   score/status, viewport sizes, and the supported browser matrix using [quickstart.md](quickstart.md).
5. Link test names or adjacent traceability documentation to `FR-001` through `FR-015` and the
   corresponding acceptance scenarios. Browser-only presentation and controls are acceptance checks.

## Complexity Tracking

No constitution violations or exceptions are proposed. Swept collision is necessary to satisfy
contact detection when an object crosses an edge between ticks; endpoint-only overlap is insufficient.