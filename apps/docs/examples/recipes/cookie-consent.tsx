'use client'

import { BodySmall, Button, Heading, Link, Modal, Stack, Switch, Text, toastSuccess } from '@blocks/design-system'
import { Cookie } from 'lucide-react'
import { useCallback, useId, useRef, useState } from 'react'
import styles from './cookie-consent.module.css'

const categories = [
  {
    id: 'necessary',
    label: 'Necessary',
    description: 'Keep you signed in, remember your cart and protect forms from abuse. Always on.',
  },
  { id: 'analytics', label: 'Analytics', description: 'Count visits and see which pages help, without identifying you.' },
  { id: 'marketing', label: 'Marketing', description: 'Measure our ads on other sites and show you fewer repeats.' },
  { id: 'preferences', label: 'Preferences', description: 'Remember your language, currency and recently viewed trails.' },
] as const

type Category = (typeof categories)[number]['id']
type Choices = Record<Category, boolean>

const rejectAll: Choices = { necessary: true, analytics: false, marketing: false, preferences: false }
const acceptAll: Choices = { necessary: true, analytics: true, marketing: true, preferences: true }

function summarize(choices: Choices) {
  const on = categories.filter((category) => category.id !== 'necessary' && choices[category.id])
  return on.length === 0 ? 'Necessary only' : `Necessary, ${on.map((category) => category.label.toLowerCase()).join(', ')}`
}

// A consent banner on a mock storefront. Customize opens a dialog of
// category switches; any choice collapses the banner into a small button
// that reopens it, and focus follows to whichever is on screen.
export default function CookieConsent() {
  const titleId = useId()
  const [choices, setChoices] = useState<Choices | null>(null)
  const [bannerOpen, setBannerOpen] = useState(true)
  const [customizing, setCustomizing] = useState(false)
  const [draft, setDraft] = useState<Choices>(rejectAll)
  const settingsButton = useRef<HTMLButtonElement | null>(null)
  const interacted = useRef(false)

  // Whichever of the banner and the settings button appears takes focus,
  // except on the first render. Stable callbacks run only on mount.
  const focusOnMount = useCallback((element: HTMLElement | null) => {
    if (element && interacted.current) element.focus()
  }, [])
  const attachSettingsButton = useCallback(
    (button: HTMLButtonElement | null) => {
      settingsButton.current = button
      focusOnMount(button)
    },
    [focusOnMount],
  )

  function decide(next: Choices) {
    interacted.current = true
    setChoices(next)
    setBannerOpen(false)
    setCustomizing(false)
    toastSuccess('Cookie preferences saved', { description: summarize(next) })
  }

  function reopen() {
    interacted.current = true
    setBannerOpen(true)
  }

  function openCustomize(open: boolean) {
    if (open) setDraft(choices ?? rejectAll)
    setCustomizing(open)
  }

  return (
    <div className={styles.site}>
      {/* A stand-in page so the banner has something to sit on. */}
      <div className={styles.page} aria-hidden>
        <div className={styles.nav}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.hero} />
        <div className={styles.lines}>
          <span />
          <span />
          <span />
        </div>
      </div>

      {bannerOpen ? (
        <section className={styles.banner} aria-labelledby={titleId}>
          <Stack gap="sm">
            <Stack direction="row" gap="sm" align="center">
              <span className={styles.icon}>
                <Cookie aria-hidden size={16} />
              </span>
              <Heading as="h3" id={titleId} ref={focusOnMount} tabIndex={-1} fontSize="md" margin="none">
                We use cookies
              </Heading>
            </Stack>
            <BodySmall color="text-muted" margin="none">
              Necessary cookies run Fernway Outfitters. With your OK, others help us measure traffic and ads.{' '}
              <Link href="#cookie-policy" fontSize="sm">
                Cookie policy
              </Link>
            </BodySmall>
          </Stack>
          <div className={styles.actions}>
            <Button type="button" variant="link" onClick={() => openCustomize(true)}>
              Customize
            </Button>
            {/* Rejecting is exactly as easy and as prominent as accepting. */}
            <Button type="button" variant="primary" onClick={() => decide(rejectAll)}>
              Reject all
            </Button>
            <Button type="button" variant="primary" onClick={() => decide(acceptAll)}>
              Accept all
            </Button>
          </div>
        </section>
      ) : (
        <div className={styles.collapsed}>
          <Button type="button" size="sm" ref={attachSettingsButton} onClick={reopen}>
            <Cookie aria-hidden size={16} />
            Cookie settings
          </Button>
          {choices && (
            <Text fontSize="xs" color="text-muted">
              {summarize(choices)}
            </Text>
          )}
        </div>
      )}

      <Modal open={customizing} onOpenChange={openCustomize}>
        {/* After a choice the banner is gone, so focus lands on the settings button. */}
        <Modal.Content finalFocus={() => settingsButton.current ?? true}>
          <Modal.Header>Cookie settings</Modal.Header>
          <Modal.Body>Choose which cookies Fernway Outfitters can use. You can change this any time.</Modal.Body>
          <ul className={styles.categories}>
            {categories.map((category) => (
              <li key={category.id}>
                <Stack gap="xxs">
                  <Text id={`${titleId}-${category.id}`} fontWeight="semibold" fontSize="sm">
                    {category.label}
                  </Text>
                  <BodySmall id={`${titleId}-${category.id}-about`} color="text-muted" margin="none">
                    {category.description}
                  </BodySmall>
                </Stack>
                <Switch
                  aria-labelledby={`${titleId}-${category.id}`}
                  aria-describedby={`${titleId}-${category.id}-about`}
                  checked={draft[category.id]}
                  disabled={category.id === 'necessary'}
                  onCheckedChange={(checked) => setDraft((current) => ({ ...current, [category.id]: checked }))}
                />
              </li>
            ))}
          </ul>
          <Modal.Footer>
            <Button type="button" variant="ghost" onClick={() => decide(acceptAll)}>
              Accept all
            </Button>
            <Button type="button" variant="primary" onClick={() => decide(draft)}>
              Save choices
            </Button>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </div>
  )
}
