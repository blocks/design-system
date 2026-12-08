import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns the native controls from the reference page', async ({ page }) => {
  await page.goto('/components/status')
  await followDocsLink(page, 'Label, Input and Textarea')
  await expect(page).toHaveURL('/components/inputs')
  await expect(page.getByRole('heading', { level: 1, name: 'Label, Input and Textarea' })).toBeVisible()

  const elevation = page.getByLabel('Elevation (ft)')
  await expect(elevation).toHaveAttribute('aria-invalid', 'true')
  await expect(elevation).toHaveAccessibleDescription('Enter a number, such as 5370.')
  await expect(elevation).toHaveCSS('border-top-color', 'rgb(229, 72, 77)')
  await expect(page.getByLabel('Small')).toHaveCSS('height', '28px')
  await expect(page.getByLabel('Large')).toHaveCSS('height', '40px')

  await expect(page.getByRole('table').filter({ hasText: 'Input.Label' })).toBeVisible()
  for (const part of ['Label', 'Input', 'InputSelect', 'InputWrap', 'InputLabel', 'Textarea']) {
    await expect(page.getByRole('table', { name: `${part} props`, exact: true })).toBeAttached()
  }
})

test('a reader learns input groups from the reference page', async ({ page }) => {
  await page.goto('/components/inputs')
  await expect(page.getByRole('heading', { level: 2, name: 'Input groups' })).toBeVisible()
  const states = page.getByRole('figure', { name: 'Example: Group states' })
  const group = (label: string) => states.getByLabel(label).locator('xpath=..')

  // The error and disabled states show on the whole field.
  const site = states.getByLabel('Shop website')
  await expect(site).toHaveAccessibleDescription('A web address can’t contain spaces.')
  await expect(group('Shop website')).toHaveCSS('border-top-color', 'rgb(229, 72, 77)')
  await expect(site).toHaveCSS('border-top-width', '0px')
  await expect(states.getByLabel('Maker handle')).toBeDisabled()
  await expect(group('Maker handle')).toHaveCSS('min-height', '28px')
  await expect(group('Maker handle')).toHaveCSS('cursor', 'not-allowed')
  // The group's size sets the height: the default md is 32px.
  await expect(group('Gift card amount (USD)')).toHaveCSS('min-height', '32px')
  await expect(group('Gift card amount (USD)')).toContainText('$')

  for (const part of ['InputGroup', 'InputAddon']) {
    await expect(page.getByRole('table', { name: `${part} props`, exact: true })).toBeAttached()
  }
  await expect(page.getByRole('table', { name: 'InputGroup props', exact: true }).getByRole('rowheader', { name: 'size' })).toBeVisible()
})
