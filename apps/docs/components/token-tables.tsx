import { cssVarName, type ScalarTokens, tokens } from '@blocks/design-system/tokens'

/** The scalar token categories, in the order the Tokens page shows them. */
export const categories: { key: keyof ScalarTokens; title: string }[] = [
  { key: 'space', title: 'Space (px)' },
  { key: 'fontSizes', title: 'Font sizes (px)' },
  { key: 'fontWeights', title: 'Font weights' },
  { key: 'lineHeights', title: 'Line heights' },
  { key: 'fonts', title: 'Font stacks' },
  { key: 'measures', title: 'Measures' },
  { key: 'breakpoints', title: 'Breakpoints' },
  { key: 'borderRadius', title: 'Border radius' },
  { key: 'borderWidths', title: 'Border widths' },
  { key: 'shadows', title: 'Shadows' },
  { key: 'zIndices', title: 'Z-index' },
  { key: 'durations', title: 'Durations' },
  { key: 'easings', title: 'Easings' },
  { key: 'controlHeights', title: 'Control heights' },
  { key: 'iconSizes', title: 'Icon sizes' },
  { key: 'layout', title: 'Layout' },
]

/** Every scalar token as a table, read from the package's /tokens entry. */
export function ScalarTokenTables() {
  return categories.map(({ key, title }) => (
    <section key={key} className="props-table" aria-label={title}>
      <table>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Custom property</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(tokens[key]).map(([name, value]) => (
            <tr key={name}>
              <th scope="row">
                <code>{name}</code>
              </th>
              <td>
                <code>{cssVarName(key, name)}</code>
              </td>
              <td>
                <code>{String(value)}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  ))
}

/** The semantic colors with swatches in both themes. */
export function SemanticColorTable() {
  return (
    <section className="props-table" aria-label="Semantic colors">
      <table>
        <caption>Semantic colors</caption>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Light</th>
            <th scope="col">Dark</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(tokens.colors).map(([name, value]) => (
            <tr key={name}>
              <th scope="row">
                <code>--ds-color-{name}</code>
              </th>
              {(['light', 'dark'] as const).map((theme) => (
                <td key={theme} data-ds-theme={theme}>
                  <span className="swatch" style={{ backgroundColor: `var(--ds-color-${name})` }} aria-hidden="true" />{' '}
                  <code>{value[theme]}</code>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
