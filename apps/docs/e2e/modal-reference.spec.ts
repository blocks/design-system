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
