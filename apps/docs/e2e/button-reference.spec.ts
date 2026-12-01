import { expect, test } from '@playwright/test'

test('a reader learns Button from its reference page', async ({ page }) => {
  await page.goto('/components/link')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Button' }).click()
  await expect(page).toHaveURL('/components/button')
  await expect(page.getByRole('heading', { level: 1, name: 'Button' })).toBeVisible()

  const variants = page.getByRole('figure', { name: 'Example: Variants' })
  await expect(variants.getByRole('button', { name: 'Publish' })).toHaveCSS('background-color', 'rgb(62, 99, 221)')
  const sizes = page.getByRole('figure', { name: 'Example: Sizes' }).getByRole('button', { name: 'Retry' })
  expect(await sizes.evaluateAll((buttons) => buttons.map((button) => getComputedStyle(button).minHeight))).toEqual([
    '28px',
    '32px',
    '40px',
  ])

  // Its own focus ring, without the reset.
  const discard = variants.getByRole('button', { name: 'Discard' })
  await variants.getByRole('button', { name: 'Save draft' }).focus()
  await page.keyboard.press('Tab')
  await expect(discard).toBeFocused()
  await expect(discard).toHaveCSS('outline-color', 'rgb(62, 99, 221)')

  const disabled = page.getByRole('figure', { name: 'Example: Disabled' })
  await expect(disabled.getByRole('button', { name: 'Publish' })).toBeDisabled()
  await expect(page.getByRole('table', { name: 'Button props' }).getByRole('rowheader', { name: 'variant' })).toBeVisible()
})
