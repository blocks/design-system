import { expect, type Locator, test } from '@playwright/test'

const focusRing = 'rgb(62, 99, 221)' // indigo-9
const style = (locator: Locator, property: string) =>
  locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)

test('the opt-in page loads Geist and the reset', async ({ page, request }) => {
  const fonts: { url: string; status: number }[] = []
  page.on('response', (response) => {
    if (response.url().endsWith('.woff2')) fonts.push({ url: response.url(), status: response.status() })
  })
  await page.goto('/demos/reset-and-fonts')
  await expect(page.getByRole('heading', { level: 1, name: 'Reset and Geist' })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  expect(await page.evaluate(() => document.fonts.check('16px "Geist"'))).toBe(true)
  expect(await style(page.locator('body'), 'font-family')).toMatch(/^"?Geist"?, "?Geist Fallback"?/)
  expect(fonts.length).toBeGreaterThan(0)
  for (const font of fonts) {
    expect(font.status, font.url).toBe(200)
    // The emitted asset URL also works on its own.
    const direct = await request.get(font.url)
    expect(direct.ok(), font.url).toBe(true)
    expect(direct.headers()['content-type']).toContain('font/woff2')
  }
})

test('keyboard focus is visible with the reset', async ({ page }) => {
  await page.goto('/demos/reset-and-fonts')
  await page.keyboard.press('Tab')
  const link = page.getByRole('link', { name: 'Back to installation' })
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-style', 'solid')
  await expect(link).toHaveCSS('outline-color', focusRing)
  await expect(link).toHaveCSS('outline-width', '2px')
})

test('a page without the opt-ins keeps system fonts and the browser focus ring', async ({ page }) => {
  const fonts: string[] = []
  page.on('request', (request) => {
    if (request.url().endsWith('.woff2')) fonts.push(request.url())
  })
  await page.goto('/getting-started/installation')
  await page.evaluate(() => document.fonts.ready)
  expect(fonts).toEqual([])
  expect(await style(page.locator('html'), '--ds-font-body')).toMatch(/^\s*system-ui/)

  // Skip link, the Menu button, then the site title.
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  const title = page.getByRole('link', { name: 'Blocks Design System' })
  await expect(title).toBeFocused()
  expect(await style(title, 'outline-style')).not.toBe('none')
})

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('the reset stops animation', async ({ page }) => {
    await page.goto('/demos/reset-and-fonts')
    const pulse = page.getByRole('img', { name: 'Pulsing indicator' })
    await expect(pulse).toHaveCSS('animation-duration', '0.001s')
    await expect(pulse).toHaveCSS('animation-iteration-count', '1')
    await expect(pulse).toHaveCSS('transition-duration', '0.001s')
  })
})

test('without a reduced-motion preference the animation runs', async ({ page }) => {
  await page.goto('/demos/reset-and-fonts')
  const pulse = page.getByRole('img', { name: 'Pulsing indicator' })
  await expect(pulse).toHaveCSS('animation-duration', '1s')
  await expect(pulse).toHaveCSS('animation-iteration-count', 'infinite')
})
