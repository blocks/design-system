import { expect, test } from '@playwright/test'

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('read an article with a long code sample', async ({ page }) => {
    await page.goto('/components/prose')
    const article = page.getByRole('article', { name: 'Checking a release candidate' })
    const block = article.getByLabel('Command to verify the tarball')
    await expect(block).toBeVisible()

    // The block is wider inside than out, and the page itself doesn't scroll sideways.
    const { scrollWidth, clientWidth } = await block.evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }))
    expect(scrollWidth).toBeGreaterThan(clientWidth)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)

    // A keyboard reader can scroll the block on its own.
    await block.focus()
    await page.keyboard.press('End')
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => block.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
    expect(await page.evaluate(() => window.scrollX)).toBe(0)

    // The surrounding text and the next link are still reachable.
    await expect(article.getByText('If the digests differ')).toBeVisible()
    await expect(article.getByText('blocks-design-system-0.1.0-rc.0.tgz', { exact: true })).toHaveCSS('font-family', /monospace/)
    await page.keyboard.press('Tab')
    const next = article.getByRole('link', { name: 'Next: installing fonts' })
    await expect(next).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#installing-fonts$/)
  })
})
