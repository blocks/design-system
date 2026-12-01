---
name: component
description: Port one component family into @blocks/design-system as three reviewable commits (implementation with a live example, a Playwright journey, reference docs). Use when adding or porting a component family from the runbook.
---

# Component

A family lands as three commits. Put the runbook row ID and the donor SHA/path in each commit body.

## Before you write code

Read the pinned donor source and its CSS Module, its exports, at least one real caller or example, and its lower-level tests for behavior worth keeping (see `SOURCES.md`). Decide which modules need `"use client"`: state, effects, browser APIs or Base UI interactive primitives. Everything else stays neutral.

## 1. Implementation — use the runbook's subject

- Source, CSS Module and types in `packages/design-system/src/components/<family>/`. Import siblings by relative path, never through `src/index.ts`. Use `.js` specifiers.
- Explicit named re-exports in `src/index.ts`, including every compound part (`TabsList`), so a Server Component can import parts by name. Keep the dot API on the client root (`Tabs.List`).
- Style values come from `--ds-*` tokens (`bun run lint` runs the raw-values rule).
- Add a minimal page under `apps/docs/app/(docs)/components/<family>/page.mdx`, list it in `apps/docs/app/nav.ts`, with one live `<Example>` that imports from `@blocks/design-system` and a `<PropsTable of="...">` per public part. `bun run --cwd apps/docs check` fails until every new export is covered.
- Run `bun run build`, `bun run typecheck`, `bun run lint`, `bunx turbo run check` and the affected journeys. Use the example yourself before committing.

## 2. Browser journey — use the runbook's second subject

Add or extend a journey in `apps/docs/e2e/` (or `e2e/packed/` for the packed fixture) that does what a reader does: roles, labels, keyboard, URLs, web-first assertions. Prove it detects the regression: temporarily remove the behavior, run it red, restore, run it green. Record the command and both results in the commit body. Keep temporary changes out of Git.

## 3. Reference — "Document <Family> composition and accessibility"

Expand the page: common use, meaningful variants, copyable root imports, controlled and uncontrolled examples where relevant, a `<PropsTable>` for every part, part names, and keyboard and labelling behavior. Reach the page through docs navigation in a journey. Review all three commits together before moving on.
