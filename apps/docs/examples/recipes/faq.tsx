'use client'

import { Body, Button, Card, Heading, Input, Stack, Text } from '@blocks/design-system'
import { ChevronDown, Mail, MessageCircle, Search } from 'lucide-react'
import { Fragment, type ReactNode, useState } from 'react'
import styles from './faq.module.css'

const categories = ['Getting started', 'Billing', 'Security', 'Integrations'] as const
type Category = (typeof categories)[number]

const questions: { category: Category; question: string; answer: string }[] = [
  {
    category: 'Getting started',
    question: 'How do I invite my team?',
    answer: 'Open Settings, then Members, and paste up to 50 email addresses. Invites expire after 7 days; you can resend them from the same page.',
  },
  {
    category: 'Getting started',
    question: 'Can I import projects from a spreadsheet?',
    answer: 'Yes. Choose Import, then CSV, and map your columns to fields. Rows with errors are skipped and listed in a report you can download.',
  },
  {
    category: 'Billing',
    question: 'When am I charged?',
    answer: 'Monthly plans are charged on the day you subscribed. Annual plans are charged once a year, and adding seats mid-term is prorated to the day.',
  },
  {
    category: 'Billing',
    question: 'Do you offer discounts for nonprofits?',
    answer: 'Registered nonprofits and schools get 40% off any plan. Email us your registration number and we’ll apply the discount to your next invoice.',
  },
  {
    category: 'Billing',
    question: 'How do I download invoices?',
    answer: 'Owners and billing admins can download every invoice as a PDF from Settings, then Billing. Each invoice lists your tax ID if you’ve added one.',
  },
  {
    category: 'Security',
    question: 'Is my data encrypted?',
    answer: 'Data is encrypted in transit with TLS 1.3 and at rest with AES-256. Backups are encrypted with separate keys and kept for 30 days.',
  },
  {
    category: 'Security',
    question: 'Can we require single sign-on?',
    answer: 'On the Business plan, admins can require SAML single sign-on for every member and remove password sign-in for the workspace.',
  },
  {
    category: 'Integrations',
    question: 'Which calendar apps do you support?',
    answer: 'Any calendar that subscribes to an iCal feed. Each project has a private feed URL that updates every 15 minutes.',
  },
]

// Wraps each case-insensitive match of `query` in <mark>.
function highlight(text: string, query: string): ReactNode {
  if (!query) return text
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.split(new RegExp(`(${escaped})`, 'gi')).map((part, index) =>
    // Splitting on a capture group puts the matches at the odd indexes.
    index % 2 === 1 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one string never reorder
      <mark key={index} className={styles.mark}>
        {part}
      </mark>
    ) : (
      // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one string never reorder
      <Fragment key={index}>{part}</Fragment>
    ),
  )
}

export default function Faq() {
  const [category, setCategory] = useState<Category | 'All'>('All')
  const [query, setQuery] = useState('')
  const terms = query.trim()

  const shown = questions.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      `${item.question} ${item.answer}`.toLowerCase().includes(terms.toLowerCase()),
  )

  return (
    <Stack as="section" gap="lg" aria-labelledby="faq-title">
      <Stack gap="sm">
        <Heading as="h2" id="faq-title" fontSize="xl">
          Frequently asked questions
        </Heading>
        <Body color="text-muted" margin="none">
          Answers about accounts, billing and keeping your work safe.
        </Body>
      </Stack>

      <search className={styles.search}>
        <Search aria-hidden size={16} className={styles.searchIcon} />
        <Input type="search" aria-label="Search questions" placeholder="Search questions" value={query} onChange={(event) => setQuery(event.target.value)} />
      </search>

      <fieldset className={styles.chips}>
        <legend className={styles.srOnly}>Filter by topic</legend>
        {(['All', ...categories] as const).map((option) => (
          <Button
            key={option}
            type="button"
            size="sm"
            borderRadius="pill"
            variant={category === option ? 'primary' : 'base'}
            aria-pressed={category === option}
            onClick={() => setCategory(option)}
          >
            {option}
          </Button>
        ))}
      </fieldset>

      <Text fontSize="sm" color="text-muted" role="status">
        {shown.length === 1 ? '1 question' : `${shown.length} questions`}
        {terms && ` matching “${terms}”`}
      </Text>

      {shown.length === 0 ? (
        <Stack gap="sm" align="start" dangerouslySetClassName={styles.empty}>
          <Text fontSize="sm">Try a shorter word, or another topic. You can also ask us directly below.</Text>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setQuery('')
              setCategory('All')
            }}
          >
            Show all questions
          </Button>
        </Stack>
      ) : (
        <div className={styles.list}>
          {shown.map((item) => (
            // While searching every match opens, so highlights in answers show.
            <details key={item.question} className={styles.item} open={Boolean(terms)}>
              <summary className={styles.summary}>
                <span>{highlight(item.question, terms)}</span>
                <ChevronDown aria-hidden size={18} className={styles.chevron} />
              </summary>
              <Body fontSize="sm" color="text-muted" margin="none" dangerouslySetClassName={styles.answer}>
                {highlight(item.answer, terms)}
              </Body>
            </details>
          ))}
        </div>
      )}

      <Card as="aside" padding="lg" borderRadius="xl" aria-labelledby="faq-contact" dangerouslySetClassName={styles.contact}>
        <Stack gap="xs">
          <Heading as="h3" id="faq-contact" fontSize="md">
            Still have questions?
          </Heading>
          <Text fontSize="sm" color="text-muted">
            Our support team answers within one business day.
          </Text>
        </Stack>
        <Stack direction="row" gap="sm" wrap="wrap">
          <Button as="a" href="#faq-chat" variant="primary">
            <MessageCircle aria-hidden size={16} />
            Start a chat
          </Button>
          <Button as="a" href="#faq-email">
            <Mail aria-hidden size={16} />
            Email us
          </Button>
        </Stack>
      </Card>
    </Stack>
  )
}
