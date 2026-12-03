'use client'

import { Body, BodySmall, Box, Button, Card, Heading, Link, Stack, Text, toastSuccess } from '@blocks/design-system'
import { ChevronDown, Circle, CircleCheck, PartyPopper, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import styles from './onboarding-checklist.module.css'

interface Task {
  id: string
  title: string
  minutes: number
  howTo: string
  action: string
  done: string
}

const tasks: Task[] = [
  {
    id: 'profile',
    title: 'Name your workspace',
    minutes: 1,
    howTo: 'Pick the name your team will see in invites and on shared dashboards. You can change it later.',
    action: 'Name workspace',
    done: 'Workspace named “Fernhill Labs”',
  },
  {
    id: 'invite',
    title: 'Invite your teammates',
    minutes: 2,
    howTo: 'Send invites by email or share a join link. New members start as viewers until you promote them.',
    action: 'Invite teammates',
    done: 'Invites sent to 3 teammates',
  },
  {
    id: 'connect',
    title: 'Connect a data source',
    minutes: 3,
    howTo: 'Harbor reads from Postgres, BigQuery or a CSV upload. Credentials stay encrypted in your region.',
    action: 'Connect source',
    done: 'Connected “orders-prod”',
  },
  {
    id: 'dashboard',
    title: 'Build your first dashboard',
    minutes: 4,
    howTo: 'Start from the Revenue template or a blank canvas, then drag in charts from your new source.',
    action: 'Open the builder',
    done: 'Created “Weekly revenue”',
  },
  {
    id: 'alerts',
    title: 'Turn on an alert',
    minutes: 1,
    howTo: 'Get a message when a metric crosses a threshold, so the dashboard comes to you.',
    action: 'Create alert',
    done: 'Alert set for refunds over 2%',
  },
]

// Twelve decorative pieces; the module CSS gives each its color, lane and delay.
const confetti = Array.from({ length: 12 }, (_, index) => `piece-${index}`)

// A "Get started" card: a progress ring, one task open at a time, and a
// celebratory state once everything is done.
export default function OnboardingChecklist() {
  const [completed, setCompleted] = useState<string[]>(['profile'])
  const [open, setOpen] = useState<string | null>('invite')
  const [dismissed, setDismissed] = useState(false)
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const showAgain = useRef<HTMLButtonElement>(null)
  const wasDismissed = useRef(false)

  const doneCount = completed.length
  const allDone = doneCount === tasks.length
  const minutesLeft = tasks.filter((task) => !completed.includes(task.id)).reduce((sum, task) => sum + task.minutes, 0)

  // Keep focus with the content that replaced the control the reader used.
  useEffect(() => {
    if (allDone) heading.current?.focus()
  }, [allDone])
  useEffect(() => {
    if (dismissed) {
      wasDismissed.current = true
      showAgain.current?.focus()
    } else if (wasDismissed.current) {
      heading.current?.focus()
    }
  }, [dismissed])

  function complete(task: Task) {
    const next = [...completed, task.id]
    setCompleted(next)
    setOpen(tasks.find((candidate) => !next.includes(candidate.id))?.id ?? null)
    toastSuccess(task.done)
  }

  function reopen(task: Task) {
    setCompleted(completed.filter((taskId) => taskId !== task.id))
  }

  if (dismissed) {
    return (
      <Card as="aside" aria-label="Get started" padding="md" backgroundColor="bg-subtle">
        <Stack direction="row" align="center" justify="space-between" gap="sm" wrap="wrap">
          <BodySmall margin="none" color="text-muted">
            Checklist hidden · {doneCount} of {tasks.length} done
          </BodySmall>
          <Button ref={showAgain} type="button" size="sm" variant="ghost" onClick={() => setDismissed(false)}>
            Show checklist
          </Button>
        </Stack>
      </Card>
    )
  }

  return (
    <Card as="section" aria-labelledby={`${id}-title`} padding="none" dangerouslySetClassName={styles.card}>
      <div className={styles.header}>
        <ProgressRing done={doneCount} total={tasks.length} />
        <Stack gap="xs" flex="1">
          <Heading as="h3" id={`${id}-title`} ref={heading} tabIndex={-1} fontSize="lg">
            {allDone ? 'You’re all set' : 'Set up Harbor'}
          </Heading>
          <BodySmall margin="none" color="text-muted">
            {allDone ? (
              'Every setup task is done.'
            ) : (
              <>
                {tasks.length - doneCount} tasks left · <span className={styles.nowrap}>about {minutesLeft} min</span>
              </>
            )}
          </BodySmall>
        </Stack>
        <button type="button" aria-label="Dismiss checklist" className={styles.close} onClick={() => setDismissed(true)}>
          <X aria-hidden size={18} />
        </button>
      </div>

      {allDone ? (
        <Stack align="center" gap="sm" padding="xl" textAlign="center" dangerouslySetClassName={styles.celebration}>
          <span className={styles.confetti} aria-hidden>
            {confetti.map((piece) => (
              <i key={piece} />
            ))}
          </span>
          <Box padding="md" backgroundColor="accent-subtle" color="accent-text" dangerouslySetClassName={styles.badge}>
            <PartyPopper aria-hidden size={28} />
          </Box>
          <Body margin="none">Your team can start exploring. Templates are a good next stop.</Body>
          <Link href="#onboarding-templates" fontWeight="semibold">
            Browse templates
          </Link>
        </Stack>
      ) : (
        <ol className={styles.tasks}>
          {tasks.map((task) => {
            const isDone = completed.includes(task.id)
            const isOpen = open === task.id
            const panelId = `${id}-${task.id}`
            return (
              <li key={task.id} className={styles.task} data-open={isOpen || undefined}>
                <button
                  type="button"
                  className={styles.toggle}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : task.id)}
                >
                  {isDone ? (
                    <CircleCheck aria-hidden size={20} className={styles.status} data-done />
                  ) : (
                    <Circle aria-hidden size={20} className={styles.status} />
                  )}
                  <Text fontWeight="medium" dangerouslySetClassName={isDone ? styles.doneTitle : undefined}>
                    {task.title}
                    <span className={styles.visuallyHidden}>{isDone ? ', done' : ', to do'}</span>
                  </Text>
                  <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.minutes}>
                    {task.minutes} min
                  </Text>
                  <ChevronDown aria-hidden size={16} className={styles.chevron} />
                </button>
                <div id={panelId} hidden={!isOpen} className={styles.panel}>
                  <BodySmall margin="none" color="text-muted">
                    {isDone ? task.done : task.howTo}
                  </BodySmall>
                  {isDone ? (
                    <Button type="button" size="sm" variant="ghost" onClick={() => reopen(task)}>
                      Mark as not done
                    </Button>
                  ) : (
                    <Button type="button" size="sm" variant="primary" onClick={() => complete(task)}>
                      {task.action}
                    </Button>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </Card>
  )
}

// The ring is decoration for the progressbar's text, which says the same thing.
function ProgressRing({ done, total }: { done: number; total: number }) {
  const percent = (done / total) * 100
  return (
    <div
      role="progressbar"
      aria-label="Setup progress"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`${done} of ${total} tasks done`}
      className={styles.ring}
    >
      <svg viewBox="0 0 36 36" aria-hidden>
        <circle cx="18" cy="18" r="15.5" pathLength={100} className={styles.track} />
        <circle
          cx="18"
          cy="18"
          r="15.5"
          pathLength={100}
          strokeDasharray={`${percent} 100`}
          className={styles.fill}
        />
      </svg>
      <span className={styles.fraction}>
        {done}/{total}
      </span>
    </div>
  )
}
