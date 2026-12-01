import { expect, test } from '@playwright/test'

for (const { device, viewport } of [
  { device: 'desktop', viewport: { width: 1280, height: 900 } },
  { device: 'phone', viewport: { width: 375, height: 812 } },
]) {
  test(`fill and submit a labelled native form on a ${device}`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/components/inputs')
    const form = page.getByRole('form', { name: 'Snow report' })
    await form.getByLabel('Station').fill('Alta')
    await form.getByLabel('Surface').selectOption({ label: 'Wind crust' })
    await form.getByLabel('Notes').fill('Firm on top\nSoft below 10 cm')
    await expect(form.getByLabel('Observer')).toBeDisabled()
    await form.getByRole('button', { name: 'Send report' }).click()

    await expect(page).toHaveURL(/\/components\/inputs\?/)
    const params = new URL(page.url()).searchParams
    expect(Object.fromEntries(params)).toEqual({
      station: 'Alta',
      surface: 'crust',
      notes: 'Firm on top\r\nSoft below 10 cm',
    })

    const report = page.getByRole('definition').filter({ hasText: 'Soft below' })
    await expect(report).toHaveText('Firm on top\nSoft below 10 cm')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
  })
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the same form submits natively and validates required fields', async ({ page }) => {
    await page.goto('/components/inputs')
    const form = page.getByRole('form', { name: 'Snow report' })
    await form.getByLabel('Station').fill('')
    await form.getByRole('button', { name: 'Send report' }).click()
    await expect(page).toHaveURL('/components/inputs')
    expect(await form.getByLabel('Station').evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true)

    await form.getByLabel('Station').fill('Taos')
    await form.getByRole('button', { name: 'Send report' }).click()
    await expect(page).toHaveURL(/station=Taos&surface=powder&notes=$/)
  })
})
