import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns AppLayout from its reference page', async ({ page }) => {
  await page.goto('/components/nav-list')
  await followDocsLink(page, 'AppLayout and SidebarToggle')
  await expect(page).toHaveURL('/components/app-layout')
  await expect(page.getByRole('heading', { level: 1, name: 'AppLayout and SidebarToggle' })).toBeVisible()
  await expect(page.getByRole('figure', { name: 'Source: app-layout/app-shell.tsx' })).toContainText('<AppLayoutSidebar>')
  await expect(page.getByRole('figure', { name: 'Source: app-layout/client-shell.tsx' })).toContainText('<AppLayout.Root>')

  // The site's own toggle controls the sidebar by id.
  const menu = page.getByRole('button', { name: 'Menu' })
  const controls = await menu.getAttribute('aria-controls')
  expect(controls).toBeTruthy()
  await expect(page.locator(`[id="${controls}"]`)).toHaveRole('complementary')

  for (const part of ['AppLayoutProvider', 'AppLayoutRoot', 'AppLayoutTopBar', 'AppLayoutContent', 'AppLayoutSidebar', 'AppLayoutMain', 'SidebarToggle']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
