import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Installation' }

export default function Installation() {
  return (
    <article>
      <h1>Installation</h1>
      <p>
        The package is published as <code>@blocks/design-system</code>. React and React DOM 19.3 are
        peer dependencies.
      </p>
      <pre>
        <code>bun add @blocks/design-system react react-dom</code>
      </pre>

      <h2>Install a release candidate</h2>
      <p>
        Until the first registry release, install the tarball packed from a verified revision. The
        file name carries the version, and the release notes record its SHA-256.
      </p>
      <pre>
        <code>bun add ./blocks-design-system-0.1.0-rc.0.tgz react react-dom</code>
      </pre>

      <h2>Import the styles once</h2>
      <p>Import the stylesheet in your app’s root layout, before your own CSS.</p>
      <pre>
        <code>{`import '@blocks/design-system/styles.css'`}</code>
      </pre>

      <h2>Import components from the root</h2>
      <pre>
        <code>{`import { Box, Heading } from '@blocks/design-system'`}</code>
      </pre>
    </article>
  )
}
