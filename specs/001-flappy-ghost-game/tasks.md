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

- [ ] T001 Obtain and record approval of the Draft MVP in `specs/001-flappy-ghost-game/spec.md` before implementation; have a reviewer resolve the open items in `specs/001-flappy-ghost-game/checklists/gameplay.md` without the implementer marking them on the reviewer's behalf.
- [ ] T002 [P] Create the page and canvas shell in `index.html` and the minimal responsive styles in `styles.css` according to `specs/001-flappy-ghost-game/contracts/ui-and-logic.md`.
- [ ] T003 [P] Create `src/main.mjs` as a browser module with canvas initialization and `src/game-logic.mjs` with an exported, unimplemented flap placeholder; do not implement gameplay behavior yet.
- [ ] T004 Establish dependency-free Node test discovery in `tests/game-logic.test.mjs` using `node:test` and `node:assert/strict`; keep the file ready for one flap test and require no build tools or packages.

## Phase 2: TDD Demonstration (US1)

**Goal**: Demonstrate one complete red-green-refactor cycle for flap behavior.

**Independent test**: Given a ghost moving downward, a flap resets its vertical speed to the
specified upward speed (FR-005; User Story 1, scenario 4).

- [ ] T005 [US1] Write exactly one automated flap test in `tests/game-logic.test.mjs` for FR-005 and User Story 1 scenario 4; run `node --test` and record the expected assertion failure, not a missing-module or import failure, in `specs/001-flappy-ghost-game/tasks.md`.
- [ ] T006 [US1] Add only the minimum flap implementation needed by T005 in `src/game-logic.mjs`, then run `node --test` and record the passing result in `specs/001-flappy-ghost-game/tasks.md`.
- [ ] T007 [US1] Refactor the flap slice only if useful while preserving its test in `src/game-logic.mjs` and `tests/game-logic.test.mjs`; rerun `node --test` and record the refactor-stage result in `specs/001-flappy-ghost-game/tasks.md` without weakening the test.

## Phase 3: Remaining Game Implementation (US1, US2, US3)

**Goal**: Deliver the complete playable MVP in one shared implementation task.

**Independent story checks**:

- **US1**: Start using either control; observe gravity, flap, and the ready display.
- **US2**: Observe a pipe traversal and recycle; a valid pass scores once per traversal.
- **US3**: Collide with each boundary or a pipe; confirm game over and restart with score reset.

- [ ] T008 [US1] Implement the remaining US1, US2, and US3 MVP together in `src/game-logic.mjs`, `src/main.mjs`, `index.html`, and `styles.css`: gravity, timed movement, one reusable pipe pair, swept inclusive collision, scoring and precedence, all game states, restart, canvas presentation, and keyboard/mouse controls per `specs/001-flappy-ghost-game/plan.md` and `specs/001-flappy-ghost-game/contracts/ui-and-logic.md`. For each remaining behavioral slice, first add a failing requirement-and-scenario-traced test to `tests/game-logic.test.mjs`, observe the intended failure, implement only enough to pass, refactor with tests passing, and record red/green/refactor evidence in `specs/001-flappy-ghost-game/tasks.md`; never weaken a test to pass. Implement the canonical fields and constraints cited below.

  - [data-model.md: Run.phase](data-model.md), [data-model.md: Run.score](data-model.md), [data-model.md: Run.ghost](data-model.md), [data-model.md: Run.pipe](data-model.md).
  - [data-model.md: Ghost.x](data-model.md), [data-model.md: Ghost.y](data-model.md), [data-model.md: Ghost.width](data-model.md), [data-model.md: Ghost.height](data-model.md), [data-model.md: Ghost.velocityY](data-model.md).
  - [data-model.md: Pipe Pair.x](data-model.md), [data-model.md: Pipe Pair.width](data-model.md), [data-model.md: Pipe Pair.gapTop](data-model.md), [data-model.md: Pipe Pair.gapBottom](data-model.md), [data-model.md: Pipe Pair.scored](data-model.md).

## Phase 4: Validation and Cross-Cutting Review

- [ ] T009 Run `node --test` against `tests/game-logic.test.mjs`; ensure the flap test and additional TDD coverage pass and preserve traceability to `specs/001-flappy-ghost-game/spec.md`.
- [ ] T010 Serve `index.html` over local HTTP and carry out the supported-browser, viewport, control, gameplay, and latency checks in `specs/001-flappy-ghost-game/quickstart.md`; record any unavailable or inconclusive checks in `specs/001-flappy-ghost-game/tasks.md` rather than marking them passed.
- [ ] T011 Review `src/game-logic.mjs`, `src/main.mjs`, `index.html`, `styles.css`, and `tests/game-logic.test.mjs` for constitution compliance, dependency constraints, requirement-to-scenario traceability, and absence of out-of-scope features.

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