import { enterDocs, followDocsLink } from './docs-nav'
import { expect, type Locator, type Page, test } from '@playwright/test'

const lightBg = 'rgb(252, 252, 253)' // slate-1
const darkBg = 'rgb(17, 17, 19)' // slate-dark-1
const hostColor = 'rgb(120, 40, 0)'

const style = (locator: Locator, property: string) =>
  locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)

async function openThemes(page: Page) {
  await enterDocs(page)
  await followDocsLink(page, 'Themes')
  await expect(page.getByRole('heading', { level: 1, name: 'Themes' })).toBeVisible()
}

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`with a ${colorScheme} OS preference`, () => {
    test.use({ colorScheme })

    test('adjacent themes keep their own colors', async ({ page }) => {
      await openThemes(page)
      const light = page.getByRole('region', { name: 'Light theme' })
      const dark = page.getByRole('region', { name: 'Dark theme' })
      await expect(light).toHaveCSS('background-color', lightBg)
      await expect(dark).toHaveCSS('background-color', darkBg)
      await expect(light).toHaveCSS('color', 'rgb(28, 32, 36)') // slate-12
      await expect(dark).toHaveCSS('color', 'rgb(237, 238, 240)') // slate-dark-12
    })

    test('an embedded editor is themed without restyling its host', async ({ page }) => {
      await openThemes(page)
      const host = page.getByRole('region', { name: 'Host page' })
      const hostParagraph = host.getByText('This paragraph belongs to the host page')
      const editor = host.getByRole('region', { name: 'Embedded editor', exact: true })
      const darkEditor = host.getByRole('region', { name: 'Embedded editor, dark' })

      // The editor follows the OS preference; the forced one stays dark.
      await expect(editor).toHaveCSS('background-color', colorScheme === 'dark' ? darkBg : lightBg)
      await expect(darkEditor).toHaveCSS('background-color', darkBg)
      // Engines differ on quoting family names.
      expect((await style(editor, 'font-family')).replaceAll('"', '')).toBe('Example Editor Serif, Georgia, serif')

      // The host keeps its own color and font, and gains no tokens.
      await expect(hostParagraph).toHaveCSS('color', hostColor)
      await expect(hostParagraph).toHaveCSS('font-family', /^"?Courier New"?, monospace$/)
      expect(await style(host, '--ds-font-body')).not.toContain('Example Editor Serif')
    })
  })
}

test('the editor stylesheet is built from the shown script', async ({ page }) => {
  await openThemes(page)
  const script = page.getByRole('figure', { name: 'Source: themes/build-editor-css.ts' })
  await expect(script).toContainText("import { renderTokensCss } from '@blocks/design-system/tokens'")
  await expect(script).toContainText("selector: '.example-editor'")
})
