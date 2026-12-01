import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns NavList from its reference page', async ({ page }) => {
  await page.goto('/components/tabs')
  await followDocsLink(page, 'NavList')
  await expect(page).toHaveURL('/components/nav-list')
  await expect(page.getByRole('heading', { level: 1, name: 'NavList' })).toBeVisible()

  const station = page.getByRole('navigation', { name: 'Station pages' })
  await expect(station.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page')
  await station.getByRole('button', { name: 'Charts' }).click()
  await expect(station.getByRole('link', { name: 'Water equivalent' })).toBeVisible()

  // The client-authored example marks this page as current through the router.
  const routed = page.getByRole('navigation', { name: 'Navigation components' })
  await expect(routed.getByRole('link', { name: 'NavList' })).toHaveAttribute('aria-current', 'page')
  await routed.getByRole('link', { name: 'Tabs' }).click()
  await expect(page).toHaveURL('/components/tabs')

  await page.goBack()
  for (const part of ['NavList', 'NavListSection', 'NavListHeading', 'NavListItem', 'NavListGroup']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
