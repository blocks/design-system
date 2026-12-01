import Link from 'next/link'

export default function Home() {
  return (
    <article>
      <h1>Blocks Design System</h1>
      <p>
        One React component library, a CSS-only token distribution and this reference. Every
        component is imported from <code>@blocks/design-system</code>.
      </p>
      <p>
        <Link href="/getting-started/installation">Install the package</Link> to start.
      </p>
    </article>
  )
}
