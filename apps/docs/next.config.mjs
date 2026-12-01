import { fileURLToPath } from 'node:url'
import createMDX from '@next/mdx'

// Turbopack accepts only serializable loader options, so local plugins are
// passed by absolute path and resolved by the MDX loader.
const localPlugin = (path) => fileURLToPath(new URL(path, import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
}

const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm', localPlugin('./mdx/remark-example.mjs')],
    rehypePlugins: [
      'rehype-slug',
      ['rehype-autolink-headings', { behavior: 'wrap', properties: { 'data-heading-anchor': '' } }],
    ],
  },
})

export default withMDX(nextConfig)
