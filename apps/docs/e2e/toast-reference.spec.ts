import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns toasts from the reference page', async ({ page }) => {
  await page.goto('/components/menu')
  await followDocsLink(page, 'Toast and Toaster')
  await expect(page).toHaveURL('/components/toast')
  await expect(page.getByRole('heading', { level: 1, name: 'Toast and Toaster' })).toBeVisible()
  await expect(page.getByRole('figure', { name: 'Source: toast/root-layout.tsx' })).toContainText('<Toaster />')

  const notices = page.getByRole('region', { name: 'Notifications' }).getByRole('dialog')
  for (const [button, type] of [['Success', 'success'], ['Info', 'info'], ['Default', 'default']] as const) {
    await page.getByRole('button', { name: button, exact: true }).click()
    await expect(notices.first()).toHaveAttribute('data-type', type)
  }
  await page.getByRole('button', { name: 'Close all' }).click()
  await expect(notices).toHaveCount(0)
  await expect(page.getByRole('region', { name: 'Toaster props', exact: true })).toBeAttached()
})
