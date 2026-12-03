'use client'

import { Badge, BodySmall, Button, Card, Heading, Radio, RadioGroup, Stack, Text } from '@blocks/design-system'
import { Check, Clock, Users } from 'lucide-react'
import { type FormEvent, useId, useRef, useState } from 'react'
import styles from './team-poll.module.css'

const options = [
  { value: 'lisbon', label: 'Lisbon', detail: 'Coastal and walkable, an 11 h flight', votes: 14 },
  { value: 'kyoto', label: 'Kyoto', detail: 'Temples and tea, a long flight for most', votes: 17 },
  { value: 'mexico-city', label: 'Mexico City', detail: 'Great food, one direct flight', votes: 9 },
  { value: 'reykjavik', label: 'Reykjavík', detail: 'Hot springs, short winter days', votes: 6 },
]

// A poll that turns into its results. Counts are the team's votes plus yours,
// so changing your vote moves exactly one vote.
export default function TeamPoll() {
  const [choice, setChoice] = useState<string | null>(null)
  const [vote, setVote] = useState<string | null>(null)
  const [error, setError] = useState(false)
  const resultsHeading = useRef<HTMLHeadingElement>(null)
  const id = useId()

  const counts = options.map((option) => ({ ...option, votes: option.votes + (vote === option.value ? 1 : 0) }))
  const total = counts.reduce((sum, option) => sum + option.votes, 0)
  const leader = Math.max(...counts.map((option) => option.votes))

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!choice) {
      setError(true)
      return
    }
    setVote(choice)
    requestAnimationFrame(() => resultsHeading.current?.focus())
  }

  return (
    <Card as="article" padding="lg" borderRadius="xl" aria-labelledby={`${id}-question`} dangerouslySetClassName={styles.card}>
      <Stack gap="lg">
        <Stack gap="sm">
          <Stack direction="row" gap="sm" align="center" wrap="wrap">
            <Badge tone="accent">Team poll</Badge>
            <Text fontSize="xs" color="text-muted">
              Asked by Priya Natarajan in #offsite
            </Text>
          </Stack>
          <Heading as="h3" id={`${id}-question`} fontSize="xl">
            Where should the offsite be?
          </Heading>
        </Stack>

        {vote ? (
          <Stack gap="md">
            <Heading as="h4" fontSize="sm" color="text-muted" ref={resultsHeading} tabIndex={-1} dangerouslySetClassName={styles.resultsHeading}>
              Results so far
            </Heading>
            <ol className={styles.results}>
              {counts.map((option) => {
                const share = Math.round((option.votes / total) * 100)
                const mine = option.value === vote
                return (
                  <li key={option.value} className={styles.result} data-mine={mine || undefined} data-leader={option.votes === leader || undefined}>
                    <div className={styles.resultLabel}>
                      <Text fontSize="sm" fontWeight={mine ? 'semibold' : 'medium'}>
                        {option.label}
                      </Text>
                      {mine && (
                        <Badge tone="accent">
                          <Check aria-hidden />
                          Your vote
                        </Badge>
                      )}
                      <Text fontSize="sm" fontWeight="semibold" dangerouslySetClassName={styles.share}>
                        {share}%
                      </Text>
                    </div>
                    <div className={styles.track} aria-hidden>
                      <div className={styles.fill} style={{ inlineSize: `${share}%` }} />
                    </div>
                    <Text fontSize="xs" color="text-muted">
                      {option.votes} {option.votes === 1 ? 'vote' : 'votes'}
                    </Text>
                  </li>
                )
              })}
            </ol>
            <Stack direction="row" justify="space-between" align="center" gap="sm" wrap="wrap">
              <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.meta}>
                <Users aria-hidden size={14} /> {total} votes · <Clock aria-hidden size={14} /> Closes in 2 days
              </Text>
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={() => {
                  setChoice(vote)
                  setVote(null)
                }}
              >
                Change vote
              </Button>
            </Stack>
          </Stack>
        ) : (
          <Stack as="form" gap="lg" noValidate onSubmit={submit} aria-labelledby={`${id}-question`}>
            <RadioGroup
              name="destination"
              aria-labelledby={`${id}-question`}
              aria-describedby={error ? `${id}-error` : undefined}
              value={choice}
              onValueChange={(value) => {
                setChoice(String(value))
                setError(false)
              }}
              dangerouslySetClassName={styles.options}
            >
              {options.map((option) => (
                <Radio key={option.value} value={option.value}>
                  <span className={styles.optionText}>
                    <Text fontSize="sm" fontWeight="semibold">
                      {option.label}
                    </Text>
                    <Text fontSize="xs" color="text-muted">
                      {option.detail}
                    </Text>
                  </span>
                </Radio>
              ))}
            </RadioGroup>
            {error && (
              <BodySmall id={`${id}-error`} color="danger-text" margin="none" role="alert">
                Pick a destination to vote.
              </BodySmall>
            )}
            <Stack direction="row" justify="space-between" align="center" gap="md" wrap="wrap">
              <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.meta}>
                <Users aria-hidden size={14} /> {total} votes · <Clock aria-hidden size={14} /> Closes in 2 days
              </Text>
              <Button type="submit" variant="primary">
                Vote
              </Button>
            </Stack>
          </Stack>
        )}
      </Stack>
    </Card>
  )
}
