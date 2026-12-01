export default function Home() {
  return (
    <main style={{ padding: 'var(--ds-space-xl)', display: 'grid', gap: 'var(--ds-space-lg)' }}>
      <h1>Packed consumer</h1>
      <section className="card" aria-label="System theme card">
        <p>
          This card follows the reader’s preference. <code>tokens.css</code> came from the tarball.
        </p>
        <a href="#dark">Jump to the dark card</a>
      </section>
      <section className="card" id="dark" data-ds-theme="dark" aria-label="Dark theme card">
        <p>This card is always dark.</p>
      </section>
    </main>
  )
}
