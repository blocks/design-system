import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Container from its reference page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/grid')
  await followDocsLink(page, 'Container')
  await expect(page).toHaveURL('/components/container')

  // Each band's content starts one 16px gutter in from the band's edge.
  const sections = page.getByRole('figure', { name: 'Example: Page sections' })
  // Inside the docs' <main>, the example's <header> is not a banner landmark.
  const header = await sections.locator('header').boundingBox()
  const title = await sections.getByText('Field station', { exact: true }).boundingBox()
  const report = await sections.getByRole('article', { name: 'Season report' }).boundingBox()
  expect((title?.x ?? 0) - (header?.x ?? 0)).toBeCloseTo(16, 0)
  expect(report?.x).toBeCloseTo(title?.x ?? 0, 0)
  // The article inside is a Measure: no wider than the md measure.
  expect(report?.width).toBeLessThanOrEqual(38 * 16)

  await expect(page.getByRole('cell', { name: '--ds-container-width' })).toBeVisible()
  await expect(page.getByRole('table', { name: 'Container props' })).toBeVisible()
  await page.getByRole('link', { name: 'Measure', exact: true }).first().click()
  await expect(page).toHaveURL('/components/measure')
})
