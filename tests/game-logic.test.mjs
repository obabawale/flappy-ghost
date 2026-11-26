// Flap test for FR-005 / User Story 1 scenario 4 (specs/001-flappy-ghost-game/spec.md)
import test from 'node:test';
import assert from 'node:assert/strict';

import { flap } from '../src/game-logic.mjs';

test('flap gives a ghost with zero vertical velocity a negative (upward) velocity without mutating the original state', () => {
  const state = {
    ghost: {
      velocityY: 0,
    },
  };
  const snapshot = JSON.parse(JSON.stringify(state));

  const next = flap(state);

  assert.ok(
    next.ghost.velocityY < 0,
    `expected negative vertical velocity after flap, got ${next.ghost.velocityY}`
  );
  assert.deepEqual(state, snapshot, 'flap must not mutate the input state');
});
