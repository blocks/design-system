import { followDocsLink } from './docs-nav'
import { expect, type Page, test } from '@playwright/test'

const galleryColumns = async (page: Page) => {
  const items = page.getByRole('list', { name: 'Winter edit photos' }).getByRole('listitem')
  await expect(items).toHaveCount(4)
  const lefts = await items.evaluateAll((elements) => elements.map((element) => Math.round(element.getBoundingClientRect().left)))
  return new Set(lefts).size
}

test('a reader learns Grid from its reference page', async ({ page }) => {
  await page.goto('/components/stack')
  await followDocsLink(page, 'Grid')
  await expect(page).toHaveURL('/components/grid')
  await expect(page.getByRole('heading', { level: 1, name: 'Grid' })).toBeVisible()

  const tops = await page
    .getByRole('figure', { name: 'Example: Four equal columns' })
    .getByText(/^(Depth|New snow|Wind|Temp)$/)
    .evaluateAll((cells) => cells.map((cell) => Math.round(cell.getBoundingClientRect().top)))
  expect(new Set(tops).size).toBe(1)

  const filters = await page.getByRole('complementary', { name: 'Filters' }).boundingBox()
  expect(filters?.width).toBeCloseTo(192, 0) // 12rem

  await expect(page.getByRole('heading', { name: 'Mixing counts and templates' })).toBeVisible()
  await expect(page.getByRole('table', { name: 'Grid props' }).getByRole('rowheader', { name: 'columns' })).toBeVisible()
})

test('a template gives way to a count at a larger breakpoint', async ({ page }) => {
  const gallery = page.getByRole('list', { name: 'Winter edit photos' })
  const tile = gallery.getByRole('listitem').first()
  // A tablet and a desktop give the gallery the same width in the docs
  // column. Below lg the template fits five 7rem tracks; from lg it is four.
  await page.setViewportSize({ width: 760, height: 900 })
  await page.goto('/components/grid')
  const tablet = { list: (await gallery.boundingBox())?.width ?? 0, tile: (await tile.boundingBox())?.width ?? 0 }
  expect(tablet.tile).toBeCloseTo((tablet.list - 4 * 4) / 5, 0)
  expect(tablet.tile).toBeGreaterThanOrEqual(112)

  await page.setViewportSize({ width: 1440, height: 900 })
  const desktop = { list: (await gallery.boundingBox())?.width ?? 0, tile: (await tile.boundingBox())?.width ?? 0 }
  expect(desktop.list).toBeCloseTo(tablet.list, 0)
  expect(desktop.tile).toBeCloseTo((desktop.list - 3 * 4) / 4, 0)

  // On a phone, the template still fits whole 7rem tracks.
  await page.setViewportSize({ width: 390, height: 844 })
  expect(await galleryColumns(page)).toBe(2)
})
