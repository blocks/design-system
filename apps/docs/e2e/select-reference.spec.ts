import { expect, test } from '@playwright/test'

test('a reader learns Select from its reference page', async ({ page }) => {
  await page.goto('/components/switch')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Select', exact: true }).click()
  await expect(page).toHaveURL('/components/select')
  await expect(page.getByRole('heading', { level: 1, name: 'Select' })).toBeVisible()

  // A server-authored select shows its default label and opens in document.body.
  const frequency = page.getByRole('combobox', { name: 'Reading frequency' })
  await expect(frequency).toHaveText('Once a day')
  await frequency.click()
  const listbox = page.getByRole('listbox')
  expect(await listbox.evaluate((element) => element.closest('main') === null)).toBe(true)
  await page.getByRole('option', { name: 'Every hour' }).click()
  await expect(frequency).toHaveText('Every hour')

  // Controlled, starting from a placeholder; typing jumps to an option.
  const chart = page.getByRole('combobox', { name: 'Chart' })
  await expect(chart).toHaveText('Choose a reading')
  await chart.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.type('Wat')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Charting: Water equivalent')).toBeVisible()

  for (const part of ['Select', 'SelectLabel', 'SelectTrigger', 'SelectContent', 'SelectItem', 'SelectGroup', 'SelectGroupLabel', 'SelectSeparator']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
