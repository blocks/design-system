/**
 * Fails when the reference falls behind the package:
 *
 * - every page in app/nav.ts exists, and every docs page is in the nav
 * - every component or compound part the root exports has a <PropsTable> on a
 *   page in the nav, and an <Example> on that page imports it
 * - every other root export (helpers, hooks) is imported by an <Example>
 * - every <PropsTable of> names a component in props.json
 * - examples import the package only through its public entry points
 *
 * Replaces johno/june@d22e27b3 apps/www/app/design-system/{coverage,nav}.test.ts.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import props from '@blocks/design-system/props.json'
import { pages } from '../app/nav'

const docsDir = fileURLToPath(new URL('../app/(docs)/', import.meta.url))
const examplesDir = fileURLToPath(new URL('../examples/', import.meta.url))
const problems: string[] = []

const exported = Object.keys(await import('@blocks/design-system')).filter((name) => name !== 'default')
const components = new Set(Object.keys(props))

const pageFile = (href: string) => `${docsDir}${href.slice(1)}/page.mdx`
const allPages = readdirSync(docsDir, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('page.mdx'))
  .map((file) => `/${file.replace(/\/?page\.mdx$/, '')}`)
for (const href of allPages) {
  if (!pages.some((page) => page.href === href)) problems.push(`${href} is not in app/nav.ts`)
}

const tables = new Map<string, string>() // component -> page
const imports = new Map<string, Set<string>>() // page -> names imported by its examples
for (const { href } of pages) {
  const file = pageFile(href)
  if (!existsSync(file)) {
    problems.push(`app/nav.ts lists ${href}, which has no page.mdx`)
    continue
  }
  const mdx = readFileSync(file, 'utf8')
  for (const [, name] of mdx.matchAll(/<PropsTable\s+of="([^"]+)"/g)) {
    if (!name) continue
    if (!components.has(name)) problems.push(`${href}: <PropsTable of="${name}"> is not a component in props.json`)
    tables.set(name, href)
  }
  const names = new Set<string>()
  for (const [, src] of mdx.matchAll(/<(?:Example|Source)\s+src="([^"]+)"/g)) {
    const source = readFileSync(`${examplesDir}${src}`, 'utf8')
    for (const [, specifier] of source.matchAll(/from\s+['"](@blocks\/design-system[^'"]*)['"]/g)) {
      if (specifier && !/^@blocks\/design-system(\/tokens)?$/.test(specifier)) {
        problems.push(`examples/${src} imports ${specifier}; use the root or /tokens`)
      }
    }
    for (const [, list] of source.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"]@blocks\/design-system['"]/g)) {
      for (const name of (list ?? '').split(',')) {
        const clean = name.replace(/^\s*type\s+/, '').split(/\s+as\s+/)[0]?.trim()
        if (!clean) continue
        names.add(clean)
        // The dot API uses the named part: Input.Select is InputSelect.
        for (const [, part] of source.matchAll(new RegExp(`\\b${clean}\\.([A-Z]\\w*)`, 'g'))) names.add(`${clean}${part}`)
      }
    }
  }
  imports.set(href, names)
}

for (const name of exported) {
  const examplePages = [...imports].filter(([, names]) => names.has(name)).map(([href]) => href)
  if (components.has(name)) {
    const page = tables.get(name)
    if (!page) problems.push(`${name} has no <PropsTable of="${name}"> on a page in the nav`)
    else if (!imports.get(page)?.has(name)) problems.push(`${page} documents ${name} but none of its examples import it`)
  } else if (examplePages.length === 0) {
    problems.push(`${name} is exported but no example in the nav imports it`)
  }
}

if (problems.length > 0) {
  console.error(`Reference check failed:\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log(`Reference covers ${exported.length} exports on ${pages.length} pages`)
