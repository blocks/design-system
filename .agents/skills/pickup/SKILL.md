---
name: pickup
description: Implement a GitHub issue or issue stack and push its locally verified commits to main. Use when asked to pick up, continue, or implement an issue.
---

# Pickup

Read the issue and comments with `gh issue view <number> --comments` or the GitHub interface. For a parent, read its linked children in dependency order. Fetch `origin/main` and start an isolated local branch or worktree from that revision.

## 1. Reconstruct the work

Read the work item and the context around it before changing code.

- Read its description, comments, related work, blockers, and sub-tasks when available.
- Refresh source-control state, then read repository instructions from the branch the change will target. A local checkout can be stale.
- Read the code, tests, documentation, and configuration the change touches.
- Reconcile the work item with the current repository state. Tickets can be stale.
- Identify the user-visible or system-visible outcome the work is actually trying to produce.
- Preserve explicit constraints, but do not blindly preserve implementation suggestions that no longer fit the code.

If something is ambiguous, prefer the smallest interpretation consistent with the stated outcome and existing architecture. Surface a blocking ambiguity rather than silently inventing product behavior.

## 2. Plan the smallest sufficient change

Form a short implementation plan grounded in the code you inspected.

- Reuse existing abstractions before creating new ones.
- Keep unrelated refactors and cleanup out of scope.
- Split work only when the pieces are independently understandable and reviewable.
- Plan a stack of small local commits. Write plain-language subjects and reference the GitHub issue in each commit body.
- Identify the verification that will prove the change works before implementation begins, and note any checks that already fail so they are not misattributed to the change.

Record material discoveries on the GitHub issue.

## 3. Implement

Make the smallest coherent change that satisfies the work item.

- Follow local architecture, naming, typing, state-management, and testing conventions.
- Change tests and documentation with the behavior they describe.
- Cover important failure paths and boundary conditions, not only the happy path.
- Avoid compatibility layers, abstractions, or configurability that the requirement does not need.
- Do not modify unrelated files just because you noticed them.

When the current design makes the requested change awkward, fix the relevant design problem rather than layering a brittle workaround on top of it.

## 4. Verify

Run the narrowest useful checks first, then the repository's documented broader verification before declaring the change ready.

Confirm the checks actually exercise the changed code. A repository-wide command or a passing hosted check may not cover every part of the repository.

Verification should normally include, when applicable:

- high-level Playwright journeys for changed user-visible behavior
- static analysis such as type checking or linting
- build or compile checks
- integration or end-to-end coverage for behavior that crosses boundaries
- direct inspection of generated output, UI, API responses, migrations, or other artifacts when tests alone are insufficient

Inspect the final diff yourself. Look for accidental scope growth, stale code, missing failure handling, and mismatches between implementation and tests.

If a check cannot be run, say exactly which check and why. Do not describe unrun verification as passing.

## 5. Make it review-ready

If the user clarifies a repo convention or you verify a fix for a recurring mistake, capture the lesson once. If the repo’s existing tests, types, or lint rules can catch the mistake, encode it there and verify the check catches it. Otherwise write one sentence in the repo instructions saying when it applies and what to do. Use `AGENTS.md` if no instructions exist. Update stale guidance in place. Skip one-offs and anything already covered.

Run the local review skill on each completed step and the integrated commit range.

The review context should make clear:

- what changed
- why this approach fits the existing system
- how it was verified
- any intentionally deferred work or known limitation

Use the repository's configured review process when one exists. If it cannot run, perform an equivalent review and record which revision it covered.

Address substantiated findings with code or evidence. Fixes made in response to review need review too: repeat until the review of the current revision has no unaddressed material findings. Do not expand the change for speculative, stylistic, or unrelated review suggestions. Capture valid suggestions that are out of scope as separate work items when repository policy supports it.

## 6. Ship the stack

Follow the sibling [ship-it skill](../ship-it/SKILL.md) to push the complete, verified stack directly to `main` and close the completed GitHub issues. An explicit request for a PR or draft changes the destination for that task.
