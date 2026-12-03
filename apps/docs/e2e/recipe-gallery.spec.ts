import { expect, test } from '@playwright/test'
import { nav } from '../app/nav'

const recipes = (nav.find((section) => section.title === 'Recipes')?.groups ?? []).flatMap((group) => group.items)

test.describe('every recipe on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  for (const { title, href } of recipes) {
    test(`${title} renders without errors and fits the screen`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })

      await page.goto(href)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
      const example = page.getByRole('figure', { name: /^Example:/ }).first()
      await expect(example).toBeVisible()
      await page.waitForLoadState('load')

      // Wide content scrolls inside its own region; the page never scrolls sideways.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, 'sideways page overflow in px').toBeLessThanOrEqual(0)
      expect(errors).toEqual([])
    })
  }
})
