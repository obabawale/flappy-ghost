# Research: Flappy Ghost MVP

## Module and Browser Delivery

**Decision**: Use native `.mjs` modules and HTML/CSS/Canvas, served over local HTTP for validation.

**Rationale**: The requested architecture needs no runtime dependencies or build step. Native
modules require an appropriate JavaScript MIME type; local file URLs can fail module loading.

**Alternatives considered**: A bundler or framework adds prohibited dependencies and setup; relying
on `file:` URLs is not portable across the supported browsers.

## Simulation and Input

**Decision**: Use `requestAnimationFrame` to drive a 1/120 s fixed-step simulation. Clamp a frame
to 100 ms, limit it to 12 steps, discard excess backlog, and reset the clock after a hidden tab
returns. Process elapsed simulation before a newly received input; accept repeated Space keydowns.

**Rationale**: Fixed steps and explicit inputs make rules reproducible in Node. Bounded catch-up
avoids large jumps or stalls; processing input at receipt avoids applying it to past simulation.

**Alternatives considered**: Unbounded variable time steps can tunnel through obstacles; running
unlimited catch-up after a stall can make the interface unresponsive. Suppressing repeats would
contradict the clarified specification.

## Collision and Scoring

**Decision**: Use inclusive swept axis-aligned rectangles with the whole ghost display rectangle,
including transparent space. Order collision and pass events within a tick; collision wins ties.

**Rationale**: Sweeps detect brief contacts and edge/corner touches even when neither endpoint
overlaps. Time ordering preserves a point earned before a later collision while rejecting tied passes.

**Alternatives considered**: Endpoint overlap can miss crossings; pixel-perfect emoji collision is
platform-dependent and contradicts the selected rectangular area.

## Test Runner and Traceability

**Decision**: Use a supported Node 24 LTS or later with `node --test`, `node:test`, and built-in
assertions. Track requirement and acceptance scenario IDs alongside tests and review evidence.

**Rationale**: The built-in runner supports `.test.mjs` discovery and satisfies the constitution
without an external framework. Node 24 LTS is a currently supported baseline for this plan.

**Alternatives considered**: Third-party test runners violate the requested constraint; using an
unsupported old Node release adds avoidable maintenance risk.

## Browser Acceptance and Latency

**Decision**: Test current stable desktop Chrome, Edge, Firefox, and Safari. For the 100 ms target,
measure physical input to first visibly upward ghost movement with a high-frame-rate camera under
the repeatable conditions in [quickstart.md](quickstart.md).

**Rationale**: Measuring only handler-to-draw time does not establish when the player sees a change.
Capturing the input and display together provides a directly observable latency measurement.

**Alternatives considered**: Browser timestamps and paint metrics are useful diagnostics but do
not by themselves prove the frame containing upward movement was presented.

## References

- [Animation frame timing](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [2D collision detection](https://developer.mozilla.org/en-US/docs/Games/Techniques/2D_collision_detection)
- [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [Node.js test runner](https://nodejs.org/api/test.html)