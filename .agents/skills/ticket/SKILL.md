---
name: ticket
description: Turn a request, bug, idea, or discovered follow-up into a clear, executable work item. Use when work should be captured for later implementation or handed to another engineer or agent.
---

# Ticket

Turn the current context into a work item that can be picked up without reconstructing the conversation.

Track work in `blocks/design-system` GitHub Issues. Use `gh issue list --state all --search` or the GitHub interface to find related issues.

## 1. Gather evidence

Before writing the work item:

- Understand the desired outcome and why it matters.
- Inspect the relevant code, tests, documentation, configuration, or runtime behavior when available.
- Link existing issues and update one when it already covers the requested outcome.
- For a bug, capture the observed behavior, expected behavior, reproduction path, and exact errors when they are available.
- Distinguish facts you verified from assumptions or proposed implementation.

Do not invent implementation details just to make the ticket look complete.

## 2. Define the smallest useful scope

Describe the smallest outcome that solves the problem.

- Keep unrelated cleanup out of scope.
- Separate independent follow-ups rather than growing one ticket indefinitely.
- Call out real dependencies or blockers.
- Preserve important product, compatibility, migration, or rollout constraints from the source context.
- If the implementation is uncertain, describe the decision that must be made instead of pretending it is settled.

## 3. Write for the implementer

Use the repository's preferred ticket template when one exists. Otherwise use this shape:

### Context

What is wrong, missing, or desired, and why it matters.

### Scope

What this work should change. Be concrete about behavior and boundaries.

### Implementation notes

Verified code locations, existing abstractions to reuse, constraints, likely approach, and known edge cases. Treat this as guidance, not a speculative rewrite of the codebase.

### Done when

A short checklist of observable outcomes that prove the work is complete.

Include reproduction or verification steps when they materially reduce ambiguity.

## 4. Record the GitHub issue

Use a plain-language title. For a stack, create a parent issue with the intended outcome and verification. Link its children in dependency order and give each child an independently reviewable change or commit range. Use `#123` references in the parent and children. Record the observable outcome and the local checks that prove it.

When asked to file the issue, create it in `blocks/design-system` and verify its saved contents. When asked for a draft, return the issue text for review.
