import type { MetadataRoute } from 'next'
import { pages } from './nav'

// Set DOCS_ORIGIN to the deployed address when the docs are deployed.
const origin = process.env.DOCS_ORIGIN ?? 'http://localhost:4310'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${origin}/` }, ...pages.map((page) => ({ url: `${origin}${page.href}` }))]
}
