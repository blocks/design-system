'use client'

import { Button, Card, Code, Heading, Modal, Pre, Spinner, Stack, Text, toastSuccess } from '@blocks/design-system'
import { CheckCircle2, CircleDashed, GitBranch, Hand, RotateCcw, Rocket, XCircle } from 'lucide-react'
import { type FormEvent, useEffect, useId, useState } from 'react'
import styles from './deploy-pipeline.module.css'

type StageStatus = 'passed' | 'running' | 'waiting' | 'approval' | 'failed'
type StageId = 'build' | 'test' | 'preview' | 'production'

interface Stage {
  id: StageId
  name: string
  status: StageStatus
  duration?: string
}

const statusLabel: Record<StageStatus, string> = {
  passed: 'Passed',
  running: 'Running',
  waiting: 'Waiting',
  approval: 'Needs approval',
  failed: 'Failed',
}

const logs: Record<StageId, Partial<Record<StageStatus, string[]>>> = {
  build: {
    passed: ['$ bun install --frozen-lockfile', 'Installed 412 packages in 3.1s', '$ bun run build', 'Compiled 186 modules in 41s', 'Wrote .output (14.2 MB)'],
  },
  test: {
    failed: [
      '$ bun test --coverage',
      '✓ templates/render.test.ts (14 tests) 212ms',
      '✗ templates/cache.test.ts > evicts entries after the TTL',
      '    Expected: undefined',
      '    Received: "<h1>Hello, Ada</h1>"',
      '    at templates/cache.test.ts:48:22',
      'Tests: 1 failed, 22 passed, 23 total',
      'Error: process exited with code 1',
    ],
    running: ['$ bun test --coverage', '✓ templates/render.test.ts (14 tests) 208ms', 'Running templates/cache.test.ts…'],
    passed: ['$ bun test --coverage', '✓ templates/render.test.ts (14 tests) 208ms', '✓ templates/cache.test.ts (9 tests) 1.02s', 'Tests: 23 passed, 23 total'],
  },
  preview: {
    running: ['Uploading .output to preview…', 'Starting 2 instances in iad1'],
    passed: ['Uploaded .output (14.2 MB)', 'Started 2 instances in iad1', 'Ready at https://a41f9c2.preview.fernhill.example'],
  },
  production: {
    running: ['Promoting a41f9c2 to production…', 'Draining 6 old instances'],
    passed: ['Started 6 instances in iad1, fra1, syd1', 'Shifted 100% of traffic to a41f9c2', 'Live at https://fernhill.example'],
  },
}

const initialStages: Stage[] = [
  { id: 'build', name: 'Build', status: 'passed', duration: '1m 12s' },
  { id: 'test', name: 'Test', status: 'failed', duration: '2m 48s' },
  { id: 'preview', name: 'Preview', status: 'waiting' },
  { id: 'production', name: 'Production', status: 'waiting' },
]

const order = initialStages.map((stage) => stage.id)

// How long a simulated stage takes, and what it reports when it finishes.
const runTime = 2400
const finishedDurations: Record<StageId, string> = { build: '1m 12s', test: '2m 51s', preview: '38s', production: '1m 04s' }

export default function DeployPipeline() {
  const [stages, setStages] = useState(initialStages)
  const [openLog, setOpenLog] = useState<StageId | null>('test')
  const [confirming, setConfirming] = useState(false)
  const id = useId()

  const running = stages.find((stage) => stage.status === 'running')
  const failed = stages.find((stage) => stage.status === 'failed')
  const awaitingApproval = stages.find((stage) => stage.status === 'approval')

  // Stands in for the CI server: a running stage finishes after a moment, and
  // the preview deploy starts on its own while production waits for a person.
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      const next = order[order.indexOf(running.id) + 1]
      setStages((current) =>
        current.map((stage) => {
          if (stage.id === running.id) return { ...stage, status: 'passed', duration: finishedDurations[stage.id] }
          if (stage.id === next) return { ...stage, status: next === 'production' ? 'approval' : 'running' }
          return stage
        }),
      )
      if (next && next !== 'production') setOpenLog(next)
      if (running.id === 'production') toastSuccess('a41f9c2 is live in production')
    }, runTime)
    return () => clearTimeout(timer)
  }, [running])

  function start(stageId: StageId) {
    setStages((current) => current.map((stage) => (stage.id === stageId ? { ...stage, status: 'running', duration: undefined } : stage)))
    setOpenLog(stageId)
  }

  function promote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!confirming) return
    setConfirming(false)
    start('production')
  }

  const logStage = stages.find((stage) => stage.id === openLog)
  const logLines = logStage ? logs[logStage.id][logStage.status] : undefined

  return (
    <Stack gap="lg" dangerouslySetClassName={styles.pipeline}>
      <Card as="header" padding="lg">
        <Stack gap="md">
          <Stack gap="xs">
            <Text fontSize="sm" color="text-muted">
              Run #1,482 · fernhill-web
            </Text>
            <Heading as="h2" fontSize="lg">
              Cache compiled templates between requests
            </Heading>
          </Stack>
          <Stack direction="row" gap="md" align="center" wrap="wrap">
            <span className={styles.meta}>
              <span className={styles.avatar} aria-hidden>
                PN
              </span>
              <Text fontSize="sm">Priya Natarajan</Text>
            </span>
            <span className={styles.meta}>
              <span className="visually-hidden">Commit</span>
              <Code fontSize="xs" dangerouslySetClassName={styles.sha}>
                a41f9c2
              </Code>
            </span>
            <Text fontSize="sm" color="text-muted" dangerouslySetClassName={styles.meta}>
              <GitBranch aria-hidden size={14} />
              <span className="visually-hidden">Branch</span>
              main
            </Text>
            <Text fontSize="sm" color="text-muted">
              <time dateTime="2026-12-02T14:06:00Z">Pushed 6 minutes ago</time>
            </Text>
          </Stack>
        </Stack>
      </Card>

      <Stack as="section" gap="md" aria-labelledby={`${id}-stages`}>
        <Heading as="h3" id={`${id}-stages`} fontSize="md">
          Stages
        </Heading>
        <ol className={styles.stages}>
          {stages.map((stage) => {
            const hasLog = Boolean(logs[stage.id][stage.status])
            return (
              <li key={stage.id} className={styles.stage} data-status={stage.status}>
                <button
                  type="button"
                  className={styles.stageButton}
                  aria-expanded={hasLog ? openLog === stage.id : undefined}
                  aria-controls={hasLog ? `${id}-log` : undefined}
                  disabled={!hasLog}
                  onClick={() => setOpenLog(openLog === stage.id ? null : stage.id)}
                >
                  <StatusIcon status={stage.status} />
                  <span className={styles.stageText}>
                    <Text fontSize="sm" fontWeight="semibold">
                      {stage.name}
                    </Text>
                    <Text fontSize="xs" color="text-muted">
                      {statusLabel[stage.status]}
                    </Text>
                    {stage.duration && (
                      <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.duration}>
                        <span className="visually-hidden">Took </span>
                        {stage.duration}
                      </Text>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </Stack>

      {logStage && logLines && (
        <Stack as="section" id={`${id}-log`} gap="sm" aria-labelledby={`${id}-log-title`}>
          <Stack direction="row" justify="space-between" align="center" gap="sm">
            <Heading as="h3" id={`${id}-log-title`} fontSize="sm">
              {logStage.name} log
            </Heading>
            {logStage.status === 'running' && <Spinner size="sm" label={`${logStage.name} is running`} />}
          </Stack>
          <Pre tabIndex={0} aria-label={`${logStage.name} log output`} margin="none" dangerouslySetClassName={styles.log}>
            <code>
              {logLines.map((line, index) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: log lines are append-only and can repeat
                  key={index}
                  className={styles.logLine}
                  data-tone={line.startsWith('✗') || line.startsWith('Error') ? 'error' : line.startsWith('$') ? 'command' : undefined}
                >
                  <span className={styles.lineNumber} aria-hidden>
                    {index + 1}
                  </span>
                  {line}
                </span>
              ))}
            </code>
          </Pre>
        </Stack>
      )}

      <div className={styles.actions}>
        <Button type="button" disabled={!failed || Boolean(running)} onClick={() => failed && start(failed.id)}>
          <RotateCcw aria-hidden size={14} />
          Retry {failed ? failed.name.toLowerCase() : 'failed stage'}
        </Button>
        <Modal open={confirming} onOpenChange={setConfirming}>
          <Modal.Trigger disabled={!awaitingApproval} render={<Button type="button" variant="primary" />}>
            <Rocket aria-hidden size={14} />
            Promote to production
          </Modal.Trigger>
          <Modal.Content>
            <Modal.Header>Promote a41f9c2 to production?</Modal.Header>
            <Stack as="form" gap="md" onSubmit={promote}>
              <Modal.Body>
                fernhill.example will serve this build to every customer within about a minute. The current release stays available for instant
                rollback.
              </Modal.Body>
              <Modal.Footer>
                <Modal.Close render={<Button type="button" variant="ghost" />}>Cancel</Modal.Close>
                <Button type="submit" variant="primary">
                  Promote
                </Button>
              </Modal.Footer>
            </Stack>
          </Modal.Content>
        </Modal>
      </div>
    </Stack>
  )
}

// Each status has its own shape, not only its own color.
function StatusIcon({ status }: { status: StageStatus }) {
  // The stage's text already says "Running", so the spinner stays silent.
  if (status === 'running') return <Spinner size="sm" aria-hidden />
  const Icon = { passed: CheckCircle2, failed: XCircle, approval: Hand, waiting: CircleDashed }[status]
  return <Icon aria-hidden size={18} className={styles.icon} />
}
