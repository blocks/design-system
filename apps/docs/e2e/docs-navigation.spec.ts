import { expect, test } from '@playwright/test'
import { nav, pages } from '../app/nav'
import { enterDocs } from './docs-nav'

test('a reader finds an example, reads its source and returns', async ({ page }) => {
  await page.goto('/getting-started/installation')
  const docsNav = page.getByRole('navigation', { name: 'Documentation' })
  const gettingStarted = docsNav.getByRole('list', { name: 'Getting started' })
  await expect(gettingStarted.getByRole('link', { name: 'Installation' })).toHaveAttribute('aria-current', 'page')

  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Writing docs pages/ }).click()
  await expect(page).toHaveURL('/getting-started/writing-docs')
  await expect(page).toHaveTitle('Writing docs pages · Blocks Design System')
  await expect(docsNav.getByRole('link', { name: 'Writing docs pages' })).toHaveAttribute('aria-current', 'page')

  const example = page.getByRole('figure', { name: 'Example: Release status' })
  await expect(example.getByRole('status')).toHaveText('Release candidate 0.1.0-rc.0 is ready to verify.')
  const source = example.getByText('export default function ReleaseStatus()')
  await expect(source).toBeHidden()
  await example.getByText('Source · writing-docs/release-status.tsx').click()
  await expect(source).toBeVisible()

  // Section headings link to themselves.
  await page.getByRole('link', { name: 'Examples', exact: true }).click()
  await expect(page).toHaveURL('/getting-started/writing-docs#examples')

  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Installation/ }).click()
  await expect(page).toHaveURL('/getting-started/installation')
  await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL('/getting-started/writing-docs#examples')
  await expect(page.getByRole('heading', { level: 1, name: 'Writing docs pages' })).toBeVisible()
})

// One test per section (and group), so a long section runs alongside the others.
const sections = nav.flatMap((section) => [
  ...(section.items ? [{ title: section.title, items: section.items }] : []),
  ...(section.groups ?? []).map((group) => ({ title: `${section.title}: ${group.title}`, items: group.items })),
])

test('the sections cover every nav entry', () => {
  expect(sections.flatMap((section) => section.items)).toEqual(pages)
})

for (const section of sections) {
  test(`every ${section.title} entry opens a page with the same heading`, async ({ page }) => {
    for (const { title, href } of section.items) {
      const response = await page.goto(href)
      expect(response?.status(), href).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
      await expect(page).toHaveTitle(`${title} · Blocks Design System`)
    }
  })
}

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the menu opens the docs navigation and closes after a link', async ({ page }) => {
    await enterDocs(page)
    const menu = page.getByRole('button', { name: 'Menu' })
    const docsNav = page.getByRole('navigation', { name: 'Documentation' })
    await expect(docsNav).toBeHidden()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await menu.focus()
    await page.keyboard.press('Enter')
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await docsNav.getByRole('link', { name: 'Writing docs pages' }).click()
    await expect(page).toHaveURL('/getting-started/writing-docs')
    await expect(docsNav).toBeHidden()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
  })
})
