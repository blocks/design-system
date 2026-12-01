import { expect, test } from '@playwright/test'

test('a reader learns Tabs from its reference page', async ({ page }) => {
  await page.goto('/components/box')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Tabs' }).click()
  await expect(page).toHaveURL('/components/tabs')
  await expect(page.getByRole('heading', { level: 1, name: 'Tabs' })).toBeVisible()

  // A disabled tab can be reached but not selected.
  const station = page.getByRole('tablist', { name: 'Station views' })
  const forecast = station.getByRole('tab', { name: 'Forecast' })
  await station.getByRole('tab', { name: 'Summary' }).focus()
  await page.keyboard.press('End')
  await expect(forecast).toBeFocused()
  await expect(forecast).toHaveAttribute('aria-disabled', 'true')
  await page.keyboard.press('Enter')
  await expect(forecast).toHaveAttribute('aria-selected', 'false')
  await expect(station.getByRole('tab', { name: 'Summary' })).toHaveAttribute('aria-selected', 'true')

  // Controlled: a button elsewhere changes the selection.
  await page.getByRole('button', { name: 'Show finished items' }).click()
  await expect(page.getByRole('tablist', { name: 'Item filters' }).getByRole('tab', { name: 'Done' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel', { name: 'Done' })).toHaveText('Five finished items')
  await expect(page.getByText('Current filter: done')).toBeVisible()

  // Vertical tabs use the up and down arrows.
  const settings = page.getByRole('tablist', { name: 'Settings sections' })
  await expect(settings).toHaveAttribute('aria-orientation', 'vertical')
  await settings.getByRole('tab', { name: 'General' }).focus()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('tabpanel', { name: 'Members' })).toHaveText('Who can edit this board')

  for (const part of ['Tabs', 'TabsList', 'TabsTab', 'TabsPanel']) {
    await expect(page.getByRole('table', { name: `${part} props` })).toBeVisible()
  }
  await expect(page.getByRole('table', { name: 'TabsList props' }).getByRole('rowheader', { name: 'activateOnFocus' })).toBeVisible()
})
