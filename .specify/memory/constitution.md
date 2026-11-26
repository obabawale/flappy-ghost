<!--
Sync Impact Report
Version change: unversioned scaffold -> 1.0.0
Modified principles: None; the previous document was an unfilled scaffold.
Added sections: Eight core principles, Engineering Constraints, Development Workflow, Governance.
Removed sections: None.
Follow-up TODOs: Confirm the original ratification date and replace TODO(RATIFICATION_DATE).
Remove this report before committing the amended constitution.
-->

# Flappy Ghost Constitution

## Core Principles

### I. Test-Driven Development

Every behavioral change MUST demonstrate the Red-Green-Refactor cycle: first write a test and
observe it fail for the intended reason, then implement only the minimum code needed to pass it,
and finally refactor while keeping tests passing. Tests MUST NOT be modified or weakened merely
to make them pass.

### II. Separation of Game Logic

Game rules and state transitions MUST be separate from rendering and browser interaction. Rendering
and browser adapters MUST call into game logic rather than embedding game rules.

### III. Maintainable JavaScript

JavaScript MUST be modular and readable, with cohesive responsibilities and descriptive names.
Changes MUST preserve clear interfaces between modules and avoid unnecessary complexity.

### IV. Independently Testable Game Logic

Game logic MUST be executable and testable without a browser, DOM, rendering engine, or user input.
External inputs and browser-dependent effects MUST be supplied through explicit interfaces.

### V. Built-In Node.js Testing

Automated tests MUST use Node.js built-in testing capabilities, including the built-in test runner
and assertions, rather than a third-party test framework.

### VI. Minimal Dependencies

Third-party dependencies MUST NOT be added when existing project code or platform capabilities
adequately satisfy the need. Any proposed dependency MUST have its necessity documented in review.

### VII. Requirement Traceability

Every feature MUST be traceable to an approved requirement and at least one acceptance criterion.
Its implementation and tests MUST identify the requirement and criterion they satisfy.

### VIII. Approved MVP Scope

Functionality outside the approved MVP specification MUST NOT be implemented. Proposed additions
MUST first be approved and incorporated into the specification and acceptance criteria.

## Engineering Constraints

- Game logic MUST remain independent of browser and rendering APIs.
- Tests MUST run using Node.js built-in testing capabilities.
- Third-party dependencies require documented justification.

## Development Workflow

- Before implementation, identify the approved requirement and acceptance criterion for each feature.
- Record evidence of the failing test, passing test, and refactoring stages for each behavioral change.
- Run the relevant tests after refactoring and before requesting review.
- Reviews MUST check traceability, MVP scope, dependency justification, and constitution compliance.

## Governance

This constitution governs project engineering practices. Amendments MUST be documented with their
rationale and approved by the project maintainers before adoption; affected work MUST include a
migration plan when needed. Reviewers MUST verify compliance for every change and resolve any
conflicts before approval.

The constitution uses semantic versioning: MAJOR for backward-incompatible principle removals or
redefinitions, MINOR for new principles or materially expanded guidance, and PATCH for
clarifications or non-semantic corrections. Each amendment MUST update the version and amendment
date while preserving the original ratification date.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-11-26
