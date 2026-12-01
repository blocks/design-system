import { expect, test } from '@playwright/test'

test('open a result from a composed card', async ({ page }) => {
  await page.goto('/components/card')
  const results = page.getByRole('list', { name: 'Search results' })
  const alta = results.getByRole('listitem').filter({ has: page.getByRole('heading', { name: 'Alta' }) })
  await expect(alta).toHaveCSS('border-top-style', 'solid')

  // The card itself is not a focus target; its labelled link is.
  expect(await alta.evaluate((element) => element.tabIndex)).toBe(-1)
  const open = alta.getByRole('link', { name: 'Open Alta' })
  await results.getByRole('link', { name: 'Open Mount Hood' }).focus()
  await page.keyboard.press('Tab')
  await expect(open).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#station-alta$/)
})
