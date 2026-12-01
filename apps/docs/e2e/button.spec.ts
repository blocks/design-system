import { expect, test } from '@playwright/test'

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('save a form with a plain submit button', async ({ page }) => {
    const submissions: string[] = []
    page.on('request', (request) => {
      if (request.url().includes('station=')) submissions.push(request.url())
    })
    await page.goto('/components/button')
    const form = page.getByRole('form', { name: 'Station name' })
    await form.getByLabel('Station name').fill('Alta')
    await form.getByRole('button', { name: 'Save station' }).click()
    await expect(page).toHaveURL('/components/button?station=Alta')
    expect(submissions).toHaveLength(1)
  })
})

test('cancel a second edit without submitting', async ({ page }) => {
  await page.goto('/components/button')
  const form = page.getByRole('form', { name: 'Rename item' })
  const name = form.getByLabel('Item name')
  const status = form.getByRole('status')

  await name.fill('Launch checklist v2')
  await name.press('Enter')
  await expect(status).toHaveText('Saved “Launch checklist v2” 1 time')

  // A second edit, cancelled with the keyboard: type="button" never submits.
  await name.fill('Something else')
  await form.getByRole('button', { name: 'Cancel' }).focus()
  await page.keyboard.press('Enter')
  await expect(name).toHaveValue('Launch checklist v2')
  await expect(status).toHaveText('Saved “Launch checklist v2” 1 time')
  await expect(page).toHaveURL('/components/button')
})

test('a link styled as a button navigates', async ({ page }) => {
  await page.goto('/components/button')
  const link = page.getByRole('link', { name: 'See all variants' })
  await expect(link).toHaveCSS('min-height', '32px') // the md control height
  await link.click()
  await expect(page).toHaveURL('/components/button#variants')
})
