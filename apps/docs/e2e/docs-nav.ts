import { expect, type Page } from '@playwright/test'
import { nav, pages } from '../app/nav'

/**
 * Enters the docs the way a reader does from the landing page: its Docs link
 * opens the installation guide in the docs shell. The two have different root
 * layouts, so this loads a new document; like `page.goto`, it returns once it
 * has loaded, after the shell has settled (on a phone, the drawer closes).
 */
export async function enterDocs(page: Page) {
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Docs', exact: true }).click()
  await expect(page).toHaveURL('/getting-started/installation')
  await page.waitForLoadState('load')
  await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible()
}

/**
 * Follows a link in the docs sidebar, opening its group first if it is closed,
 * and returns once the page has arrived: client-side navigation resolves the
 * click before the new page renders.
 */
export async function followDocsLink(page: Page, title: string) {
  const sidebar = page.getByRole('navigation', { name: 'Documentation' })
  const group = nav.flatMap((section) => section.groups ?? []).find((candidate) => candidate.items.some((item) => item.title === title))
  if (group) {
    const toggle = sidebar.getByRole('button', { name: group.title, exact: true })
    if ((await toggle.getAttribute('aria-expanded')) === 'false') await toggle.click()
  }
  await sidebar.getByRole('link', { name: title, exact: true }).click()
  const href = pages.find((item) => item.title === title)?.href
  if (href) await expect(page).toHaveURL(href)
  await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeVisible()
}
