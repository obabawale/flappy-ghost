# Feature Specification: Flappy Ghost MVP

**Feature Branch**: `main` (no feature branch created)

**Created**: 2026-11-26

**Status**: Draft

**Input**: A browser-based arcade game in which a ghost flies through gaps in moving green pipes.

## Clarifications

### Session 2026-11-26

- Q: How should a flap affect the ghost's movement? → A: Each flap resets the ghost to the same upward speed; gravity then slows its rise and pulls it downward.
- Q: What part of the ghost should count when it touches a pipe, ceiling, or floor? → A: Use the ghost's rectangular display area, including transparent space inside it.
- Q: What should happen if the player holds down Space during play or through a collision? → A: Space key repeat can trigger additional flaps and restart after game over.
- Q: Which desktop browsers must the game support? → A: Current stable Chrome, Edge, Firefox, and Safari.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Start and Fly (Priority: P1)

As a player, I want to start a game and control a ghost with Space or a mouse click so that I can
fly through the play area.

**Why this priority**: Starting and controlling the ghost is the foundation of the game.

**Independent Test**: Open the game, start it with each supported control, and observe the ghost
fall and flap. Confirm the ready screen and visual elements are present before play.

**Acceptance Scenarios**:

1. **Given** a newly opened game, **When** the ready screen is displayed, **Then** it shows a ghost
   emoji toward the left, a score of zero, and instructions to press Space or click to start.
   (FR-001, FR-002, FR-003)
2. **Given** the ready screen, **When** the player presses Space or clicks in the game area,
   **Then** gameplay starts and that input makes the ghost flap upward. (FR-004, FR-005)
3. **Given** active gameplay and no new flap input, **When** time passes, **Then** gravity slows
  any upward movement and accelerates the ghost downward. (FR-006)
4. **Given** active gameplay, **When** the player presses Space or clicks in the game area,
  **Then** the ghost's upward speed resets to the same flap speed, whether it was rising or
  falling. (FR-005)
5. **Given** the game is displayed, **When** the player views the play area, **Then** its background
   is light blue, its pipes are simple green rectangles, and its floor is a dark strip. (FR-007)
6. **Given** active gameplay and Space is held down, **When** a repeated Space input occurs,
  **Then** it triggers another flap. (FR-005)

### User Story 2 - Navigate Pipes and Score (Priority: P1)

As a player, I want to fly through moving pipe gaps and earn points so that I can measure my
progress during a run.

**Why this priority**: Obstacles and scoring provide the primary arcade challenge.

**Independent Test**: Start a run, observe the pipe pair move and recycle, and guide the ghost
through the gap to verify the displayed score.

**Acceptance Scenarios**:

1. **Given** active gameplay, **When** time passes, **Then** one pair of green pipes with a gap
   moves from right to left. (FR-008)
2. **Given** a pipe pair has completely left the left edge, **When** it is repositioned,
   **Then** the same pair returns at the right side with a passable gap and moves left again.
   (FR-009)
3. **Given** a pipe pair has not yet been scored, **When** the ghost's entire rectangular display
  area passes its trailing edge without a collision, **Then** the displayed score increases by
  exactly one. (FR-010, FR-011)
4. **Given** a pipe pair has already been scored during its current traversal, **When** gameplay
   continues before it is repositioned, **Then** it awards no additional points. (FR-010)
5. **Given** a scored pipe pair has been repositioned, **When** the ghost successfully passes it
   again, **Then** it can award exactly one new point. (FR-009, FR-010)

### User Story 3 - End and Restart a Run (Priority: P1)

As a player, I want collisions to end the run and to restart afterward so that I can try again.

**Why this priority**: Clear failure and replay complete the essential game loop.

**Independent Test**: Collide with each obstacle or boundary, confirm the game-over state and
score, then restart using each supported control.

**Acceptance Scenarios**:

1. **Given** active gameplay, **When** any part of the ghost's rectangular display area touches
  either pipe, **Then** the run ends and the game-over screen appears. (FR-012, FR-013)
2. **Given** active gameplay, **When** any part of the ghost's rectangular display area touches
  the ceiling or floor, **Then** the run ends and the game-over screen appears. (FR-012, FR-013)
3. **Given** the game-over screen, **When** the player sees the completed run, **Then** the final
  score remains visible, movement and scoring are stopped, and instructions to press Space or
  click to restart are shown. (FR-011, FR-014)
4. **Given** the game-over screen, **When** the player presses Space or clicks in the game area,
   **Then** a fresh run starts with score zero, the ghost and pipe pair reset to their starting
   positions, and the input makes the ghost flap upward. (FR-004, FR-005, FR-015)
5. **Given** the ghost reaches a pipe pair's trailing edge at the same instant it touches a pipe
  or boundary, **When** the collision ends the run, **Then** that pass awards no point. (FR-012)
6. **Given** Space remains held when a collision ends a run, **When** a repeated Space input occurs
  on the game-over screen, **Then** it starts a fresh run and performs its first flap. (FR-004, FR-005)

### Edge Cases

- The ghost's rectangular display area includes any transparent space inside it. Touching a pipe,
  ceiling, or floor with any part of that area counts as a collision, including at a corner or gap edge.
- If a collision and a potential pipe pass occur simultaneously, the collision ends the run and
  no point is awarded for that pass.
- A pipe pair cannot score again until it has been repositioned for a new traversal.
- A game-over run remains stopped until a subsequent restart input; the collision itself does not
  restart the game. A repeated Space input while the key remains held is a valid restart input.
- Restarting after a zero-point or higher-scoring run always starts at zero.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The game MUST initially show a ready-to-play screen.
- **FR-002**: The player character MUST be represented by a ghost emoji (👻) positioned toward the
  left side of the play area.
- **FR-003**: The ready screen MUST instruct the player to press Space or click to start.
- **FR-004**: A Space press, including a repeated Space input, or click in the game area MUST start
  a run from ready or game over.
- **FR-005**: Each supported start, restart, or active-play input MUST reset the ghost's movement
  to the same upward flap speed, whether it was rising or falling. Repeated Space inputs while
  the key is held MUST each trigger a flap during active play.
- **FR-006**: During active gameplay, gravity MUST continuously accelerate the ghost downward,
  slowing its rise and then pulling it downward.
- **FR-007**: The game MUST display a light blue background, simple green rectangular pipes, and
  a dark floor strip.
- **FR-008**: During active gameplay, one pair of pipes with a gap MUST move from right to left.
- **FR-009**: Once the pair fully leaves the left side, it MUST be repositioned at the right side
  with a gap large enough for the ghost to pass, and its scoring eligibility MUST reset.
- **FR-010**: The game MUST award exactly one point when the ghost's entire rectangular display
  area passes the trailing edge of a pipe pair without collision, and no more than one point per
  traversal of that pair.
- **FR-011**: The current score MUST be visible during play and the final score on game over.
- **FR-012**: Contact between any part of the ghost's rectangular display area, including its
  transparent space, and either pipe, the ceiling, or the floor MUST be detected as a collision.
  A simultaneous collision takes precedence over a potential point.
- **FR-013**: Any collision MUST end active gameplay and show a game-over screen.
- **FR-014**: The game-over screen MUST stop movement and scoring and instruct the player to press
  Space or click to restart.
- **FR-015**: Restarting MUST reset the score to zero and restore the ghost and pipe pair to their
  starting positions before the fresh run begins.

### Non-Functional Requirements

- **NFR-001 - Input responsiveness**: In a supported browser under normal operation, a flap MUST
  produce a visible upward response within 100 milliseconds of a Space press or game-area click.
- **NFR-002 - Display clarity**: At viewport sizes of 320 x 480 and 1920 x 1080 pixels, the ghost,
  pipes, score, floor, and applicable start or restart instructions MUST remain visible without
  scrolling to play; score and instruction text MUST NOT overlap or obscure the play area.
- **NFR-003 - Control parity**: Both Space and mouse click MUST support starting, flapping, and
  restarting with the same game outcomes.
- **NFR-004 - Browser support**: The game MUST support the current stable desktop versions of
  Chrome, Edge, Firefox, and Safari.

### Key Entities

- **Run**: One attempt, with a ready, active, or game-over state and a current score.
- **Ghost**: The player character, with a position and motion affected by gravity and flaps.
- **Pipe pair**: A moving pair of obstacles with a gap and a scoring status for its current traversal.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In acceptance testing in each supported browser, 100% of attempts to start and restart
  using either supported control enter an active run with score zero.
- **SC-002**: In acceptance testing, 100% of successful pipe-pair passes award exactly one point;
  repeated observations of the same traversal award no extra points.
- **SC-003**: In acceptance testing, 100% of contacts with either pipe, the ceiling, or the floor
  end the run and display the final score and restart instructions.
- **SC-004**: At both specified viewport sizes, required play elements and state-appropriate
  instructions are visible without text overlap, obscuring the play area, or scrolling.
- **SC-005**: In a usability test, at least 90% of participants can start, flap, and restart using
  the on-screen instructions without external assistance.

## Assumptions

- A single player uses a browser with a keyboard and mouse; touch-specific controls are outside
  this MVP.
- A start or restart input also performs the first flap; a restart begins active play immediately.
- The pipe gap is always large enough for the ghost to pass. Exact game speed, gap size, and
  motion tuning will be determined later without adding functionality.
- The score lasts for the current run only; persistent records, audio, levels, and additional
  obstacles are outside this MVP.
- The browser provides the ghost emoji; its exact appearance may vary by platform.