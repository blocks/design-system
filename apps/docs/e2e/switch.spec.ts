import { expect, test } from '@playwright/test'
import { contrast, luminance } from './contrast'

test('toggle a setting and save its new value', async ({ page }) => {
  await page.goto('/components/switch')
  const sharing = page.getByRole('form', { name: 'Station sharing' })
  const publicMap = sharing.getByRole('switch', { name: 'Show on the public map' })
  await expect(publicMap).toBeChecked() // the initial value

  // Keyboard: Space turns it off; saving submits no value for it.
  await publicMap.focus()
  await page.keyboard.press('Space')
  await expect(publicMap).not.toBeChecked()
  await page.evaluate(() => Object.assign(window, { __beforeSave: true }))
  await sharing.getByRole('button', { name: 'Save sharing' }).click()
  // A real submission (a new document) with no public= value.
  await expect.poll(() => page.evaluate(() => !('__beforeSave' in window))).toBe(true)
  await expect(page).toHaveURL(/\/components\/switch\??$/)
  // The saved page starts from the initial value again; pointer turns it off and on.
  await expect(publicMap).toBeChecked()
  await sharing.getByText('Show on the public map').click()
  await expect(publicMap).not.toBeChecked()
  await publicMap.click()
  await expect(publicMap).toBeChecked()
  await sharing.getByRole('button', { name: 'Save sharing' }).click()
  await expect(page).toHaveURL('/components/switch?public=yes')
})

test('a controlled switch reflects its state', async ({ page }) => {
  await page.goto('/components/switch')
  const digest = page.getByRole('switch', { name: 'Weekly snow digest' })
  const status = page.getByRole('status').filter({ hasText: 'Digest emails' })
  await expect(status).toHaveText('Digest emails are off.')
  await digest.focus()
  await page.keyboard.press('Enter')
  await expect(digest).toBeChecked()
  await expect(status).toHaveText('Digest emails are on.')
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the thumb is lighter than its track, on and off (${colorScheme} preference)`, async ({ page }) => {
    // Reduced motion turns off the track's color transition, so each reading is final.
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/components/switch')
    const digest = page.getByRole('switch', { name: 'Weekly snow digest' })
    const colors = () =>
      digest.evaluate((track) => [
        getComputedStyle(track).backgroundColor,
        getComputedStyle(track.firstElementChild as Element).backgroundColor,
      ])

    // A thumb darker than its track reads as a hole. On the accent it needs 3:1 non-text contrast.
    for (let turn = 0; turn < 2; turn++) {
      const [track = '', thumb = ''] = await colors()
      expect(luminance(thumb)).toBeGreaterThan(luminance(track))
      if (await digest.isChecked()) expect(contrast(track, thumb)).toBeGreaterThanOrEqual(3)
      await digest.click()
    }
  })
}
