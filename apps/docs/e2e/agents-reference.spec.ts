import { expect, test } from '@playwright/test'

test('a reader learns how to give an agent the docs', async ({ page, request }) => {
  await page.goto('/')
  await page.getByRole('main').getByRole('link', { name: 'Using the docs from an agent' }).click()
  await expect(page).toHaveURL('/agents')
  const docsNav = page.getByRole('navigation', { name: 'Documentation' })
  await expect(docsNav.getByRole('link', { name: 'Using the docs from an agent' })).toHaveAttribute('aria-current', 'page')

  // The page names the configured address, and it serves what it says.
  const llms = page.getByRole('main').getByRole('link', { name: /\/llms\.txt$/ })
  const llmsUrl = await llms.getAttribute('href')
  expect(new URL(llmsUrl ?? '').pathname).toBe('/llms.txt')
  expect((await request.get('/llms.txt')).status()).toBe(200)

  await page.getByRole('main').getByRole('link', { name: 'MCP server', exact: true }).first().click()
  await expect(page).toHaveURL('/agents/mcp')
  await expect(page.getByRole('heading', { level: 1, name: 'MCP server' })).toBeVisible()
  const claudeCode = page.getByRole('figure', { name: 'Connect Claude Code' })
  await expect(claudeCode).toContainText(/^Claude Code\s*claude mcp add --transport http blocks-design-system https?:\/\/\S+\/mcp$/)
  await expect(page.getByRole('figure', { name: 'Connect Cursor' })).toContainText('.cursor/mcp.json')
  await expect(page.getByRole('figure', { name: 'Connect VS Code' })).toContainText('"type":"http"')

  // The same snippets are in the page's Markdown.
  const markdown = await (await request.get('/agents/mcp.md')).text()
  expect(markdown).toMatch(/Claude Code:\n\n```sh\nclaude mcp add --transport http blocks-design-system https?:\/\/\S+\/mcp\n```/)
  expect(markdown).not.toContain('<McpSetup')

  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Markdown and llms\.txt/ }).click()
  await expect(page).toHaveURL('/agents/markdown')
  await page.getByRole('link', { name: 'llms.txt', exact: true }).first().click()
  await expect(page).toHaveURL('/agents/markdown#llmstxt')
})
