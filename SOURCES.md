# Sources and notices

Every substantive port names its donor revision and path in its commit body. The pinned revisions below anchor the port; a newer donor fix is taken only with both revisions recorded.

| Donor | Pinned revision | What comes from it | License and notice |
| --- | --- | --- | --- |
| [johno/june](https://github.com/johno/june/tree/d22e27b3150e0e61c1832cb04d76f64b0a1be3b6/packages/design-system) `packages/design-system` | `d22e27b3150e0e61c1832cb04d76f64b0a1be3b6` | Tokens and their generators, CSS Modules build, primitives, interactive components, prop extraction, docs conventions | MIT, John Otander (declared in the donor manifest; same author as this package) |
| [johno/june](https://github.com/johno/june/tree/d22e27b3150e0e61c1832cb04d76f64b0a1be3b6/packages/design-system/src/fonts) `src/fonts` | same | Geist and Geist Mono variable WOFF2 files | SIL Open Font License 1.1; `OFL.txt` ships beside the fonts |
| [johno/snotel](https://github.com/johno/snotel/tree/4195a1efc8138bdc05060bf4bc9478b0a3d07089/packages/design-system) `packages/design-system` | `4195a1efc8138bdc05060bf4bc9478b0a3d07089` | Reset focus and reduced-motion enhancements, second-theme use cases | John Otander, same author |
| [johno/fundfolio](https://github.com/johno/fundfolio/blob/a3bca6a2929a9636d999dd8d4ca50f7159fdf51f/packages/design-system/src/server/table.tsx) `src/server/table.tsx` | `a3bca6a2929a9636d999dd8d4ca50f7159fdf51f` | Semantic Table family | John Otander, same author |
| [johno/corduroy](https://github.com/johno/corduroy/tree/3ba6db53fb6cc78c28208d223c6b2b3b4932aa69/apps/board) `apps/board` | `3ba6db53fb6cc78c28208d223c6b2b3b4932aa69` | First CSS-only consumer; Button type and Tabs activation behavior to preserve | John Otander, same author |
| [Radix Colors](https://github.com/radix-ui/colors) 3.0.0, via June's `src/tokens/radix.ts` | npm `@radix-ui/colors@3.0.0` | Light, dark and alpha color scales | MIT, Copyright (c) 2021 Radix; reproduced in `packages/design-system/NOTICE.md` |
| Blocks Sites homepage, version 1 (`reference/src/App.jsx`, `reference/src/style.css`, `reference/art/render.py`, `preview/assets/study-{1,2,3}.webp`) | `21215f19294ddd957efc6d3914809abd15534b44` | The docs landing page at `/`: its composition and CSS (`apps/docs/app/(home)`, `apps/docs/components/home`); the first three assembly-study WebPs in `apps/docs/public/home`; and the Blender scene that `apps/docs/art/studies.py` extends to render studies 4-32 | MIT, John Otander (the bundle's `preview/licenses/LICENSE`; same author as this package) |
| [blocks/blocks](https://github.com/blocks/blocks/blob/70bee97e65353fd3e2ad0ba7040a07f2637b9b97/src/assets/images/favicon.png) `src/assets/images/favicon.png` | `70bee97e65353fd3e2ad0ba7040a07f2637b9b97` | The Blocks mark in the docs top bar and the landing page's header and footer (`apps/docs/public/blocks-logo.png`), and the site's favicon (`apps/docs/app/icon.png`) | MIT, Copyright (c) 2019 John Otander; same author |
| jstack skills in `.agents/skills` | bootstrap | Repository workflow skills | MIT, `.agents/skills/LICENSE` |

Not ported: June's `Trace` (and its shadcn notice) stays with June; Fundfolio's charts, sortable trees, chip input and chat composer stay with their consumers; Snotel's editorial components and artwork stay with Snotel; the homepage's standalone preview build stays with Sites.
