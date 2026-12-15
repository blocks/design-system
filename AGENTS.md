# Blocks Design System

This repository builds `@blocks/design-system`, one installable React component library with a CSS-only token distribution, and the Next.js reference site that documents it. `SOURCES.md` records where each port comes from and which notices travel with it.

## Commands

Bun 1.4.4 (pinned in `package.json`) and Node 22.12 or newer.

```sh
bun install --frozen-lockfile
(cd apps/docs && bunx playwright install chromium firefox webkit)   # browsers for the pinned Playwright
bun run dev         # docs at http://localhost:4300, rebuilding the package as it changes
bun run lint        # Biome, plus the package's token-only CSS rule (stylelint)
bun run typecheck   # every workspace, after building dependencies
bun run build       # package, then docs (production)
bun run e2e         # builds, then every Playwright journey against next start on :4310
bunx turbo run check  # generated tokens current, dist entry points and client boundaries, reference coverage
bun run pack        # pack and record the tarball's SHA-256, Git SHA, files and footprint in .pack/
bun run pack:check  # pack the tarball, install it in the Next and Bun fixtures outside the repo, build, browse, record the footprint
bun run verify      # lint, typecheck, build, check, docs journeys and pack:check: the shipping gate
```

While iterating, narrow the browser run: `bun run e2e --grep "phone"`. Before a milestone push run `bun run verify` on the final SHA. Playwright refuses a server already on :4310 unless `PW_REUSE_SERVER=1` is set. The browser matrix runs every docs journey in Chromium and the keyboard, overlay, responsive, theme and CSS/font journeys (plus both packed consumers) in Firefox and WebKit; `PW_BROWSERS=chromium,webkit` narrows it when an engine can't launch, and that must be reported rather than called a pass. WebKit follows Safari's Tab behavior, so journeys move focus with `pressTab` from `e2e/keyboard.ts`. `pack:check` writes the tarball and its SHA-256 to `.pack/`; `bun run pack:check --keep` keeps the temporary consumer apps.

## Package contract

| Import | What it provides |
| --- | --- |
| `@blocks/design-system` | The only public React entry. Explicit named ESM exports and types. The root module has no client directive; each interactive module carries its own `"use client"`. |
| `@blocks/design-system/tokens` | Typed token data, `cssVarName` and build-time CSS renderers. No React, no CSS loader. |
| `@blocks/design-system/tokens.css` | CSS-only consumers: `--ds-*` custom properties, light/dark semantic colors, system fonts. |
| `@blocks/design-system/styles.css` | Tokens plus every component stylesheet. Import once in the app root. |
| `@blocks/design-system/reset.css` | Opt-in global reset with visible focus and reduced motion. |
| `@blocks/design-system/fonts/geist.css` | Optional Geist and Geist Mono with the OFL notice. |
| `@blocks/design-system/props.json` | Prop metadata generated from the public declarations. |

## Releasing

Pack a release candidate only from a clean checkout of a revision that passed `bun run verify`, then `bun run pack`; record the tarball's SHA-256 and Git SHA from `.pack/pack.json` with the release. Keep `packages/design-system/CHANGELOG.md` current: notes for the next version go under `## Unreleased`. Release in three steps from an up-to-date, clean `main`. `make verify` runs `bun run verify`. `make release [patch|minor|major]` (default patch) assumes that passed and doesn't rerun it; locally, it bumps the version and dates the changelog in a release commit, runs `bun run pack` on it, and tags `vX.Y.Z` with the tarball SHA-256 and Git SHA. `make publish` pushes the commit and tag to `main` and publishes that tarball to npm; rerun it if publishing fails after the push. The `release` skill (`.agents/skills/release/SKILL.md`) runs the first two and hands you `make publish` with your OTP. Docs deployment is a separate step.

## Adding a component

Follow `.agents/skills/component/SKILL.md`: implementation with a live example, a browser journey, then reference docs, as three commits.

## Composition rules

- Server-authored pages import client compound parts by name (`TabsList`, `TabsTab`). Client-authored code may use the dot API (`Tabs.List`).
- Keep `as` for native and polymorphic primitives and Base UI's `render` for composition. Forward refs, IDs and ARIA attributes.
- Interactive callbacks belong in a client-authored caller. Generic native components stay usable from either environment.
- Source directories under `src/components/<family>/` hold a family's implementation, CSS Module and types together. Package source never imports through the root index.
- Docs examples import from `@blocks/design-system` only, and a displayed snippet is read from the same file that renders the live example.
- Every docs page is also Markdown for agents (`/llms.txt`, `.md` URLs, the `/mcp` server), generated from its MDX by `apps/docs/agents`. A component used in docs MDX needs a Markdown form in `apps/docs/agents/components.ts`, or the build fails.

## Testing

Playwright is the only test runner. Journeys run against production builds and describe what a reader or user does: use roles, labels, keyboard input and URL assertions. Do not add unit runners, component mounting, snapshots of private class names or mocked browser APIs.

## Shipping loop

Work on one local stack based on the latest `origin/main`. Each runbook row is one commit (component families take three: implementation with a live example, browser journey, reference docs). Put the row ID and the donor SHA/path in the commit body. Keep commits local until the milestone is complete, review the range with the review skill, run the full verification on the final SHA, then push the stack with `git push origin HEAD:refs/heads/main` as described in `.agents/skills/ship-it/SKILL.md`. `README.md` at the root is a symlink to `packages/design-system/README.md`: edit that one, and link from it only with absolute URLs or `#` anchors, because relative links can't work in both places.
