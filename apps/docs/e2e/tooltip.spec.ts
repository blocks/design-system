import { pressTab } from './keyboard'
import { expect, test } from '@playwright/test'

test('discover an icon action by keyboard', async ({ page }) => {
  await page.goto('/getting-started/installation')
  const source = page.getByRole('link', { name: 'Source on GitHub' })
  await page.getByRole('link', { name: 'Blocks Design System' }).focus()
  await pressTab(page)
  await expect(source).toBeFocused()

  // Focus shows the description, and the link keeps its own name. Base UI
  // tooltips are visual only, so the name has to carry the essentials.
  const tip = page.getByText('View the source and issues on GitHub')
  await expect(tip).toBeVisible()
  await expect(source).toHaveAccessibleName('Source on GitHub')

  // Escape dismisses it without moving focus.
  await page.keyboard.press('Escape')
  await expect(tip).toBeHidden()
  await expect(source).toBeFocused()
  await expect(source).toHaveAttribute('href', 'https://github.com/blocks/design-system')
})

test('neighbouring icon actions each describe themselves', async ({ page }) => {
  await page.goto('/components/tooltip')
  const copy = page.getByRole('button', { name: 'Copy readings' })
  await copy.focus()
  const copyTip = page.locator('[data-side]').getByText('Copy the last 24 hours as CSV', { exact: true })
  await expect(copyTip).toBeVisible()
  await pressTab(page)
  await expect(page.getByRole('button', { name: 'Download readings' })).toBeFocused()
  await expect(page.locator('[data-side]').getByText('Download the full season', { exact: true })).toBeVisible()
  await expect(copyTip).toBeHidden()
})
