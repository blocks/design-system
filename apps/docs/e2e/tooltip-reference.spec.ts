import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Tooltip from its reference page', async ({ page }) => {
  await page.goto('/components/popover')
  await followDocsLink(page, 'Tooltip')
  await expect(page).toHaveURL('/components/tooltip')
  await expect(page.getByRole('heading', { level: 1, name: 'Tooltip' })).toBeVisible()

  const resync = page.getByRole('button', { name: 'Resync station' })
  await resync.hover()
  const tip = page.locator('[data-side="right"]').getByText('Fetches the last 24 hours again', { exact: true })
  await expect(tip).toBeVisible()
  const [trigger, content] = [await resync.boundingBox(), await tip.boundingBox()]
  expect(content && trigger && content.x).toBeGreaterThan((trigger?.x ?? 0) + (trigger?.width ?? 0) - 1)

  for (const part of ['Tooltip', 'TooltipProvider', 'TooltipTrigger', 'TooltipContent']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
