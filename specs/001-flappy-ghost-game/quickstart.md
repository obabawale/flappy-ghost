# Quickstart Validation: Flappy Ghost MVP

This guide is for use after implementation and specification approval. The application files and
tests do not exist yet. See [plan.md](plan.md), [data-model.md](data-model.md), and
[UI and logic contracts](contracts/ui-and-logic.md) for design details.

## Prerequisites and Setup

- Node.js 24 LTS or later; current stable desktop Chrome, Edge, Firefox, and Safari.
- A local static HTTP server that serves `.mjs` files with a JavaScript MIME type. Python 3's
  built-in server is one optional development tool, not a runtime dependency of the game.
- A keyboard, mouse, and for latency acceptance a camera capable of at least 240 frames per second.

From the repository root, after implementation:

```sh
node --test
python3 -m http.server 8000
```

The first command must pass the built-in Node tests, including the flap test. The second runs until
stopped; open `http://localhost:8000/`. If port 8000 is occupied, choose a free port. Verify the
server sends `src/main.mjs` as a JavaScript MIME type, for example:

```sh
curl -I http://localhost:8000/src/main.mjs
```

If Python or its MIME configuration is unavailable, use another existing local static server with
the correct module MIME type. No package installation, bundling, or build step is required.

## Acceptance Walkthrough

In each supported browser, test Space and mouse separately:

1. Open the ready screen: confirm the ghost emoji, zero score, and start instructions.
2. Press Space or click the game area: confirm active play starts with an upward flap. Wait without
   input to see gravity slow the rise and pull the ghost down; flap again while rising and falling.
3. Observe one green pair move left and reappear from the right. Pass its gap: confirm the score
   increases once per traversal and again only after recycling and a new successful pass.
4. Touch a pipe, ceiling, and floor in separate runs: confirm game over, retained final score, and
   stopped movement. Confirm restart with either control resets score and positions and flaps.
5. Hold Space long enough for browser key repeat: confirm repeat flaps; if still held at collision,
   the next repeat can restart and flap. Verify this separately from a new physical press.
6. At viewport sizes 320 x 480 and 1920 x 1080, confirm score and relevant instructions remain
   visible, do not overlap or obscure gameplay, and playing requires no scrolling.

Automated tests must cover exact edge/corner contact, the transparent part of the ghost rectangle,
high-speed swept contact, once-per-pass scoring, and collision/pass ordering; these cases may be
impractical to position reliably by hand.

## Latency Acceptance

For each supported browser, test on a desktop with a foreground, unobscured window, a display
running at 60 Hz or faster, normal system load, and the viewport at 1920 x 1080. Record browser
version, operating system, display refresh rate, camera frame rate, and environment. Disable
browser throttling or background-tab emulation. No artificial load is applied.

Using at least 240 fps, film the physical key or mouse button and the ghost in the same recording.
For each control, capture at least 20 individual inputs while the ghost is visibly falling, plus
start and restart inputs; count frames from physical actuation to the first visible upward movement.
Convert frame count to milliseconds and report each sample and the worst observed result. Every
sample must be at most 100 ms; if camera resolution or visibility cannot establish this, report the
check as inconclusive rather than passed. Browser timing instrumentation may help diagnose failures
but is not a substitute for observing the displayed movement.