import type { Page } from '@playwright/test'
import { nav } from '../app/nav'

/** Follows a link in the docs sidebar, opening its group first if it is closed. */
export async function followDocsLink(page: Page, title: string) {
  const sidebar = page.getByRole('navigation', { name: 'Documentation' })
  const group = nav.flatMap((section) => section.groups ?? []).find((candidate) => candidate.items.some((item) => item.title === title))
  if (group) {
    const toggle = sidebar.getByRole('button', { name: group.title, exact: true })
    if ((await toggle.getAttribute('aria-expanded')) === 'false') await toggle.click()
  }
  await sidebar.getByRole('link', { name: title, exact: true }).click()
}
