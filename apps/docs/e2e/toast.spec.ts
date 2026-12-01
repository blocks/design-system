import { expect, test } from '@playwright/test'

test('follow a save through pending, success and dismissal', async ({ page }) => {
  await page.clock.install()
  await page.goto('/components/toast')
  const notifications = page.getByRole('region', { name: 'Notifications' })
  await expect(notifications).toHaveAttribute('aria-live', 'polite')

  // Pending: one loading notice.
  await page.getByRole('button', { name: 'Save station' }).click()
  const notices = notifications.getByRole('dialog')
  await expect(notices).toHaveCount(1)
  await expect(notices).toHaveAttribute('data-type', 'loading')
  await expect(notices).toContainText('Saving Mount Hood…')

  // The same notice becomes the result, rather than a second one appearing.
  await page.clock.runFor(1000)
  await expect(notices).toHaveCount(1)
  await expect(notices).toHaveAttribute('data-type', 'success')
  await expect(notices).toContainText('Saved Mount Hood')

  // A resolved notice goes away on its own.
  await page.clock.runFor(5000)
  await expect(notices).toHaveCount(0)

  // A failed promise turns its notice into an error, which can be dismissed.
  await page.getByRole('button', { name: 'Sync readings' }).click()
  await expect(notices).toContainText('Syncing readings…')
  await page.clock.runFor(1000)
  await expect(notices).toHaveAttribute('data-type', 'error')
  await expect(notices).toContainText('Sync failed. Try again in a minute.')
  // Keyboard users focus the notice itself (its Dismiss button is aria-hidden
  // in Base UI) and press Escape.
  await notices.focus()
  await page.keyboard.press('Escape')
  await page.clock.runFor(500)
  await expect(notices).toHaveCount(0)

  // An error with timeout: 0 stays until someone dismisses it.
  await page.getByRole('button', { name: 'Report a problem' }).click()
  await page.clock.runFor(60_000)
  await expect(notices).toHaveCount(1)
  await expect(notices).toHaveAttribute('data-type', 'error')
  await notices.focus()
  await page.keyboard.press('Escape')
  await page.clock.runFor(500)
  await expect(notices).toHaveCount(0)
})

test('dismiss every open notice at once', async ({ page }) => {
  await page.goto('/components/toast')
  await page.getByRole('button', { name: 'Report a problem' }).click()
  await page.getByRole('button', { name: 'Warning' }).click()
  const notices = page.getByRole('region', { name: 'Notifications' }).getByRole('dialog')
  await expect(notices).toHaveCount(2)
  await expect(notices.filter({ hasText: 'Battery low at Alta' })).toContainText('Readings may pause overnight.')
  // Pointer users have a visible Dismiss button on each notice.
  await notices.filter({ hasText: 'Battery low at Alta' }).locator('button[aria-label="Dismiss"]').click()
  await expect(notices).toHaveCount(1)
  await page.getByRole('button', { name: 'Warning' }).click()
  await page.getByRole('button', { name: 'Dismiss all' }).click()
  await expect(notices).toHaveCount(0)
})
