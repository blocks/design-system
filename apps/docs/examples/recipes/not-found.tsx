'use client'

import { Body, Button, Card, Grid, Heading, Input, Stack, Text, toastSuccess } from '@blocks/design-system'
import { Activity, BookOpen, Compass, CreditCard, LifeBuoy, type LucideIcon, Newspaper, Rocket, Search } from 'lucide-react'
import { useState } from 'react'
import styles from './not-found.module.css'

const destinations: { href: string; title: string; description: string; icon: LucideIcon }[] = [
  { href: '#getting-started', title: 'Getting started', description: 'Set up a workspace in ten minutes.', icon: Rocket },
  { href: '#guides', title: 'Guides', description: 'Step-by-step help for common tasks.', icon: BookOpen },
  { href: '#pricing', title: 'Pricing', description: 'Plans for teams of every size.', icon: CreditCard },
  { href: '#changelog', title: 'Changelog', description: 'What shipped this month.', icon: Newspaper },
  { href: '#support', title: 'Support', description: 'Talk to a person on weekdays.', icon: LifeBuoy },
  { href: '#status', title: 'Status', description: 'Live uptime for every service.', icon: Activity },
]

// A calm 404: say what happened, then offer three ways forward (search, the
// most visited pages, and telling us the link is broken).
export default function NotFound() {
  const [query, setQuery] = useState('')
  const [reported, setReported] = useState(false)
  const terms = query.trim().toLowerCase()
  const shown = destinations.filter((destination) => `${destination.title} ${destination.description}`.toLowerCase().includes(terms))

  return (
    <Stack as="section" gap="xl" align="center" textAlign="center" aria-labelledby="not-found-title" dangerouslySetClassName={styles.page}>
      <Stack gap="md" align="center">
        <p className={styles.code}>
          <span className={styles.srOnly}>Error 404</span>
          <span aria-hidden>4</span>
          <span className={styles.zero} aria-hidden>
            <Compass strokeWidth={1.5} />
          </span>
          <span aria-hidden>4</span>
        </p>
        <Heading as="h2" id="not-found-title" fontSize="xl">
          We can’t find that page
        </Heading>
        <Body color="text-muted" margin="none" dangerouslySetClassName={styles.lede}>
          It may have moved, or the link may have a typo. Sorry about that. Search below, or pick up from one of these.
        </Body>
      </Stack>

      <search className={styles.searchArea}>
        <form
          className={styles.search}
          onSubmit={(event) => {
            event.preventDefault()
            if (terms) toastSuccess(`Searching the help center for “${query.trim()}”`)
          }}
        >
          <span className={styles.field}>
            <Search aria-hidden size={16} className={styles.searchIcon} />
            <Input
              type="search"
              size="lg"
              aria-label="Search the help center"
              placeholder="Search help"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </span>
          <Button type="submit" variant="primary" size="lg">
            Search
          </Button>
        </form>
      </search>

      <Stack gap="md" width="full">
        <Heading as="h3" fontSize="xs" color="text-muted" dangerouslySetClassName={styles.label}>
          Popular destinations
        </Heading>
        {shown.length > 0 ? (
          <Grid as="ul" columns={{ base: 1, sm: 2 }} gap="sm" dangerouslySetClassName={styles.list}>
            {shown.map(({ href, title, description, icon: Icon }) => (
              <li key={href}>
                <Card as="a" href={href} padding="lg" borderRadius="xl" dangerouslySetClassName={styles.destination}>
                  <span className={styles.icon}>
                    <Icon aria-hidden size={18} />
                  </span>
                  <span className={styles.destinationText}>
                    <Text fontWeight="semibold">{title}</Text>
                    <Text fontSize="sm" color="text-muted">
                      {description}
                    </Text>
                  </span>
                </Card>
              </li>
            ))}
          </Grid>
        ) : (
          <Text fontSize="sm" color="text-muted" role="status">
            No popular pages match “{query.trim()}”. Press Search to look everywhere.
          </Text>
        )}
      </Stack>

      <Stack gap="sm" align="center">
        <Text fontSize="sm" color="text-muted">
          Followed a link from another page?
        </Text>
        <Button
          type="button"
          variant="ghost"
          aria-disabled={reported}
          onClick={() => {
            if (reported) return
            setReported(true)
            toastSuccess('Thanks. We’ll fix the link that brought you here.')
          }}
        >
          {reported ? 'Broken link reported' : 'Report a broken link'}
        </Button>
      </Stack>
    </Stack>
  )
}
