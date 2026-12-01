import { expect, test } from '@playwright/test'

test('a contributor finds how to verify and pack a release', async ({ page }) => {
  await page.goto('/getting-started/writing-docs')
  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Contributing and releases/ }).click()
  await expect(page).toHaveURL('/getting-started/releases')
  await expect(page.getByRole('heading', { level: 1, name: 'Contributing and releases' })).toBeVisible()
  for (const command of ['bun run verify', 'bun run pack', 'bun install --frozen-lockfile']) {
    await expect(page.getByText(command).first()).toBeVisible()
  }
  await expect(page.getByRole('link', { name: 'changelog' })).toHaveAttribute('href', /CHANGELOG\.md$/)
})
