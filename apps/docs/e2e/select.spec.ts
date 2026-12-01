import { expect, test } from '@playwright/test'

const darkBg = 'rgb(17, 17, 19)'

for (const colorScheme of ['light', 'dark'] as const) {
  test(`choose a grouped option and return to the form (${colorScheme} preference)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/components/select')
    const panel = page.getByRole('region', { name: 'Station settings' })
    const trigger = panel.getByRole('combobox', { name: 'Home station' })
    await expect(trigger).toHaveText('Mount Hood')

    // Open with the keyboard. The list mounts inside the dark panel.
    await trigger.focus()
    await page.keyboard.press('ArrowDown')
    const list = page.getByRole('listbox')
    await expect(list).toBeVisible()
    expect(await panel.evaluate((element, listbox) => element.contains(listbox), await list.elementHandle())).toBe(true)
    await expect(list.locator('..')).toHaveCSS('background-color', darkBg)
    await expect(list.getByRole('group', { name: 'Rockies' })).toBeVisible()

    // Escape dismisses and returns focus to the trigger without a change.
    await page.keyboard.press('Escape')
    await expect(list).toBeHidden()
    await expect(trigger).toBeFocused()
    await expect(trigger).toHaveText('Mount Hood')

    // A disabled option can't be committed.
    await page.keyboard.press('ArrowDown')
    const bigSky = page.getByRole('option', { name: 'Big Sky (offline)' })
    await expect(bigSky).toHaveAttribute('aria-disabled', 'true')
    await bigSky.click({ force: true })
    await expect(page.getByRole('listbox')).toBeVisible()
    await expect(trigger).toHaveText('Mount Hood')

    // Choose Alta from the Rockies group with the keyboard.
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(page.getByRole('option', { name: 'Mount Hood' })).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await expect(page.getByRole('option', { name: 'Alta' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('listbox')).toBeHidden()
    await expect(trigger).toBeFocused()
    await expect(trigger).toHaveText('Alta')

    await panel.getByRole('button', { name: 'Save home station' }).click()
    await expect(page).toHaveURL('/components/select?station=alta')
  })
}
