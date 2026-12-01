import { pressTab } from './keyboard'
import { expect, test } from '@playwright/test'

const actions = ['Edit item', 'Duplicate', 'Move to another board', 'Copy link', 'Archive', 'Delete']

test.describe('on a narrow phone', () => {
  test.use({ viewport: { width: 320, height: 800 } })

  test('follow a wrapping action list', async ({ page }) => {
    await page.goto('/components/stack')
    const list = page.getByRole('navigation', { name: 'Item actions' })
    const items = list.locator('a, button')
    await expect(items).toHaveCount(actions.length)

    const boxes = await items.evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect()
        return { name: element.textContent, top: Math.round(rect.top), left: rect.left, right: rect.right }
      }),
    )
    const listBox = await list.boundingBox()
    if (!listBox) throw new Error('the list is not laid out')

    // It wraps, and every action stays inside the list.
    expect(new Set(boxes.map((box) => box.top)).size).toBeGreaterThan(1)
    for (const box of boxes) expect(box.right).toBeLessThanOrEqual(listBox.x + listBox.width + 0.5)

    // Reading order (row by row, left to right) is the DOM order.
    const reading = [...boxes].sort((a, b) => a.top - b.top || a.left - b.left).map((box) => box.name)
    expect(reading).toEqual(actions)

    // And so is keyboard order.
    await list.getByRole('link', { name: actions[0] }).focus()
    for (const name of actions.slice(1)) {
      await pressTab(page)
      await expect(page.locator(':focus')).toHaveText(name)
    }
    await pressTab(page, { shift: true })
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#archive$/)
  })
})
