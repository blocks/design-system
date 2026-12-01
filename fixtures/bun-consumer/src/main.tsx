// Ordinary client React, bundled by Bun: no framework, no server components.
import '@blocks/design-system/styles.css'
import { createRoot } from 'react-dom/client'
import { App } from './app'

const root = document.getElementById('root')
if (!root) throw new Error('missing #root')
createRoot(root).render(<App />)
