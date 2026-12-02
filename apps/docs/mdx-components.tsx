import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'
import { DocsUrl, McpSetup } from './components/agent-setup'
import { Example, Source } from './components/example'
import { PropsTable } from './components/props-table'
import { ScalarTokenTables, SemanticColorTable } from './components/token-tables'

/**
 * Internal links, including heading anchors, go through next/link. A native
 * hash link adds a history entry the App Router cannot restore, so Back
 * from a later page would keep the later page's content.
 */
function Anchor({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('/') || href.startsWith('#')) {
    return <Link href={href} {...props} />
  }
  return <a href={href} {...props} />
}

const components: MDXComponents = {
  a: Anchor,
  DocsUrl,
  Example,
  McpSetup,
  PropsTable,
  ScalarTokenTables,
  SemanticColorTable,
  Source,
}

export function useMDXComponents(): MDXComponents {
  return components
}
