import { pressTab } from './keyboard'
import { expect, test } from '@playwright/test'

test('read a holdings table and open an equity', async ({ page }) => {
  await page.goto('/components/table')
  const table = page.getByRole('table', { name: 'Holdings on December 1, 2026' })
  await expect(table).toBeVisible()

  // Column headers relate to the data: the cell under "Value" in the VXUS row.
  const headers = await table.getByRole('columnheader').allTextContents()
  expect(headers).toEqual(['Symbol', 'Name', 'Shares', 'Price', 'Value', 'Today'])
  const row = table.getByRole('row').filter({ has: page.getByRole('rowheader', { name: 'VXUS' }) })
  const cells = row.getByRole('cell')
  await expect(cells.nth(headers.indexOf('Value') - 1)).toHaveText('$13,885.20')

  // Numeric headers line up with their right-aligned cells; text headers stay left.
  await expect(table.getByRole('columnheader', { name: 'Value' })).toHaveCSS('text-align', 'right')
  await expect(table.getByRole('columnheader', { name: 'Symbol' })).toHaveCSS('text-align', 'left')

  // The equity link works from the keyboard.
  await table.getByRole('link', { name: 'VTI' }).focus()
  await pressTab(page)
  const vxus = table.getByRole('link', { name: 'VXUS' })
  await expect(vxus).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#equity-vxus$/)
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('a wide table scrolls inside its container', async ({ page, browserName }) => {
    await page.goto('/components/table')
    const region = page.getByRole('region', { name: 'Holdings on December 1, 2026' })
    const { scrollWidth, clientWidth } = await region.evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }))
    expect(scrollWidth).toBeGreaterThan(clientWidth)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)

    // Keyboard users can reach it, and scroll it with the arrow keys.
    await region.focus()
    await expect(region).toBeFocused()
    // Playwright's WebKit doesn't reliably scroll a focused container with
    // arrow keys (6 of 10 runs didn't), so that step is checked elsewhere.
    if (browserName !== 'webkit') {
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowRight')
      await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
    }
    await expect(region.getByRole('columnheader', { name: 'Symbol' })).toBeAttached()
  })
})
