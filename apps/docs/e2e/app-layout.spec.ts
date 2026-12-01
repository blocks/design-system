import { pressTab } from './keyboard'
import { expect, test } from '@playwright/test'

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('navigate the docs using the mobile drawer', async ({ page }) => {
    await page.goto('/getting-started/installation')
    const menu = page.getByRole('button', { name: 'Menu' })
    const docsNav = page.getByRole('navigation', { name: 'Documentation' })
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(docsNav).toBeHidden()

    // Open: focus moves into the drawer. Escape: back to Menu.
    await menu.focus()
    await page.keyboard.press('Enter')
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await expect(docsNav.getByRole('link', { name: 'Installation' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(docsNav).toBeHidden()
    await expect(menu).toBeFocused()

    // Closed drawer links are out of the Tab order.
    await pressTab(page)
    await expect(page.getByRole('link', { name: 'Blocks Design System' })).toBeFocused()

    // Follow a nested link: the drawer closes and focus lands on the new page.
    await menu.click()
    await docsNav.getByRole('button', { name: 'Forms', exact: true }).click()
    await docsNav.getByRole('link', { name: 'Field', exact: true }).click()
    await expect(page).toHaveURL('/components/field')
    await expect(page.getByRole('heading', { level: 1, name: 'Field' })).toBeVisible()
    await expect(docsNav).toBeHidden()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(page.getByRole('main')).toBeFocused()
  })
})

test('the desktop layout stays usable across resizing', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/components/app-layout')
  const docsNav = page.getByRole('navigation', { name: 'Documentation' })
  const main = page.getByRole('main')
  const beside = async () => {
    const [nav, content] = [await docsNav.boundingBox(), await main.boundingBox()]
    return !!nav && !!content && nav.x + nav.width <= content.x + 1
  }
  await expect(docsNav).toBeVisible()
  expect(await beside()).toBe(true)
  await expect(page.getByRole('status', { name: 'Docs sidebar state' })).toHaveText('The docs sidebar is open.')

  // Narrow: the sidebar becomes a closed drawer.
  await page.setViewportSize({ width: 600, height: 900 })
  await expect(docsNav).toBeHidden()
  await expect(page.getByRole('status', { name: 'Docs sidebar state' })).toHaveText(
    'The docs sidebar is closed, as a drawer on this narrow screen.',
  )

  // Wide again: back beside the content, and the page doesn't scroll sideways.
  await page.setViewportSize({ width: 1280, height: 900 })
  await expect(docsNav).toBeVisible()
  expect(await beside()).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1280)

  // The toggle also collapses it on desktop, and the example reports it.
  await page.getByRole('button', { name: 'Close the docs sidebar' }).click()
  await expect(docsNav).toBeHidden()
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(docsNav).toBeVisible()
})
