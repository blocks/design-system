import { expect, test } from '@playwright/test'

test('follow a pending item through completion', async ({ page }) => {
  await page.clock.install()
  await page.goto('/components/status')
  const result = page.getByRole('status', { name: 'Mount Hood sync' })
  await expect(result).toHaveText('Not synced')

  await page.getByRole('button', { name: 'Sync Mount Hood' }).click()
  // Pending: a named loading status plus words, not just color or motion.
  const spinner = page.getByRole('status', { name: 'Syncing Mount Hood' })
  await expect(spinner).toBeVisible()
  await expect(result).toHaveText('Syncing')
  await expect(page.getByRole('button', { name: 'Sync Mount Hood' })).toBeDisabled()

  await page.clock.runFor(1500)
  await expect(spinner).toHaveCount(0)
  await expect(result).toHaveText('Synced just now')
  await expect(result.getByText('Synced just now')).toHaveCSS('color', 'rgb(33, 131, 88)') // success-text
  await expect(page.getByRole('button', { name: 'Sync Mount Hood' })).toBeEnabled()
})

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('the spinner keeps turning, slowly', async ({ page }) => {
    await page.clock.install()
    await page.goto('/components/status')
    await page.getByRole('button', { name: 'Sync Mount Hood' }).click()
    await expect(page.getByRole('status', { name: 'Syncing Mount Hood' })).toHaveCSS('animation-duration', '3s')
  })
})
