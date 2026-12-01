import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Popover from its reference page', async ({ page }) => {
  await page.goto('/components/modal')
  await followDocsLink(page, 'Popover')
  await expect(page).toHaveURL('/components/popover')
  await expect(page.getByRole('heading', { level: 1, name: 'Popover' })).toBeVisible()

  const trigger = page.getByRole('button', { name: 'What is SWE?' })
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  const definition = page.getByRole('dialog', { name: 'Snow water equivalent' })
  await expect(definition).toBeVisible()
  // Outside the main column: the default body portal.
  expect(await definition.evaluate((element) => element.closest('main') === null)).toBe(true)
  // Clicking outside closes it.
  await page.getByRole('heading', { level: 1, name: 'Popover' }).click()
  await expect(definition).toBeHidden()

  for (const part of ['Popover', 'PopoverTrigger', 'PopoverContent', 'PopoverTitle', 'PopoverDescription', 'PopoverClose']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
