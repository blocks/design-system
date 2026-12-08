import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Button from its reference page', async ({ page }) => {
  await page.goto('/components/link')
  await followDocsLink(page, 'Button')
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

test('a reader compares the plain variant with link and ghost', async ({ page }) => {
  await page.goto('/components/button')
  const variants = page.getByRole('figure', { name: 'Example: Variants' })
  const plain = variants.getByRole('button', { name: 'Skip for now' })
  const link = variants.getByRole('button', { name: 'View history' })
  await expect(plain).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(plain).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)')
  // Unlike link, plain keeps the size's height and padding.
  await expect(plain).toHaveCSS('min-height', '32px')
  await expect(link).toHaveCSS('min-height', '0px')
  await plain.hover()
  await expect(plain).toHaveCSS('text-decoration-line', 'none')
  await link.hover()
  await expect(link).toHaveCSS('text-decoration-line', 'underline')

  await expect(page.getByRole('table').filter({ has: page.getByRole('cell', { name: 'Plain text, never underlined' }) })).toBeVisible()
  await expect(page.getByRole('figure', { name: 'Example: Disabled' }).getByRole('button', { name: 'Reset filters' })).toBeDisabled()
})

test('a reader sizes icon-only buttons from the reference page', async ({ page }) => {
  await page.goto('/components/button')
  await expect(page.getByRole('heading', { level: 2, name: 'Icon-only buttons' })).toBeVisible()
  const table = page.getByRole('table').filter({ has: page.getByRole('cell', { name: '40 × 40px' }) })
  await expect(table.getByRole('row')).toHaveCount(4)
  const example = page.getByRole('figure', { name: 'Example: Icon-only buttons' })
  const sides = await example.getByRole('button').evaluateAll((buttons) => buttons.map((button) => [(button as HTMLElement).offsetWidth, (button as HTMLElement).offsetHeight]))
  expect(sides).toEqual([
    [28, 28],
    [32, 32],
    [40, 40],
    [40, 40],
  ])
  await expect(page.getByRole('table', { name: 'Button props' }).getByRole('rowheader', { name: 'iconOnly' })).toBeVisible()

  await page.getByRole('link', { name: 'Media' }).filter({ hasText: /^Media$/ }).last().click()
  await expect(page).toHaveURL('/components/media#a-product-tile')
  await expect(page.getByRole('heading', { level: 2, name: 'A product tile' })).toBeInViewport()
})
