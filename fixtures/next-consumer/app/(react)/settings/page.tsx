// A Server Component page; the themed panel with overlays is client-authored.
import { Heading } from '@blocks/design-system'
import { ThemedSettings } from './themed-settings'

export default function Settings() {
  return (
    <main>
      <Heading as="h1">Settings</Heading>
      <ThemedSettings />
    </main>
  )
}
