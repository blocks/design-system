# Changelog

## Unreleased

### Changes

- `ModalContent` takes `size` for the popup's maximum width: `sm` (26rem), `md` (38rem, the default and the previous width), `lg` (46rem) or `xl` (64rem). Below the `sm` breakpoint every size keeps the phone width. `ModalSize` is exported.
- Button takes `iconOnly` for a square icon button at any size (28, 32 or 40px), the glyph centered at the icon size (16px, 20px at `lg`), with every variant and `borderRadius`. It is still a `<button>`: give it an `aria-label`; `disabled` and a caller-controlled `aria-pressed` work as on any Button.
- Modal's default close button is an `iconOnly` ghost Button, a 28px circle, instead of a padded pill; its own icon sizing rule is gone.
- Button has a `plain` variant: text with no border, fill or hover underline, at the size's height and padding, for secondary actions like "Reset filters" and a submit button inside a search field. Hover takes the accent text color; focus and disabled look like the other variants. The existing variants are unchanged.
- Link takes `decoration`: `"underline"` (the default, unchanged), `"hover"` to underline only under the pointer, or `"none"` to never underline, even on hover, for navigation, footers and shelf actions. Prose links, `as` router links, inherited sizing and the focus ring are unaffected.
- Grid's `columns` takes a breakpoint object that mixes counts and templates, e.g. `{ base: 1, md: "minmax(0, 1.15fr) minmax(0, 1fr)" }`, in either order. Templates were not responsive before. Counts, responsive counts and a single template string work as they did; a template now reaches the grid through a generated class and the `--ds-grid-template-columns` custom property instead of an inline `grid-template-columns`.

### Components

- `InputGroup` and `InputAddon` (`Input.Group`, `Input.Addon`) draw one field around an Input and its adornments: a decorative icon, a prefix or a trailing button. The group has the border, background, hover, focus ring, error and disabled states; the Input inside drops its own border and ring. Server-renderable. A standalone Input and `Input.Wrap` are unchanged.
- Container centers page content at a maximum width with inline gutters, so a hero's copy and the sections below it line up. The cap and gutter are the new `--ds-container-width` (80rem, gutters included) and `--ds-container-gutter` (16px) layout tokens; a theme can redefine them, including a fluid `clamp()` gutter. Container takes the other Box props and `as`. Measure stays the tool for reading width.
- Media frames images and artwork at an aspect ratio. `Media` reserves the space (responsive `aspectRatio`) and clips to its radius; `Media.Image` (`MediaImage`) fills it with `fit="cover" | "contain"` and a `focalPoint`, keeping every native image attribute, and takes `as` for a framework image; other children such as an `<svg>` or a `<picture>` are centered. `Media.Overlay` (`MediaOverlay`) layers copy or a corner action over the image with `placement`; an empty decorative layer never blocks the links and buttons under it. Server-safe.

## 0.0.3

### Docs

- The package README shows the Blocks hero, describes the package, and covers installing it and importing the stylesheet, with links to the full documentation, the changelog and the source.

## 0.0.2

### Fixes

- Button is `border-box`, so a full-width Button rendered as a link (`as="a"` or a router link) stays inside its container instead of overflowing by its padding and border.
- TableHead's `textAlign` works. The header cell's default left alignment is now the prop's default rather than a rule in the table's CSS, which had overridden the prop.
- Checkbox, Radio and Switch line up with the first line of a label that wraps, instead of centering on the whole label.
- A disabled Button shows muted text on a neutral surface instead of fading to half opacity, so its label stays legible in both themes (a disabled primary Button was near-unreadable in dark). Hover and press styles also skip `aria-disabled` buttons.
- Switch's thumb uses `--ds-color-accent-fg`, so it stays light in dark mode instead of taking the near-black page color and reading as a hole in the track.
- Link takes the font size and line height of the text around it, so a link in small text is small too; it had always been body size. Pass `fontSize` for a standalone link. Text's `fontSize` and `lineHeight` accept `"inherit"`.

## 0.0.1

The first release of `@blocks/design-system`.

### Entry points

- `@blocks/design-system`: every React component, compound part, style helper and type, from one root with no client directive. Interactive modules carry their own `"use client"`.
- `@blocks/design-system/tokens`: typed tokens, `cssVarName`, `renderTokensCss` (scoped selector, themes, private font names, asset URLs), `geistFontFaces`, `geistFonts`.
- `@blocks/design-system/tokens.css`, `/styles.css`, `/reset.css`, `/fonts/geist.css`, `/fonts/*`, `/props.json`.

### Components

Box, Stack, Grid, Measure, Text, Heading, Body, BodySmall, Prose, Code, Pre, Link, Button, Card, Badge, Spinner, Label, Input (Select, Wrap, Label), Textarea, Table (with TableContainer), Breadcrumb, Sidebar, Field, Checkbox, RadioGroup and Radio, Switch, Select, Separator, NavList, Tabs, Modal, Popover, Tooltip, Menu, Toaster and the toast helpers, AppLayout and SidebarToggle; the style helpers (`clsx`, `cva`, `useBorderRadius`, `useBorderStyle`, `useFontFamily`, `useFontWeight`, `useMargin`, `usePadding`, `useControlClassName`).

### Highlights

- Geist is opt-in through `fonts/geist.css`; the default stacks are system fonts.
- Themes: `data-ds-theme="light" | "dark" | "system"` on any element; popups take a `container` to stay inside a themed subtree.
- Heading uses `--ds-font-heading`. Grid column counts are responsive. Measure and Prose keep `as`. Card’s `padding` replaces its default.
- Menu link items close the menu. Popups stack above the dialog that opened them.
- AppLayout is a closed, inert drawer below 48rem with focus management; its parts don’t need the reset.
- `tokens` and `cssVarName` come from `/tokens`, so token data never pulls in React.

### Requirements

React and React DOM 19.3 (peer dependencies). Runtime dependencies: `@base-ui/react` ~1.8.0 and `lucide-react` ~1.47.0. Qualified with Next.js 16.4.6 (App Router, production build) and Bun 1.4.4 (`Bun.build`).
