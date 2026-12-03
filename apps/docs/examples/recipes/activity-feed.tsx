'use client'

import { Body, BodySmall, Button, Card, Code, Heading, Link, Pre, Stack, Text } from '@blocks/design-system'
import { CircleDot, GitCommitHorizontal, GitMerge, type LucideIcon, MessageSquare, Rocket, Tag } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import styles from './activity-feed.module.css'

type Kind = 'merge' | 'commit' | 'comment' | 'issue' | 'deploy' | 'release'

interface ActivityEvent {
  id: string
  kind: Kind
  actor: string
  action: string
  target: { label: string; href: string }
  detail?: string
  /** ISO time for `<time dateTime>`; `ago` is how it reads at 12:30 UTC on December 2. */
  time: string
  ago: string
  quote?: string
  diff?: { file: string; lines: string[] }
}

interface Day {
  label: string
  date: string
  events: ActivityEvent[]
}

const kinds: Record<Kind, { icon: LucideIcon; label: string }> = {
  merge: { icon: GitMerge, label: 'Merged pull request' },
  commit: { icon: GitCommitHorizontal, label: 'Commits' },
  comment: { icon: MessageSquare, label: 'Comment' },
  issue: { icon: CircleDot, label: 'Issue opened' },
  deploy: { icon: Rocket, label: 'Deployment' },
  release: { icon: Tag, label: 'Release' },
}

const recent: Day[] = [
  {
    label: 'Today',
    date: '2026-12-02',
    events: [
      {
        id: 'merge-482',
        kind: 'merge',
        actor: 'Priya Natarajan',
        action: 'merged',
        target: { label: '#482 Offline sync for drafts', href: '#pull-482' },
        detail: 'into main',
        time: '2026-12-02T11:43:00Z',
        ago: '47 minutes ago',
      },
      {
        id: 'commit-9f3c2e1',
        kind: 'commit',
        actor: 'Tomás Oliveira',
        action: 'pushed 2 commits to',
        target: { label: 'feature/offline-sync', href: '#branch-offline-sync' },
        time: '2026-12-02T10:58:00Z',
        ago: '1 hour ago',
        diff: {
          file: 'src/sync/queue.ts',
          lines: ['-  const retries = 3', '+  const retries = navigator.onLine ? 3 : Infinity', '+  await queue.persist()'],
        },
      },
      {
        id: 'comment-477',
        kind: 'comment',
        actor: 'Ama Mensah',
        action: 'commented on',
        target: { label: '#477 Crash when rotating during upload', href: '#issue-477' },
        time: '2026-12-02T09:15:00Z',
        ago: '3 hours ago',
        quote: 'Reproduced on the Pixel 9 build. The upload task outlives the view; holding it in the queue fixes it.',
      },
      {
        id: 'deploy-staging',
        kind: 'deploy',
        actor: 'Release bot',
        action: 'deployed',
        // A non-breaking hyphen (U+2011) keeps the version on one line.
        target: { label: 'build 2.8.1‑rc.2', href: '#build-2-8-1-rc-2' },
        detail: 'to staging',
        time: '2026-12-02T08:30:00Z',
        ago: '4 hours ago',
      },
    ],
  },
  {
    label: 'Yesterday',
    date: '2026-12-01',
    events: [
      {
        id: 'issue-481',
        kind: 'issue',
        actor: 'Hannah Kim',
        action: 'opened',
        target: { label: '#481 Search ignores accented characters', href: '#issue-481' },
        time: '2026-12-01T17:22:00Z',
        ago: 'Yesterday at 17:22',
      },
      {
        id: 'release-2-8-0',
        kind: 'release',
        actor: 'Priya Natarajan',
        action: 'published',
        target: { label: 'v2.8.0', href: '#release-2-8-0' },
        detail: 'to the App Store and Play Store',
        time: '2026-12-01T15:04:00Z',
        ago: 'Yesterday at 15:04',
      },
    ],
  },
]

const earlier: Day = {
  label: 'Monday, November 30',
  date: '2026-11-30',
  events: [
    {
      id: 'comment-479',
      kind: 'comment',
      actor: 'Tomás Oliveira',
      action: 'commented on',
      target: { label: '#479 Draft autosave interval', href: '#pull-479' },
      time: '2026-11-30T16:40:00Z',
      ago: 'Nov 30 at 16:40',
      quote: 'Five seconds felt jumpy on slow networks. Trying ten with a save on blur.',
    },
    {
      id: 'merge-478',
      kind: 'merge',
      actor: 'Hannah Kim',
      action: 'merged',
      target: { label: '#478 Accessible labels for the composer', href: '#pull-478' },
      detail: 'into main',
      time: '2026-11-30T10:05:00Z',
      ago: 'Nov 30 at 10:05',
    },
  ],
}

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export default function ActivityFeed() {
  const [showEarlier, setShowEarlier] = useState(false)
  const earlierHeading = useRef<HTMLHeadingElement>(null)
  const id = useId()
  const days = showEarlier ? [...recent, earlier] : recent

  // The button goes away once everything is loaded, so focus moves to what it revealed.
  useEffect(() => {
    if (showEarlier) earlierHeading.current?.focus()
  }, [showEarlier])

  return (
    <Stack as="section" gap="lg" aria-labelledby={`${id}-title`}>
      <Stack gap="xxs">
        <Heading as="h2" id={`${id}-title`} fontSize="xl">
          Activity
        </Heading>
        <BodySmall color="text-muted" margin="none">
          Tidewater mobile app · all branches
        </BodySmall>
      </Stack>

      {days.map((day) => (
        <Stack as="section" key={day.date} gap="md" aria-labelledby={`${id}-${day.date}`}>
          <Heading
            as="h3"
            id={`${id}-${day.date}`}
            ref={day === earlier ? earlierHeading : undefined}
            tabIndex={day === earlier ? -1 : undefined}
            fontSize="sm"
            color="text-muted"
          >
            <time dateTime={day.date}>{day.label}</time>
          </Heading>
          <ol className={styles.timeline}>
            {day.events.map((event) => {
              const { icon: Icon, label } = kinds[event.kind]
              return (
                <li key={event.id} className={styles.event}>
                  <span className={styles.marker} data-kind={event.kind}>
                    <Icon aria-hidden size={14} />
                  </span>
                  <Stack gap="sm" dangerouslySetClassName={styles.body}>
                    <Stack direction="row" gap="md" align="start">
                      <span className={styles.avatar} aria-hidden>
                        {initials(event.actor)}
                      </span>
                      <Stack gap="xxs">
                        <Body margin="none" fontSize="sm">
                          <span className="visually-hidden">{label}: </span>
                          <Text fontSize="sm" fontWeight="semibold">
                            {event.actor}
                          </Text>{' '}
                          {event.action}{' '}
                          <Link href={event.target.href} fontSize="sm">
                            {event.target.label}
                          </Link>
                          {event.detail && ` ${event.detail}`}
                        </Body>
                        <BodySmall as="span" color="text-muted" margin="none" fontSize="xs">
                          <time dateTime={event.time}>{event.ago}</time>
                        </BodySmall>
                      </Stack>
                    </Stack>
                    {event.quote && (
                      <Card as="blockquote" margin="none" padding="md" backgroundColor="bg-subtle">
                        <BodySmall margin="none">{event.quote}</BodySmall>
                      </Card>
                    )}
                    {event.diff && (
                      <div className={styles.diff}>
                        <Code fontSize="xs" dangerouslySetClassName={styles.diffFile}>
                          {event.diff.file}
                        </Code>
                        <Pre tabIndex={0} aria-label={`Changes to ${event.diff.file}`} margin="none" dangerouslySetClassName={styles.diffBody}>
                          <code>
                            {event.diff.lines.map((line) => (
                              <span key={line} className={styles.line} data-change={line[0] === '+' ? 'added' : 'removed'}>
                                {line}
                              </span>
                            ))}
                          </code>
                        </Pre>
                      </div>
                    )}
                  </Stack>
                </li>
              )
            })}
          </ol>
        </Stack>
      ))}

      {showEarlier ? (
        <Stack align="center">
          <BodySmall color="text-muted" margin="none">
            That’s everything from the last three days.
          </BodySmall>
        </Stack>
      ) : (
        <Button type="button" onClick={() => setShowEarlier(true)}>
          Load earlier activity
        </Button>
      )}
    </Stack>
  )
}
