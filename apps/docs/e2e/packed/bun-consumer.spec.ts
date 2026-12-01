import { expect, type Locator, test } from '@playwright/test'

const style = (locator: Locator, property: string) =>
  locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)

test('ordinary client React uses compound controls from the tarball', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Bun consumer' })).toBeVisible()

  const station = page.getByRole('combobox', { name: 'Station' })
  await expect(station).toHaveText('Mount Hood')
  await station.click()
  await page.getByRole('option', { name: 'Alta' }).click()
  await expect(station).toHaveText('Alta')

  const tabs = page.getByRole('tablist', { name: 'Station views' })
  await tabs.getByRole('tab', { name: 'Summary' }).focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('tabpanel', { name: 'History' })).toHaveText('History for alta')

  // Class names in the JS match the shipped stylesheet.
  await expect(tabs.getByRole('tab', { name: 'History' })).toHaveCSS('height', '32px')
})

test('a scoped editor stylesheet themes the editor and not its host', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Open the embedded editor' }).click()
  await expect(page).toHaveURL(/editor\.html$/)

  const editor = page.getByRole('region', { name: 'Embedded editor' })
  const host = page.getByText('The host page has its own dark theme and serif type.')
  await page.evaluate(() => document.fonts.ready)

  await expect(editor).toHaveCSS('background-color', 'rgb(252, 252, 253)') // forced light
  // Engines differ on quoting family names.
  expect((await style(editor, 'font-family')).replaceAll('"', '')).toMatch(/^Editor Geist, Editor Geist Fallback/)
  // Bun inlines the copied font files into the CSS, so check the faces themselves.
  const loaded = await page.evaluate(() =>
    [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family.replaceAll('"', '')),
  )
  expect(loaded).toContain('Editor Geist')

  await expect(host).toHaveCSS('color', 'rgb(240, 230, 210)')
  await expect(host).toHaveCSS('font-family', 'Georgia, serif')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(30, 20, 40)')
  expect(await style(page.locator('html'), '--ds-color-bg')).toBe('')
})
