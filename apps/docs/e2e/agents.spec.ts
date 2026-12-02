import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client'
import { expect, test } from '@playwright/test'
import { pages } from '../app/nav'

// Absolute links in the Markdown name the configured origin; the journeys
// follow them on the server under test by path.
const pathOf = (url: string) => new URL(url).pathname

test('an agent finds a component in llms.txt and reads its Markdown', async ({ request }) => {
  const index = await request.get('/llms.txt')
  expect(index.status()).toBe(200)
  expect(index.headers()['content-type']).toBe('text/plain; charset=utf-8')
  const llms = await index.text()
  expect(llms).toMatch(/^# Blocks Design System\n\n> /)
  // Every nav page is listed once, linked to its Markdown, with what it's for.
  for (const { title, href } of pages) {
    expect(llms, href).toContain(`- [${title}](`)
    expect(llms, href).toMatch(new RegExp(`\\]\\([^)]*${href.replaceAll('/', '\\/')}\\.md\\): \\S`))
  }
  const select = /- \[Select\]\(([^)]+)\)/.exec(llms)?.[1]
  expect(select).toBeTruthy()

  const page = await request.get(pathOf(select as string))
  expect(page.status()).toBe(200)
  expect(page.headers()['content-type']).toBe('text/markdown; charset=utf-8')
  expect(page.headers().link).toMatch(/\/components\/select>; rel="canonical"$/)
  const markdown = await page.text()
  expect(markdown).toMatch(/^# Select\n/)
  // An example is its source, a props table is a table, and nothing is JSX.
  expect(markdown).toContain("import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from '@blocks/design-system'")
  expect(markdown).toMatch(/\*\*Example: [^*]+\*\* \(`examples\/select\/[\w-]+\.tsx`\)\n\n```tsx\n/)
  expect(markdown).toContain('| Prop | Type | Default | Description |')
  expect(markdown).not.toMatch(/<(Example|PropsTable|Source)\b/)
  expect(markdown).not.toContain('export const metadata')
  // Links between pages lead to Markdown.
  expect(markdown).toMatch(/\]\(https?:\/\/[^)]+\/components\/[\w-]+\.md(#[\w-]+)?\)/)
})

test('a page answers in Markdown when asked, and in HTML otherwise', async ({ request, page }) => {
  const asked = await request.get('/components/tabs', { headers: { Accept: 'text/markdown' } })
  expect(asked.headers()['content-type']).toBe('text/markdown; charset=utf-8')
  expect(asked.headers().vary).toContain('Accept')
  expect(await asked.text()).toBe(await (await request.get('/components/tabs.md')).text())

  const browser = await request.get('/components/tabs', { headers: { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' } })
  expect(browser.headers()['content-type']).toContain('text/html')
  const ranked = await request.get('/components/tabs', { headers: { Accept: 'text/markdown;q=0.5, text/html' } })
  expect(ranked.headers()['content-type']).toContain('text/html')

  const missing = await request.get('/components/carousel.md')
  expect(missing.status()).toBe(404)
  expect(await missing.text()).toContain('/llms.txt lists every page')

  // The HTML page names its Markdown and describes itself.
  await page.goto('/components/tabs')
  const alternate = page.locator('head link[rel="alternate"][type="text/markdown"]')
  await expect(alternate).toHaveAttribute('href', /\/components\/tabs\.md$/)
  await expect(page.locator('head meta[name="description"]')).toHaveAttribute('content', /\S/)
  const home = await request.get('/', { headers: { Accept: 'text/markdown' } })
  expect(await home.text()).toMatch(/^# Blocks Design System\n[\s\S]*## For agents\n/)
})

test('the docs sitemap and llms-full.txt hold every page in reading order', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.md')).text()
  const full = await (await request.get('/llms-full.txt')).text()
  expect(full).toContain(`${pages.length} documents, complete and in reading order.`)
  let sitemapAt = -1
  let fullAt = -1
  for (const { title, href } of pages) {
    const inSitemap = sitemap.indexOf(`  - [${title}](`, sitemapAt + 1)
    const inFull = full.indexOf(`title: ${title}\n`, fullAt + 1)
    expect(inSitemap, href).toBeGreaterThan(sitemapAt)
    expect(inFull, href).toBeGreaterThan(fullAt)
    sitemapAt = inSitemap
    fullAt = inFull
  }
  const button = await (await request.get('/components/button.md')).text()
  expect(full).toContain(button)
})

test('an MCP client searches the docs and reads a page', async ({ baseURL, request }) => {
  const client = new Client({ name: 'docs-journey', version: '1.0.0' })
  await client.connect(new StreamableHTTPClientTransport(new URL('/mcp', baseURL)))
  try {
    expect(client.getServerVersion()?.name).toBe('blocks-design-system')
    expect(client.getInstructions()).toContain('search_docs')
    const { tools } = await client.listTools()
    expect(tools.map((tool) => tool.name).sort()).toEqual(['get_doc', 'search_docs'])
    expect(tools.every((tool) => tool.annotations?.readOnlyHint)).toBe(true)

    const search = await client.callTool({ name: 'search_docs', arguments: { query: 'Select controlled', limit: 5 } })
    const { results } = search.structuredContent as { results: { title: string; uri: string; url: string }[] }
    expect(results.length).toBeGreaterThan(0)
    expect(results[0]).toMatchObject({ title: 'Select', uri: 'blocks://docs/components/select' })
    // A hit links to its section's heading on the HTML page.
    const [hitPath, anchor] = pathOf(results[0]?.url ?? '').split('#')
    if (anchor) {
      const html = await (await request.get(pathOf(results[0]?.url ?? ''))).text()
      expect(html).toContain(`id="${anchor}"`)
    } else {
      expect(hitPath).toBe('/components/select')
    }

    const nothing = await client.callTool({ name: 'search_docs', arguments: { query: 'kubernetes carousel' } })
    expect((nothing.structuredContent as { results: unknown[] }).results).toEqual([])

    // get_doc returns exactly the page's Markdown, from any form of its path.
    const origin = new URL(results[0]?.url ?? '').origin
    const markdown = await (await request.get('/components/select.md')).text()
    for (const path of ['/components/select', 'components/select', results[0]?.uri, `${origin}/components/select.md`]) {
      const doc = await client.callTool({ name: 'get_doc', arguments: { path } })
      expect(doc.isError, path).toBeFalsy()
      expect((doc.content as { type: string; text: string }[])[0]?.text, path).toBe(markdown)
    }

    for (const path of ['/etc/passwd', '../app/nav.ts', 'https://example.com/components/select']) {
      const refused = await client.callTool({ name: 'get_doc', arguments: { path } })
      expect(refused.isError, path).toBe(true)
      expect((refused.content as { text: string }[])[0]?.text).toContain('search_docs')
    }

    const { resources } = await client.listResources()
    expect(resources).toHaveLength(pages.length)
    const tabs = resources.find((resource) => resource.uri === 'blocks://docs/components/tabs')
    expect(tabs?.mimeType).toBe('text/markdown')
    const read = await client.readResource({ uri: 'blocks://docs/components/tabs' })
    expect((read.contents[0] as { text: string }).text).toBe(await (await request.get('/components/tabs.md')).text())
  } finally {
    await client.close()
  }

  // It's an endpoint for MCP clients, not a page.
  expect((await request.get('/mcp')).status()).toBe(405)
})
