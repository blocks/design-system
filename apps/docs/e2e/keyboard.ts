import type { Page } from '@playwright/test'

/**
 * Moves focus like a keyboard user in each engine. WebKit follows Safari's
 * macOS default, where Tab skips links and Option-Tab reaches every control.
 */
export async function pressTab(page: Page, { shift = false } = {}) {
  const webkit = page.context().browser()?.browserType().name() === 'webkit'
  await page.keyboard.press(`${webkit ? 'Alt+' : ''}${shift ? 'Shift+' : ''}Tab`)
}
