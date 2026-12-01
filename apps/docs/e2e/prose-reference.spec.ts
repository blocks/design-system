import { expect, test } from '@playwright/test'

test('a reader learns Prose, Code and Pre from the reference page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/components/typography')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Prose, Code and Pre' }).click()
  await expect(page).toHaveURL('/components/prose')
  await expect(page.getByRole('heading', { level: 1, name: 'Prose, Code and Pre' })).toBeVisible()

  // A Pre outside Prose scrolls on its own too.
  const response = page.getByLabel('Station response')
  const overflow = await response.evaluate((element) => element.scrollWidth > element.clientWidth)
  expect(overflow).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

  await expect(page.getByText('data-ds-theme', { exact: true }).first()).toHaveCSS('font-family', /monospace/)
  for (const part of ['Prose', 'Code', 'Pre']) {
    await expect(page.getByRole('table', { name: `${part} props` })).toBeAttached()
  }
})
