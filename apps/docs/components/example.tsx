import type { ReactNode } from 'react'
import { CodeBlock } from './code-block'
import { languageOfFile } from './highlight'

export interface ExampleProps {
  /** Path under apps/docs/examples. remark-example reads it. */
  src: string
  /** A caption for the example. */
  title?: string
  /** The rendered example. Set by remark-example from `src`. */
  preview?: ReactNode
  /** The example file's text. Set by remark-example from `src`. */
  source?: string
}

/**
 * A live example and its source, from one file. In MDX write
 * `<Example src="box/responsive.tsx" />`.
 */
export function Example({ src, title, preview, source }: ExampleProps) {
  const label = title ?? src
  return (
    <figure className="example" aria-label={`Example: ${label}`}>
      <div className="example-preview">{preview}</div>
      <details className="example-source">
        <summary>Source · {src}</summary>
        <CodeBlock code={source ?? ''} language={languageOfFile(src)} title={src} />
      </details>
      {title && <figcaption>{title}</figcaption>}
    </figure>
  )
}

/** The text of a file under apps/docs/examples. In MDX write `<Source src="themes/build.ts" />`. */
export function Source({ src, source }: { src: string; source?: string }) {
  return <CodeBlock className="docs-code" code={source ?? ''} language={languageOfFile(src)} title={src} label={`Source: ${src}`} />
}
