import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Media from its reference page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/link')
  await followDocsLink(page, 'Media')
  await expect(page).toHaveURL('/components/media')

  // Fit and focal point: the same photograph, cropped two ways and contained.
  const fit = page.getByRole('figure', { name: 'Example: Fit and focal point' })
  const frames = fit.getByRole('figure')
  await expect(frames).toHaveCount(3)
  // The photographs are decorative here (alt=""), so they have no img role.
  await expect(frames.nth(1).locator('img')).toHaveCSS('object-position', '70% 77%')
  await expect(frames.nth(2).locator('img')).toHaveCSS('object-fit', 'contain')

  // A <picture> source chooses the file; artwork is centered in the frame.
  const picture = page.getByRole('figure', { name: 'Example: A picture and drawn artwork' })
  const mug = picture.getByRole('img', { name: 'A white speckled enamel mug' })
  await expect.poll(() => mug.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain('enamel-mug-960.webp')
  const tree = picture.getByRole('img', { name: 'A drawn pine tree' })
  const [art, frame] = await Promise.all([tree.boundingBox(), tree.locator('..').boundingBox()])
  expect(Math.abs((art?.x ?? 0) - (frame?.x ?? 0) - ((frame?.x ?? 0) + (frame?.width ?? 0) - (art?.x ?? 0) - (art?.width ?? 0)))).toBeLessThan(1)

  // Corner overlays sit in their corners.
  const placements = page.getByRole('figure', { name: 'Example: Overlay placements' })
  const image = await placements.locator('img').boundingBox()
  const topEnd = await placements.getByText('top-end', { exact: true }).boundingBox()
  const bottomStart = await placements.getByText('bottom-start', { exact: true }).boundingBox()
  expect((topEnd?.y ?? 0) - (image?.y ?? 0)).toBeLessThan(24)
  expect((image?.x ?? 0) + (image?.width ?? 0) - ((topEnd?.x ?? 0) + (topEnd?.width ?? 0))).toBeLessThan(24)
  expect((bottomStart?.x ?? 0) - (image?.x ?? 0)).toBeLessThan(24)
  expect((image?.y ?? 0) + (image?.height ?? 0) - ((bottomStart?.y ?? 0) + (bottomStart?.height ?? 0))).toBeLessThan(24)

  for (const [part, prop] of [['Media', 'aspectRatio'], ['MediaImage', 'focalPoint'], ['MediaOverlay', 'placement']] as const) {
    await expect(page.getByRole('table', { name: `${part} props` }).getByRole('rowheader', { name: prop })).toBeVisible()
  }
})
