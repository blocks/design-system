import { expect, test } from '@playwright/test'

test('a reader learns Breadcrumb and Sidebar from the reference page', async ({ page }) => {
  await page.goto('/components/table')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Breadcrumb and Sidebar' }).click()
  await expect(page).toHaveURL('/components/breadcrumb-and-sidebar')
  await expect(page.getByRole('heading', { level: 1, name: 'Breadcrumb and Sidebar' })).toBeVisible()

  const board = page.getByRole('navigation', { name: 'Board location' })
  await expect(board.getByText('Write release notes')).toHaveAttribute('aria-current', 'page')
  await expect(board.getByText('›').first()).toBeAttached()

  const views = page.getByRole('navigation', { name: 'Item views' })
  await views.getByRole('button', { name: 'Done' }).click()
  await expect(views.getByRole('button', { name: 'Done' })).toHaveAttribute('aria-pressed', 'true')
  await expect(views.getByRole('button', { name: 'Inbox' })).toHaveAttribute('aria-pressed', 'false')

  for (const part of ['BreadcrumbRoot', 'BreadcrumbItem', 'SidebarRoot', 'SidebarSection', 'SidebarItem', 'SidebarDivider']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
