import { expect, type Page, test } from '@playwright/test'
import { studies } from '../components/home/content'
import { pressTab } from './keyboard'

const heading = (page: Page) => page.getByRole('heading', { level: 1, name: /Build with\s*Blocks\./ })

const style = (page: Page, selector: string, property: string) =>
  page.locator(selector).evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)

test('recompose cycles all the assembly studies and wraps', async ({ page }) => {
  await page.goto('/')
  const recompose = page.getByRole('button', { name: 'Recompose', exact: true })
  const study = page.getByRole('figure').filter({ has: recompose })
  const artwork = study.getByRole('img')
  const caption = study.locator('figcaption')
  const total = String(studies.length).padStart(2, '0')
  expect(studies.slice(0, 3).map((each) => each.name)).toEqual(['Interlock', 'Ascent', 'Counterweight'])

  // Every study, then back to the first: image, alt text, caption and counter change together.
  for (const [step, expected] of [...studies, studies[0]].entries()) {
    if (step) await recompose.click()
    const number = String((step % studies.length) + 1).padStart(2, '0')
    await expect(caption).toHaveText(`${number} / ${total}${expected.name}`)
    await expect(artwork).toHaveAccessibleName(expected.alt)
    await expect(artwork).toHaveAttribute('src', expected.src)
    // The artwork loads, at the panel's reserved size.
    await expect.poll(() => artwork.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth)).toBe(960)
  }
})

test('the appearance switch themes only its specimen', async ({ page }) => {
  await page.goto('/')
  const toggle = page.getByRole('switch', { name: 'Dark mode in component preview' })
  const specimen = toggle.locator('xpath=ancestor::*[@data-ds-theme][1]')
  const pageBackground = await style(page, 'body', 'background-color')
  await expect(toggle).toHaveAttribute('aria-checked', 'false')
  await expect(specimen).toHaveCSS('background-color', 'rgb(252, 252, 253)') // slate-1

  // Keyboard.
  await toggle.focus()
  await page.keyboard.press('Space')
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
  await expect(specimen).toHaveCSS('background-color', 'rgb(17, 17, 19)') // slate-dark-1
  expect(await style(page, 'body', 'background-color')).toBe(pageBackground)
  await expect(page.locator('html')).toHaveAttribute('data-ds-theme', 'light')

  // Pointer.
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-checked', 'false')
  await expect(specimen).toHaveCSS('background-color', 'rgb(252, 252, 253)')
})

test.describe('copying', () => {
  // Reading the clipboard back needs Chromium's clipboard permissions.
  test.skip(({ browserName }) => browserName !== 'chromium', 'Clipboard permissions are Chromium-only')
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] })

  const clipboard = (page: Page) => page.evaluate(() => navigator.clipboard.readText())

  test('install commands and the example copy what they show', async ({ page }) => {
    await page.goto('/')

    // The hero copies its displayed Bun command.
    const hero = page.getByRole('button', { name: 'Copy bun install command' })
    await expect(hero).toContainText('bun add @blocks/design-system')
    await hero.click()
    await expect(page.getByRole('status').filter({ hasText: 'Copied' })).toBeVisible()
    expect(await clipboard(page)).toBe('bun add @blocks/design-system')

    // The quick start starts at Bun; npm changes the command and what's copied.
    const start = page.getByRole('region', { name: 'Get started' })
    const managers = start.getByRole('group', { name: 'Package manager' })
    await expect(managers.getByRole('button', { name: 'Bun' })).toHaveAttribute('aria-pressed', 'true')
    await expect(start.getByText('bun add @blocks/design-system', { exact: true })).toBeVisible()
    await managers.getByRole('button', { name: 'npm' }).click()
    await expect(managers.getByRole('button', { name: 'npm' })).toHaveAttribute('aria-pressed', 'true')
    const command = start.getByText('npm install @blocks/design-system', { exact: true })
    await expect(command).toBeVisible()
    await start.getByRole('button', { name: 'Copy selected install command' }).click()
    expect(await clipboard(page)).toBe(await command.textContent())

    // The example copies all of the displayed source.
    const example = start.getByRole('figure', { name: 'actions.tsx' })
    await example.getByRole('button', { name: 'Copy React example' }).click()
    await expect(example.getByRole('status')).toHaveText('Copied')
    expect(await clipboard(page)).toBe(await example.locator('pre').textContent())
    expect(await clipboard(page)).toContain('<Button variant="primary">Save</Button>')
  })
})

test('a reader moves between the landing page and the docs', async ({ page }) => {
  await page.goto('/')
  await expect(heading(page)).toBeVisible()
  await expect(page).toHaveTitle('Blocks Design System')

  // Skip to content.
  await pressTab(page)
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()

  // The header links only to the docs and GitHub; Get started jumps to the quick start.
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link')).toHaveText(['Docs', 'GitHub'])
  await expect(page.getByRole('heading', { level: 2, name: 'Elements of the System' })).toBeVisible()
  await page.getByRole('link', { name: 'Get started', exact: true }).click()
  await expect(page).toHaveURL('/#start')
  await expect(page.getByRole('heading', { level: 2, name: 'Get started' })).toBeInViewport()

  // Every docs link opens a real page in the docs shell, whose home link returns.
  const main = page.getByRole('main')
  const references = [
    { link: page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Docs', exact: true }), href: '/getting-started/installation', title: 'Installation' },
    { link: main.getByRole('link', { name: 'Documentation', exact: true }), href: '/getting-started/installation', title: 'Installation' },
    { link: main.getByRole('link', { name: /^Color tokens/ }), href: '/foundations/tokens', title: 'Tokens' },
    { link: main.getByRole('link', { name: /^Typography/ }), href: '/foundations/typography-and-fonts', title: 'Typography and fonts' },
    { link: main.getByRole('link', { name: /^Components/ }), href: '/components/box', title: 'Box' },
    { link: main.getByRole('link', { name: 'Installation guide' }), href: '/getting-started/installation', title: 'Installation' },
    { link: main.getByRole('link', { name: 'Using the docs from an agent' }), href: '/agents', title: 'Using the docs from an agent' },
  ]
  for (const { link, href, title } of references) {
    await page.goto('/')
    await link.click()
    await expect(page).toHaveURL(href)
    await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Documentation' })).toBeAttached()
  }

  // The landing page's light theme and Geist stay on the landing page.
  expect(await style(page, 'html', '--ds-font-body')).toMatch(/^\s*system-ui/)
  await page.getByRole('link', { name: 'Blocks Design System', exact: true }).click()
  await expect(page).toHaveURL('/')
  await expect(heading(page)).toBeVisible()
  expect(await style(page, 'html', '--ds-font-body')).toMatch(/^\s*"?Geist/)

  // GitHub stays external.
  await expect(page.getByRole('link', { name: 'GitHub repository' })).toHaveAttribute('href', 'https://github.com/blocks/design-system')
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })

  test('every control is reachable and nothing overflows', async ({ page }) => {
    await page.goto('/')
    await expect(heading(page)).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

    for (const control of [
      page.getByRole('link', { name: 'Docs', exact: true }),
      page.getByRole('link', { name: 'GitHub repository' }),
      page.getByRole('link', { name: 'Get started', exact: true }),
      page.getByRole('button', { name: 'Copy bun install command' }),
      page.getByRole('button', { name: 'Recompose' }),
      page.getByRole('switch', { name: 'Dark mode in component preview' }),
      page.getByRole('button', { name: 'npm' }),
      page.getByRole('button', { name: 'Copy selected install command' }),
      page.getByRole('link', { name: 'Using the docs from an agent' }),
      page.getByRole('button', { name: 'Copy React example' }),
    ]) {
      await control.scrollIntoViewIfNeeded()
      await expect(control).toBeInViewport()
      const box = await control.boundingBox()
      expect(box && box.x >= 0 && box.x + box.width <= 390).toBe(true)
    }

    // The example scrolls on its own, from the keyboard too.
    const code = page.getByRole('figure', { name: 'actions.tsx' }).locator('pre')
    expect(await code.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true)
    await code.focus()
    await expect(code).not.toHaveCSS('outline-style', 'none')
    // Under load WebKit sometimes ignores the first arrow key after focus; a reader presses again.
    await expect(async () => {
      await page.keyboard.press('ArrowRight')
      expect(await code.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
    }).toPass({ timeout: 5000 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

    // Reduced motion: the artwork doesn't animate in.
    await expect(page.getByRole('figure').filter({ has: page.getByRole('button', { name: 'Recompose' }) }).getByRole('img')).toHaveCSS(
      'animation-name',
      'none',
    )
  })

  test('focus is visible on the controls', async ({ page }) => {
    await page.goto('/')
    await pressTab(page)
    await pressTab(page)
    const brand = page.getByRole('link', { name: 'Blocks Design System home' }).first()
    await expect(brand).toBeFocused()
    await expect(brand).not.toHaveCSS('outline-style', 'none')
    const recompose = page.getByRole('button', { name: 'Recompose' })
    await recompose.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('figure').filter({ has: recompose }).locator('figcaption')).toContainText('Ascent')
  })
})

test('the landing page describes itself to agents', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', /^https?:\/\/[^/]+\/?$/)
  await expect(page.locator('head link[rel="alternate"][type="text/markdown"]')).toHaveAttribute('href', /\/index\.md$/)
  await expect(page.locator('head meta[name="description"]')).toHaveAttribute('content', /\S/)

  const markdown = await (await request.get('/index.md')).text()
  const negotiated = await request.get('/', { headers: { Accept: 'text/markdown' } })
  expect(negotiated.headers()['content-type']).toBe('text/markdown; charset=utf-8')
  expect(await negotiated.text()).toBe(markdown)
  // It says what the page says.
  expect(markdown).toMatch(/^# Blocks Design System\n/)
  expect(markdown).toContain('Composable React components and design tokens for building interfaces.')
  expect(markdown).toContain('bun add @blocks/design-system')
  expect(markdown).toContain('<Button variant="primary">Save</Button>')
  expect(markdown).toMatch(/\[Using the docs from an agent\]\(https?:\/\/[^)]+\/agents\.md\)/)
})

test('the landing page and the docs show the Blocks favicon', async ({ page, request }) => {
  for (const path of ['/', '/getting-started/installation']) {
    await page.goto(path)
    const href = await page.locator('head link[rel="icon"]').getAttribute('href')
    expect(href, path).toMatch(/^\/icon\.png/)
    const icon = await request.get(href ?? '')
    expect(icon.status(), path).toBe(200)
    expect(icon.headers()['content-type']).toBe('image/png')
  }
})
