import type { MetadataRoute } from 'next'

// Set DOCS_ORIGIN to the deployed address when the docs are deployed.
const origin = process.env.DOCS_ORIGIN ?? 'http://localhost:4310'

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/', disallow: '/demos/' }], sitemap: `${origin}/sitemap.xml` }
}
