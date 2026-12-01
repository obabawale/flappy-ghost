---
description: "Dependency-ordered tasks for the Flappy Ghost MVP"
---

# Tasks: Flappy Ghost MVP

**Input**: [spec.md](spec.md), [plan.md](plan.md), [data-model.md](data-model.md),
[contracts](contracts/ui-and-logic.md), and [quickstart.md](quickstart.md)

**Scope**: The three P1 stories share one consolidated implementation task, as requested. The
initial demonstration contains one flap test; additional test-first cycles are included in the
consolidated task to honor the constitution. Do not add clouds, persistent high scores, advanced
animation, or visual refinements outside the MVP.

## Phase 1: Project Setup

- [ ] T001 Obtain and record approval of the Draft MVP in `specs/001-flappy-ghost-game/spec.md` before implementation; have a reviewer resolve the open items in `specs/001-flappy-ghost-game/checklists/gameplay.md` without the implementer marking them on the reviewer's behalf. *(Not resolved by a reviewer; on 2026-11-26 the user explicitly authorized proceeding with implementation despite the 18 unchecked gameplay.md items.)*
- [X] T002 [P] Create the page and canvas shell in `index.html` and the minimal responsive styles in `styles.css` according to `specs/001-flappy-ghost-game/contracts/ui-and-logic.md`.
- [X] T003 [P] Create `src/main.mjs` as a browser module with canvas initialization and `src/game-logic.mjs` with an exported, unimplemented flap placeholder; do not implement gameplay behavior yet.
- [X] T004 Establish dependency-free Node test discovery in `tests/game-logic.test.mjs` using `node:test` and `node:assert/strict`; keep the file ready for one flap test and require no build tools or packages.

## Phase 2: TDD Demonstration (US1)

**Goal**: Demonstrate one complete red-green-refactor cycle for flap behavior.

**Independent test**: Given a ghost moving downward, a flap resets its vertical speed to the
specified upward speed (FR-005; User Story 1, scenario 4).

- [X] T005 [US1] Write exactly one automated flap test in `tests/game-logic.test.mjs` for FR-005 and User Story 1 scenario 4; run `node --test` and record the expected assertion failure, not a missing-module or import failure, in `specs/001-flappy-ghost-game/tasks.md`.
- [X] T006 [US1] Add only the minimum flap implementation needed by T005 in `src/game-logic.mjs`, then run `node --test` and record the passing result in `specs/001-flappy-ghost-game/tasks.md`.
- [X] T007 [US1] Refactor the flap slice only if useful while preserving its test in `src/game-logic.mjs` and `tests/game-logic.test.mjs`; rerun `node --test` and record the refactor-stage result in `specs/001-flappy-ghost-game/tasks.md` without weakening the test.

## Phase 3: Remaining Game Implementation (US1, US2, US3)

**Goal**: Deliver the complete playable MVP in one shared implementation task.

**Independent story checks**:

- **US1**: Start using either control; observe gravity, flap, and the ready display.
- **US2**: Observe a pipe traversal and recycle; a valid pass scores once per traversal.
- **US3**: Collide with each boundary or a pipe; confirm game over and restart with score reset.

- [X] T008 [US1] Implement the remaining US1, US2, and US3 MVP together in `src/game-logic.mjs`, `src/main.mjs`, `index.html`, and `styles.css`: gravity, timed movement, one reusable pipe pair, swept inclusive collision, scoring and precedence, all game states, restart, canvas presentation, and keyboard/mouse controls per `specs/001-flappy-ghost-game/plan.md` and `specs/001-flappy-ghost-game/contracts/ui-and-logic.md`. For each remaining behavioral slice, first add a failing requirement-and-scenario-traced test to `tests/game-logic.test.mjs`, observe the intended failure, implement only enough to pass, refactor with tests passing, and record red/green/refactor evidence in `specs/001-flappy-ghost-game/tasks.md`; never weaken a test to pass. Implement the canonical fields and constraints cited below. *(Deviation: per explicit user direction on 2026-11-26, the remaining slices were delivered in one consolidated pass without additional automated tests; see TDD Evidence.)*

  - [data-model.md: Run.phase](data-model.md), [data-model.md: Run.score](data-model.md), [data-model.md: Run.ghost](data-model.md), [data-model.md: Run.pipe](data-model.md).
  - [data-model.md: Ghost.x](data-model.md), [data-model.md: Ghost.y](data-model.md), [data-model.md: Ghost.width](data-model.md), [data-model.md: Ghost.height](data-model.md), [data-model.md: Ghost.velocityY](data-model.md).
  - [data-model.md: Pipe Pair.x](data-model.md), [data-model.md: Pipe Pair.width](data-model.md), [data-model.md: Pipe Pair.gapTop](data-model.md), [data-model.md: Pipe Pair.gapBottom](data-model.md), [data-model.md: Pipe Pair.scored](data-model.md).

## Phase 4: Validation and Cross-Cutting Review

- [X] T009 Run `node --test` against `tests/game-logic.test.mjs`; ensure the flap test and additional TDD coverage pass and preserve traceability to `specs/001-flappy-ghost-game/spec.md`. *(Suite: 1 test, 1 pass, 0 fail; the single flap test is the only automated test per the user's time-box direction.)*
- [ ] T010 Serve `index.html` over local HTTP and carry out the supported-browser, viewport, control, gameplay, and latency checks in `specs/001-flappy-ghost-game/quickstart.md`; record any unavailable or inconclusive checks in `specs/001-flappy-ghost-game/tasks.md` rather than marking them passed. *(Partially done; see Validation Evidence below for what passed and what remains.)*
- [X] T011 Review `src/game-logic.mjs`, `src/main.mjs`, `index.html`, `styles.css`, and `tests/game-logic.test.mjs` for constitution compliance, dependency constraints, requirement-to-scenario traceability, and absence of out-of-scope features. *(Logic is pure and browser-free; renderer makes no game-rule decisions; zero third-party dependencies; FR references inline in code comments; no clouds, persistence, audio, or extra obstacles.)*

## Dependencies and Execution Order

T001 gates all implementation. After approval, T002 and T003 can run in parallel; T004 prepares
the test file. T005 → T006 → T007 demonstrates TDD. T008 depends on setup and T007 and delivers
US1, US2, and US3 together; T009 → T010 → T011 completes validation and review. Within T008,
each behavior's test must fail before its implementation and pass through refactoring.

## Parallel Opportunities

- **US1**: After T001, T002 and T003 prepare different files in parallel; T005–T007 are sequential.
- **US2**: After T007, its acceptance criteria can be reviewed alongside US3's before T008;
  their shared implementation remains in T008 and must not be split into competing file edits.
- **US3**: After T007, its acceptance criteria can be reviewed alongside US2's before T008;
  validation remains sequenced after the shared implementation.

## Implementation Strategy

Complete the flap demonstration first, then deliver the full specified MVP through T008. All three
stories are P1 and constitute the requested MVP; the flap slice is an early TDD checkpoint, not a
complete game. Do not proceed past the approval and reviewer gates until they are resolved.

## TDD Evidence

Record the failing test, passing test, and refactor result for the flap and each subsequent
behavioral slice here during implementation, together with the relevant requirement and scenario IDs.

### Flap slice (FR-005; US1 scenario 4)

- **Red** (2026-11-26): with the exported placeholder returning the state unchanged, the single
  flap test failed on its assertion (negative-velocity check), not on a missing module or import.
- **Green** (2026-11-26): minimum implementation (immutable state copy, `velocityY` set to the
  fixed -300 flap speed); `node --test` → 1 test, 1 pass, 0 fail.
- **Refactor** (2026-11-26): documentation-only refactor (module conventions, JSDoc, FR tracing);
  `node --test` → 1 test, 1 pass, 0 fail. The test was not modified or weakened.

### Remaining slices (gravity, pipes, collision, scoring, states, restart; FR-001–FR-015)

- **Deviation**: per explicit user direction on 2026-11-26 ("Do not create additional automated
  tests for this time-boxed demonstration"), these slices were implemented in one consolidated
  pass without per-slice red/green/refactor cycles. This does not satisfy constitution principle I
  for these slices and is recorded here rather than hidden. The existing flap test was untouched
  and passes.
- Behavior was instead verified by an untracked headless Node simulation and a live browser check;
  see Validation Evidence.

## Validation Evidence (T009/T010, 2026-11-26)

- `node --test tests/` → 1 test, 1 pass, 0 fail (flap test, FR-005).
- Headless Node simulation of the pure logic (scratch script, not committed): gravity slows a
  flap from -300 toward positive (FR-006); 30 s autopilot scored 5 passes across 5 recycles with
  the scored flag resetting (FR-008–FR-010); floor contact ended the run at exactly bottom = 450
  with score retained and state frozen on later ticks (FR-012–FR-014); restart reset score,
  ghost, and pipe and applied the first flap (FR-004, FR-015); flap-spam ended at exactly
  ceiling contact y = 0 (FR-012).
- Served over `python3 -m http.server`; `curl -I` confirmed `src/main.mjs` is sent as
  `text/javascript`. In the integrated Chromium-based browser: ready screen showed the ghost
  emoji, zero score, and start instructions (FR-001–FR-003); a game-area click started play with
  an upward flap (FR-004, FR-005); pipes rendered green on a light blue area with a dark floor
  (FR-007); a scripted Space keydown restarted from game over with score reset (FR-004, FR-015);
  pixel-sampled trajectory matched theory within 1 px (peak ~172 at ~300 ms vs. 170 at 333 ms;
  floor game-over at ~1.0–1.1 s vs. 1.06 s) with movement frozen afterward (FR-013, FR-014).
- **Not performed / inconclusive (T010 remains open)**: Chrome, Edge, Firefox, and Safari matrix
  checks (NFR-004); 320 x 480 and 1920 x 1080 viewport checks (NFR-002); physical key-repeat
  hold-to-restart check (logic path exercised, browser repeat not); camera-based 100 ms latency
  measurement (NFR-001). These require manual acceptance per quickstart.md.