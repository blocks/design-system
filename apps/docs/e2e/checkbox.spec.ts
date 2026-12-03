import { expect, test } from '@playwright/test'

test('select part of a group and then all of it', async ({ page }) => {
  await page.goto('/components/checkbox')
  const form = page.getByRole('form', { name: 'Storm alerts' })
  const all = form.getByRole('checkbox', { name: 'All stations' })
  const alta = form.getByRole('checkbox', { name: 'Alta' })
  const taos = form.getByRole('checkbox', { name: 'Taos (offline)' })
  await expect(all).toHaveAttribute('aria-checked', 'false')

  // Part of the group: the parent is mixed.
  await alta.focus()
  await page.keyboard.press('Space')
  await expect(alta).toBeChecked()
  await expect(all).toHaveAttribute('aria-checked', 'mixed')

  // All of it.
  await all.focus()
  await page.keyboard.press('Space')
  await expect(all).toHaveAttribute('aria-checked', 'true')
  for (const name of ['Mount Hood', 'Alta', 'Stevens Pass']) {
    await expect(form.getByRole('checkbox', { name })).toBeChecked()
  }

  // The offline station stays disabled and unchecked through the keyboard.
  await expect(taos).toHaveAttribute('aria-disabled', 'true')
  await form.getByRole('checkbox', { name: 'Stevens Pass' }).focus()
  await page.keyboard.press('Tab')
  await expect(form.getByRole('button', { name: 'Save alerts' })).toBeFocused()
  await expect(taos).not.toBeChecked()

  await form.getByRole('button', { name: 'Save alerts' }).click()
  await expect(page).toHaveURL('/components/checkbox?station=mount-hood&station=alta&station=stevens-pass')
})

test.describe('on a narrow phone', () => {
  test.use({ viewport: { width: 320, height: 640 } })

  test('a checkbox lines up with the first line of a label that wraps', async ({ page }) => {
    await page.goto('/recipes/sign-up')
    const checkbox = page.getByRole('checkbox', { name: 'I accept the Terms and Privacy Policy' })
    const label = page.locator('label').filter({ has: checkbox })
    const box = await checkbox.boundingBox()
    const text = await label.locator(':scope > span:not([role])').boundingBox()
    if (!box || !text) throw new Error('The consent checkbox and its label should render')
    const lineHeight = await label.evaluate((element) => Number.parseFloat(getComputedStyle(element).lineHeight))

    // The label wraps, and the box centers on its first line rather than on both.
    expect(text.height).toBeGreaterThan(lineHeight * 1.5)
    expect(Math.abs(box.y + box.height / 2 - (text.y + lineHeight / 2))).toBeLessThanOrEqual(1)
  })
})
