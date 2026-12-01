import { expect, test } from '@playwright/test'

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('navigate a reference article by its headings', async ({ page }) => {
    await page.goto('/components/typography')
    const article = page.getByRole('article', { name: 'Station guide' })
    await expect(article).toBeVisible()

    // The outline a screen reader's heading list would show.
    const outline = await article
      .getByRole('heading')
      .evaluateAll((headings) => headings.map((heading) => `${heading.tagName} ${heading.textContent}`))
    expect(outline).toEqual(['H2 Station guide', 'H3 Snow depth', 'H3 Water content'])

    // Levels are chosen separately from size.
    await expect(article.getByRole('heading', { level: 2 })).toHaveCSS('font-size', '24px')
    await expect(article.getByRole('heading', { name: 'Snow depth' })).toHaveCSS('font-size', '20px')

    // Body copy follows its heading, and the annotation is smaller and quieter.
    const body = article.getByText('Depth is measured by an ultrasonic sensor')
    await expect(body).toHaveCSS('font-size', '16px')
    await expect(body.getByText('Sudden drops')).toHaveCSS('font-weight', '600')
    const annotation = article.getByText('Sensor accuracy is about half an inch.')
    await expect(annotation).toHaveCSS('font-size', '14px')
    expect(await annotation.evaluate((element) => element.tagName)).toBe('P')
  })
})
