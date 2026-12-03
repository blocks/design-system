'use client'

import { Badge, Button, Field, Select, Stack, Text } from '@blocks/design-system'
import { AtSign, ChevronDown, Globe, type LucideIcon, Mail, MessageCircle, Rss } from 'lucide-react'
import { type FormEvent, useId, useRef, useState } from 'react'
import styles from './site-footer.module.css'

const columns: { title: string; links: { label: string; badge?: string }[] }[] = [
  { title: 'Product', links: [{ label: 'Features' }, { label: 'Pricing' }, { label: 'Integrations' }, { label: 'Changelog' }, { label: 'Status' }] },
  { title: 'Developers', links: [{ label: 'API reference' }, { label: 'Webhooks' }, { label: 'SDKs' }, { label: 'Sandbox' }] },
  { title: 'Resources', links: [{ label: 'Guides' }, { label: 'Templates' }, { label: 'Webinars' }, { label: 'Community' }] },
  { title: 'Company', links: [{ label: 'About' }, { label: 'Careers', badge: 'Hiring' }, { label: 'Press' }, { label: 'Contact' }] },
]

const languages = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'ja', label: '日本語' },
]

const socials: { label: string; href: string; icon: LucideIcon }[] = [
  { label: 'Harbor community forum', href: '#site-footer-forum', icon: MessageCircle },
  { label: 'Harbor on the fediverse', href: '#site-footer-social', icon: AtSign },
  { label: 'Harbor blog feed', href: '#site-footer-rss', icon: Rss },
  { label: 'Email Harbor', href: '#site-footer-email', icon: Mail },
]

const slug = (text: string) => text.toLowerCase().replaceAll(' ', '-')

function Newsletter() {
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const confirmation = useRef<HTMLParagraphElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email')).trim()
    const problem = !email
      ? 'Enter your email address.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? 'Enter an email address like name@example.com.'
        : ''
    setError(problem)
    if (problem) return
    setSubscribed(true)
    // The form is replaced, so focus moves to the confirmation that replaces it.
    requestAnimationFrame(() => confirmation.current?.focus())
  }

  if (subscribed) {
    return (
      <Text as="p" ref={confirmation} tabIndex={-1} fontSize="sm" role="status" margin="none" dangerouslySetClassName={styles.success}>
        You’re on the list. The next issue lands on the first Tuesday of the month.
      </Text>
    )
  }

  return (
    <form noValidate onSubmit={submit} aria-label="Newsletter">
      <Field name="email" invalid={Boolean(error)}>
        <Field.Label>The Harbor newsletter, once a month</Field.Label>
        <div className={styles.subscribe}>
          <Field.Control type="email" autoComplete="email" placeholder="you@company.com" onValueChange={() => setError('')} />
          <Button type="submit" variant="primary">
            Subscribe
          </Button>
        </div>
        {error && <Field.Error match>{error}</Field.Error>}
      </Field>
    </form>
  )
}

// A marketing footer. On a phone each link column folds into a disclosure;
// on wider containers the toggles hide and every column is open.
export default function SiteFooter() {
  const [open, setOpen] = useState<string[]>([])
  const id = useId()

  const toggle = (title: string) => setOpen((current) => (current.includes(title) ? current.filter((entry) => entry !== title) : [...current, title]))

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <Stack gap="lg">
          <Stack gap="sm">
            <a href="#site-footer-home" className={styles.logo}>
              <svg viewBox="0 0 24 24" aria-hidden className={styles.mark}>
                <path d="M4 15c2.5 2 5.5 2 8 0s5.5-2 8 0" />
                <path d="M4 19c2.5 2 5.5 2 8 0s5.5-2 8 0" />
                <path d="M12 3v9M8 7h8" />
              </svg>
              Harbor
            </a>
            <Text fontSize="sm" color="text-muted">
              Shared inboxes for support teams who’d rather be helping than sorting.
            </Text>
          </Stack>
          <Newsletter />
        </Stack>

        <nav className={styles.columns} aria-label="Footer">
          {columns.map((column) => {
            const listId = `${id}-${slug(column.title)}`
            const expanded = open.includes(column.title)
            return (
              <div key={column.title} className={styles.column} data-open={expanded || undefined}>
                <h3 className={styles.columnTitle}>
                  <button type="button" className={styles.toggle} aria-expanded={expanded} aria-controls={listId} onClick={() => toggle(column.title)}>
                    {column.title}
                    <ChevronDown aria-hidden size={16} className={styles.chevron} />
                  </button>
                  <span className={styles.staticTitle}>{column.title}</span>
                </h3>
                <ul id={listId} className={styles.links}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={`#site-footer-${slug(link.label)}`}>{link.label}</a>
                      {link.badge && <Badge tone="accent">{link.badge}</Badge>}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </nav>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomGroup}>
          <Text fontSize="xs" color="text-muted">
            © 2026 Harbor Labs, Inc.
          </Text>
          <ul className={styles.legal} aria-label="Legal">
            <li>
              <a href="#site-footer-privacy">Privacy</a>
            </li>
            <li>
              <a href="#site-footer-terms">Terms</a>
            </li>
            <li>
              <a href="#site-footer-cookies">Cookie settings</a>
            </li>
          </ul>
        </div>
        <div className={styles.bottomGroup}>
          <div className={styles.language}>
            <Globe aria-hidden size={14} />
            <Select items={languages} defaultValue="en">
              <Select.Trigger aria-label="Language" size="sm" dangerouslySetClassName={styles.languageTrigger} />
              <Select.Content>
                {languages.map((language) => (
                  <Select.Item key={language.value} value={language.value}>
                    {language.label}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select>
          </div>
          <ul className={styles.socials} aria-label="Harbor elsewhere">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a href={href} aria-label={label} className={styles.social}>
                  <Icon aria-hidden size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
