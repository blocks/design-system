import { expect, test } from '@playwright/test'

for (const colorScheme of ['light', 'dark'] as const) {
  test(`inspect details and return to the triggering item (${colorScheme} preference)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/components/popover')
    const list = page.getByRole('region', { name: 'Stations' })
    await list.scrollIntoViewIfNeeded()
    const scrollY = await page.evaluate(() => window.scrollY)
    const hoodTrigger = list.getByRole('button', { name: 'Mount Hood details' })

    // Open from the keyboard: the popover is named, themed and mounted in the list.
    await hoodTrigger.focus()
    await page.keyboard.press('Enter')
    const hood = page.getByRole('dialog', { name: 'Mount Hood' })
    await expect(hood).toBeVisible()
    await expect(hood).toHaveAccessibleDescription('Snow pillow at 5,370 ft, reporting hourly.')
    expect(await list.evaluate((element, popup) => element.contains(popup), await hood.elementHandle())).toBe(true)
    await expect(hood).toHaveCSS('color', 'rgb(237, 238, 240)') // slate-dark-12 in both preferences

    // Escape dismisses it, focus returns to its trigger and the page stays put.
    await page.keyboard.press('Escape')
    await expect(hood).toBeHidden()
    await expect(hoodTrigger).toBeFocused()
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollY)

    // A second instance is independent: opening Alta leaves Mount Hood closed.
    await list.getByRole('button', { name: 'Alta details' }).click()
    const alta = page.getByRole('dialog', { name: 'Alta' })
    await expect(alta).toBeVisible()
    await expect(hood).toBeHidden()
    // Done from the keyboard: the popup can still be settling its position,
    // which would make a click's coordinates stale.
    await alta.getByRole('button', { name: 'Done' }).focus()
    await page.keyboard.press('Enter')
    await expect(alta).toBeHidden()
    await expect(list.getByRole('button', { name: 'Alta details' })).toBeFocused()
  })
}
