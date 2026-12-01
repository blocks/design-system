const panel = {
  padding: 'var(--ds-space-lg)',
  color: 'var(--ds-color-text)',
  backgroundColor: 'var(--ds-color-bg)',
  border: 'var(--ds-border-width-sm) solid var(--ds-color-border)',
  borderRadius: 'var(--ds-border-radius-md)',
}

export default function AdjacentThemes() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', gap: 16 }}>
      <section data-ds-theme="light" aria-label="Light theme" style={panel}>
        <p style={{ margin: 0 }}>Always light</p>
        <p style={{ margin: 0, color: 'var(--ds-color-accent-text)' }}>Accent text</p>
      </section>
      <section data-ds-theme="dark" aria-label="Dark theme" style={panel}>
        <p style={{ margin: 0 }}>Always dark</p>
        <p style={{ margin: 0, color: 'var(--ds-color-accent-text)' }}>Accent text</p>
      </section>
    </div>
  )
}
