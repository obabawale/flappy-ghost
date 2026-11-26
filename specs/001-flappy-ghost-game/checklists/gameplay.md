# Gameplay Requirements Quality Checklist: Flappy Ghost MVP

**Purpose**: Review the completeness, clarity, consistency, and testability of MVP gameplay requirements
**Created**: 2026-11-26
**Feature**: [Flappy Ghost MVP specification](../spec.md)

**Review Ownership**: This is a reviewer-owned requirements-quality checklist. Mark an item `[x]`
only when the reviewer determines its criterion is satisfied; it does not indicate implementation
completion.

## Requirement Completeness

- [ ] CHK001 Are the ghost, controls, pipe pair, scoring, and game-ending conditions specified within the MVP boundary? [Completeness, Spec §FR-002–FR-013]
- [ ] CHK002 Are ready, active, and game-over states and their permitted transitions fully specified? [Completeness, Spec §FR-001, §FR-004, §FR-013–FR-015]
- [ ] CHK003 Are pipe movement, repositioning, and gap clearance requirements sufficiently defined for each traversal? [Completeness, Spec §FR-008–FR-009]
- [ ] CHK004 Are score visibility and restart instructions specified for the relevant game states? [Completeness, Spec §FR-003, §FR-011, §FR-014]

## Physics, Collision, and Scoring Clarity

- [ ] CHK005 Are gravity and flap effects unambiguous for a ghost that is rising or falling? [Clarity, Spec §FR-005–FR-006]
- [ ] CHK006 Are movement tuning assumptions and the plan's proposed values distinguished from mandatory gameplay requirements? [Assumption, Spec §Assumptions, Plan §State, Physics, and Collision]
- [ ] CHK007 Are the ghost's collision area and contact rules clear for pipes, ceiling, floor, corners, and transparent space? [Clarity, Spec §FR-012, §Edge Cases]
- [ ] CHK008 Is the exact boundary for a successful pass clear, including the meaning of the pipe's trailing edge? [Ambiguity, Spec §FR-010, Plan §State, Physics, and Collision]
- [ ] CHK009 Are point eligibility, once-per-traversal limits, and eligibility after repositioning explicitly defined? [Clarity, Spec §FR-009–FR-010]
- [ ] CHK010 Are collision and scoring precedence defined for simultaneous events and for a pass followed by a later collision? [Coverage, Spec §FR-010–FR-012, Plan §State, Physics, and Collision]

## State and Edge Case Coverage

- [ ] CHK011 Are first-flap, score reset, and position reset requirements consistent across start and restart scenarios? [Consistency, Spec §FR-004–FR-005, §FR-015]
- [ ] CHK012 Are game-over behavior and the effect of repeated Space input consistent across the clarification, scenarios, and requirements? [Consistency, Spec §Clarifications, §FR-004–FR-005, §FR-014]
- [ ] CHK013 Are alternate and boundary cases covered for both controls, repeated input, contact at edges, and score reset after different prior scores? [Coverage, Spec §User Scenarios & Testing, §Edge Cases]
- [ ] CHK014 Are the treatment of elapsed time during inactivity or interruptions and its relationship to active gameplay explicitly specified or deferred? [Gap, Spec §FR-006–FR-008, Plan §State, Physics, and Collision]

## Acceptance Criteria and Traceability

- [ ] CHK015 Does every functional requirement have a traceable acceptance scenario with explicit Given, When, and Then conditions and an observable outcome? [Traceability, Spec §Functional Requirements, §User Scenarios & Testing]
- [ ] CHK016 Are score, collision, and restart criteria measurable at their boundaries without relying on subjective descriptions? [Measurability, Spec §FR-010–FR-015, §SC-002–SC-003]
- [ ] CHK017 Are responsiveness and control-parity criteria measurable under defined conditions and consistent with the acceptance scenarios? [Measurability, Spec §NFR-001, §NFR-003, Plan §Technical Context]
- [ ] CHK018 Are the specification, assumptions, and plan free of conflicting definitions or unapproved functionality for this MVP? [Conflict, Spec §Assumptions, Plan §Constitution Check]

## Notes

- Mark items only after a reviewer assesses the written requirements; leave unresolved items unchecked.
- `/speckit-implement` reads checklist state as a gate and does not modify markers.
- `checklists/requirements.md` is a separate built-in spec-quality checklist with its own lifecycle.