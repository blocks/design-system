import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Modal from its reference page', async ({ page }) => {
  await page.goto('/components/separator')
  await followDocsLink(page, 'Modal')
  await expect(page).toHaveURL('/components/modal')
  await expect(page.getByRole('heading', { level: 1, name: 'Modal' })).toBeVisible()

  // Uncontrolled, server-authored: the corner close button closes it.
  await page.getByRole('button', { name: 'About this station' }).click()
  const info = page.getByRole('dialog', { name: 'Mount Hood Test Site' })
  // The page behind is hidden from assistive technology while it is open.
  const hiddenBehind = () => page.locator('main').evaluate((main) => main.closest('[aria-hidden="true"]') !== null)
  expect(await hiddenBehind()).toBe(true)
  await info.getByRole('button', { name: 'Close' }).click()
  await expect(info).toBeHidden()
  expect(await hiddenBehind()).toBe(false)

  // In a dark editor: the dialog mounts inside the themed panel.
  const editor = page.getByRole('region', { name: 'Dark editor' })
  await editor.getByRole('button', { name: 'Open editor settings' }).click()
  const settings = page.getByRole('dialog', { name: 'Editor settings' })
  await expect(settings).toBeVisible()
  expect(await editor.evaluate((element, dialog) => element.contains(dialog), await settings.elementHandle())).toBe(true)
  await expect(settings).toHaveCSS('background-color', 'rgb(17, 17, 19)')
  await page.keyboard.press('Escape')
  await expect(editor.getByRole('button', { name: 'Open editor settings' })).toBeFocused()

  for (const part of ['Modal', 'ModalTrigger', 'ModalContent', 'ModalHeader', 'ModalBody', 'ModalFooter', 'ModalClose']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})

test('a reader picks a Modal size from the reference page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/modal')
  await expect(page.getByRole('heading', { level: 2, name: 'Sizes' })).toBeVisible()
  const table = page.getByRole('table').filter({ has: page.getByRole('cell', { name: 'Photos, previews and tables' }) })
  await expect(table.getByRole('row')).toHaveCount(5)
  await expect(page.getByRole('table', { name: 'ModalContent props', exact: true }).getByRole('rowheader', { name: 'size' })).toBeVisible()

  // The xl viewer's popup reaches 64rem; the close button stays in its corner.
  await page.getByRole('button', { name: 'View the photo of the Waxed Canvas Pouch' }).click()
  const viewer = page.getByRole('dialog', { name: 'Waxed Canvas Pouch' })
  await expect(viewer).toHaveCSS('max-width', '1024px')
  const close = await viewer.getByRole('button', { name: 'Close' }).boundingBox()
  const popup = await viewer.boundingBox()
  if (!close || !popup) throw new Error('not rendered')
  expect(popup.x + popup.width - (close.x + close.width)).toBeLessThan(40)
  await page.keyboard.press('Escape')
  await expect(viewer).toBeHidden()
})
