import { expect, test } from '@playwright/test'

test('choose one delivery option with the keyboard', async ({ page }) => {
  await page.goto('/components/radio')
  const group = page.getByRole('radiogroup', { name: 'Send storm alerts by' })
  const option = (name: string) => group.getByRole('radio', { name })
  await expect(option('Email')).toBeChecked()

  // Arrows move the single selection.
  await option('Email').focus()
  await page.keyboard.press('ArrowDown')
  await expect(option('Text message')).toBeFocused()
  await expect(option('Text message')).toBeChecked()
  await expect(option('Email')).not.toBeChecked()
  await page.keyboard.press('ArrowDown')
  await expect(option('Push notification')).toBeChecked()
  // The disabled option is skipped: ArrowDown wraps to Email.
  await page.keyboard.press('ArrowDown')
  await expect(option('Email')).toBeChecked()
  await page.keyboard.press('ArrowUp')
  await expect(option('Push notification')).toBeChecked()
  await expect(group.getByRole('radio', { checked: true })).toHaveCount(1)

  // The saved value is the one picked.
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Save delivery' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/components/radio?delivery=push')
})
