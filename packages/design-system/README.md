# Blocks Design System

[![Build with Blocks. Composable React components and design tokens for building interfaces.](https://raw.githubusercontent.com/blocks/design-system/main/packages/design-system/assets/hero.png)](https://design-system.blocks-ui.com)

Composable React components and design tokens for building interfaces: one package with accessible components, light and dark themes, and `--ds-*` tokens you can also use from plain CSS.

## Install

```sh
npm install @blocks/design-system react react-dom
# or
bun add @blocks/design-system react react-dom
```

Import the stylesheet once in your app's root, then use components from the package root:

```tsx
import '@blocks/design-system/styles.css'
import { Button } from '@blocks/design-system'

export default function Page() {
  return <Button variant="primary">Get started</Button>
}
```

React and React DOM 19.3 are peer dependencies.

## Documentation

- [Documentation](https://design-system.blocks-ui.com): components, foundations and recipes, each with live examples
- [Installation](https://design-system.blocks-ui.com/getting-started/installation): fonts, the optional reset and CSS-only use
- [Tokens](https://design-system.blocks-ui.com/foundations/tokens) and [Themes](https://design-system.blocks-ui.com/foundations/themes)
- [Changelog](https://github.com/blocks/design-system/blob/main/packages/design-system/CHANGELOG.md)
- [Source on GitHub](https://github.com/blocks/design-system)
