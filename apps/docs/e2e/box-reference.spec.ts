import { expect, test } from '@playwright/test'

test('a reader learns Box from its reference page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Box', exact: true }).click()
  await expect(page).toHaveURL('/components/box')
  await expect(page.getByRole('heading', { level: 1, name: 'Box' })).toBeVisible()
  await expect(page.getByText("import { Box } from '@blocks/design-system'").first()).toBeVisible()

  // Polymorphic hosts: a native nav and next/link.
  await expect(page.getByRole('navigation', { name: 'Station sections' }).getByRole('link')).toHaveCount(2)
  await page.getByRole('link', { name: 'Jump to refs with next/link' }).click()
  await expect(page).toHaveURL('/components/box#refs')

  // The ref example is client-authored and focuses the input it was given.
  await page.getByRole('button', { name: 'Focus the search' }).click()
  await expect(page.getByLabel('Station', { exact: true })).toBeFocused()

  // Every example shows its source.
  const asComponent = page.getByRole('figure', { name: 'Example: box/as-component.tsx' })
  await asComponent.getByText('Source · box/as-component.tsx').click()
  await expect(asComponent.getByText("<Box as={Link} href=\"/components/box#refs\"")).toBeVisible()

  const props = page.getByRole('table', { name: 'Box props' })
  await expect(props.getByRole('rowheader', { name: 'flexDirection' })).toBeVisible()
  await expect(props.getByRole('rowheader', { name: 'marginX' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'styling escape hatches' })).toHaveAttribute('href', '/components/box#escape-hatches')
})
