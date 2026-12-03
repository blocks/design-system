'use client'

import { Badge, Body, BodySmall, Box, Button, Card, Heading, Radio, RadioGroup, Stack, Text, toastSuccess } from '@blocks/design-system'
import { Check } from 'lucide-react'
import { useId, useState } from 'react'
import styles from './pricing-plans.module.css'

type Billing = 'monthly' | 'yearly'

interface Plan {
  name: string
  summary: string
  /** Per seat, per month. `null` means the price is quoted. */
  price: Record<Billing, number> | null
  features: string[]
  cta: string
  popular?: boolean
}

const plans: Plan[] = [
  {
    name: 'Starter',
    summary: 'For a small crew’s field notes.',
    price: { monthly: 10, yearly: 8 },
    features: ['5 projects', 'Offline on 2 devices', '2 GB of photos', 'Email support'],
    cta: 'Start free trial',
  },
  {
    name: 'Team',
    summary: 'For crews sharing routes and maps.',
    price: { monthly: 25, yearly: 20 },
    features: ['Unlimited projects', 'Offline everywhere', 'Shared map layers', 'Review and sign-off', 'Priority support'],
    cta: 'Start free trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    summary: 'For agencies across many regions.',
    price: null,
    features: ['Everything in Team', 'SAML single sign-on', 'Audit log export', 'Data residency', 'Success manager'],
    cta: 'Contact us',
  },
]

// Three tiers that share one billing choice. The toggle is a RadioGroup
// styled as a segmented control, so arrow keys move between the options.
export default function PricingPlans() {
  const [billing, setBilling] = useState<Billing>('yearly')
  const headingId = useId()

  return (
    <Stack as="section" gap="lg" aria-labelledby={headingId} dangerouslySetClassName={styles.root}>
      <Stack gap="sm" align="center" textAlign="center">
        <Heading as="h2" id={headingId} fontSize="xl">
          Plans for every field&nbsp;season
        </Heading>
        <Body margin="none" color="text-muted">
          Every plan starts with a 14-day trial. Change seats any time.
        </Body>
        <RadioGroup
          aria-label="Billing period"
          value={billing}
          onValueChange={(value) => setBilling(value as Billing)}
          dangerouslySetClassName={styles.segmented}
        >
          <Radio value="monthly" dangerouslySetClassName={styles.segmentInput}>
            Monthly
          </Radio>
          <Radio value="yearly" dangerouslySetClassName={styles.segmentInput}>
            Yearly <Badge tone="success">Save 20%</Badge>
          </Radio>
        </RadioGroup>
      </Stack>

      <div className={styles.plans}>
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} billing={billing} />
        ))}
      </div>
    </Stack>
  )
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const nameId = useId()
  const price = plan.price?.[billing]

  return (
    <Card
      as="article"
      aria-labelledby={nameId}
      padding="lg"
      display="flex"
      flexDirection="column"
      gap="lg"
      borderColor={plan.popular ? 'accent' : 'border-subtle'}
      borderWidth={plan.popular ? 'md' : 'sm'}
      borderRadius="xl"
      backgroundColor="bg"
    >
      <Stack gap="xs">
        <Stack direction="row" justify="space-between" align="center" gap="sm" wrap="wrap">
          <Heading as="h3" id={nameId} fontSize="lg">
            {plan.name}
          </Heading>
          {plan.popular && (
            <Badge tone="accent" variant="solid">
              Most popular
            </Badge>
          )}
        </Stack>
        <BodySmall margin="none" color="text-muted">
          {plan.summary}
        </BodySmall>
      </Stack>

      {/* Every tier has the same three lines: amount, period, billing note. */}
      <Stack gap="xxs">
        <Text fontSize="xxl" fontWeight="bold" lineHeight="heading" dangerouslySetClassName={styles.amount}>
          {price === undefined ? 'Custom' : `$${price}`}
        </Text>
        <Text fontSize="sm" color="text-muted" dangerouslySetClassName={styles.nowrap}>
          {price === undefined ? 'From 50 seats' : 'per seat / month'}
        </Text>
        <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.nowrap}>
          {price === undefined ? 'Volume discounts' : billing === 'yearly' ? `$${price * 12} billed yearly` : 'Billed monthly'}
        </Text>
      </Stack>

      <Stack as="ul" gap="sm" aria-label={`${plan.name} features`} dangerouslySetClassName={styles.features}>
        {plan.features.map((feature) => (
          <Stack as="li" key={feature} direction="row" gap="sm" align="start">
            <Check aria-hidden className={styles.check} />
            <Text fontSize="sm">{feature}</Text>
          </Stack>
        ))}
      </Stack>

      <Box marginTop="auto">
        {price === undefined ? (
          <Button as="a" href="#pricing-plans-sales" size="lg" dangerouslySetClassName={styles.cta}>
            {plan.cta}
          </Button>
        ) : (
          <Button
            type="button"
            size="lg"
            variant={plan.popular ? 'primary' : 'base'}
            dangerouslySetClassName={styles.cta}
            onClick={() => toastSuccess(`${plan.name} trial started`, { description: `Billed ${billing} after 14 days.` })}
          >
            {plan.cta}
          </Button>
        )}
      </Box>
    </Card>
  )
}
