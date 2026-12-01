import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'Reset and Geist' }

export default function ResetAndFonts() {
  return (
    <main style={{ padding: 'var(--ds-space-xl)' }}>
      <h1>Reset and Geist</h1>
      <p>
        This page imports <code>reset.css</code> and <code>fonts/geist.css</code> after the tokens.
      </p>
      <p>
        <a href="/getting-started/installation">Back to installation</a>
      </p>
      <div className={styles.pulse} role="img" aria-label="Pulsing indicator" />
    </main>
  )
}
