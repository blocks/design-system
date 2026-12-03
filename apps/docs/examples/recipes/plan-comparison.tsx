import {
  Badge,
  BodySmall,
  Button,
  Heading,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
  Text,
} from '@blocks/design-system'
import { Check, Minus } from 'lucide-react'
import styles from './plan-comparison.module.css'

const plans = [
  { name: 'Starter', price: '$8', cta: 'Start free trial', href: '#plan-comparison-starter' },
  { name: 'Team', price: '$20', cta: 'Start free trial', href: '#plan-comparison-team', popular: true },
  { name: 'Enterprise', price: 'Custom', cta: 'Contact sales', href: '#plan-comparison-sales' },
]

// The popular plan's column is tinted from header to call to action.
const tint = (plan?: { popular?: boolean }) => (plan?.popular ? styles.popular : undefined)

/** `true` and `false` render as icons with text; strings are limits. Feature names
 * use a non-breaking hyphen (U+2011) so a narrow column never splits "sign-off". */
type Value = boolean | string

const groups: { name: string; rows: { feature: string; values: [Value, Value, Value] }[] }[] = [
  {
    name: 'Collaboration',
    rows: [
      { feature: 'Projects', values: ['5', 'Unlimited', 'Unlimited'] },
      { feature: 'Editors per project', values: ['3', '25', 'Unlimited'] },
      { feature: 'Shared map layers', values: [false, true, true] },
      { feature: 'Review and sign‑off', values: [false, true, true] },
      { feature: 'Guest access', values: [false, '10 guests', 'Unlimited'] },
    ],
  },
  {
    name: 'Security',
    rows: [
      { feature: 'Two‑factor authentication', values: [true, true, true] },
      { feature: 'SAML single sign‑on', values: [false, false, true] },
      { feature: 'Audit log', values: [false, '30 days', 'Unlimited, exportable'] },
      { feature: 'Data residency (US, EU, CA)', values: [false, false, true] },
    ],
  },
  {
    name: 'Support',
    rows: [
      { feature: 'Help center and email', values: [true, true, true] },
      { feature: 'First response', values: ['2 business days', '1 business day', '4 hours'] },
      { feature: 'Priority chat', values: [false, true, true] },
      { feature: 'Named success manager', values: [false, false, true] },
    ],
  },
]

// A full comparison as one table. Each group is its own <tbody> with a
// rowgroup header; the header row and feature column stay put while the
// table scrolls inside its region.
export default function PlanComparison() {
  return (
    <Stack as="section" gap="md" aria-labelledby="plan-comparison-title" dangerouslySetClassName={styles.root}>
      <Stack gap="xs">
        <Heading as="h2" id="plan-comparison-title" fontSize="xl">
          Compare plans
        </Heading>
        <BodySmall margin="none" color="text-muted">
          Prices are per seat per month, billed yearly.
          <span className={styles.scrollHint}> Scroll sideways to see every plan.</span>
        </BodySmall>
      </Stack>

      {/* The frame draws a fade at the right edge while there's more to scroll. */}
      <div className={styles.frame}>
        <TableContainer tabIndex={0} role="region" aria-labelledby="plan-comparison-caption" dangerouslySetClassName={styles.scroller}>
          <Table dangerouslySetClassName={styles.table}>
            <caption id="plan-comparison-caption" className={styles.visuallyHidden}>
              Features by plan
            </caption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Feature</TableHead>
                {plans.map((plan) => (
                  <TableHead key={plan.name} scope="col" dangerouslySetClassName={tint(plan)}>
                    <Stack gap="none" align="center">
                      <Text fontSize="sm" fontWeight="semibold" color="text">
                        {plan.name}
                      </Text>
                      <Text fontSize="xs" fontWeight="body">
                        {plan.price}
                      </Text>
                      {plan.popular && <Badge tone="accent">Most popular</Badge>}
                    </Stack>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            {groups.map((group) => (
              <TableBody key={group.name}>
                <TableRow>
                  <TableHead scope="rowgroup" colSpan={plans.length + 1} dangerouslySetClassName={styles.group}>
                    <span>{group.name}</span>
                  </TableHead>
                </TableRow>
                {group.rows.map((row) => (
                  <TableRow key={row.feature}>
                    <TableHead scope="row">{row.feature}</TableHead>
                    {row.values.map((value, index) => (
                      <TableCell key={plans[index]?.name} dangerouslySetClassName={tint(plans[index])}>
                        <PlanValue value={value} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            ))}
            <tfoot>
              <TableRow>
                <TableHead scope="row">
                  <span className={styles.visuallyHidden}>Choose a plan</span>
                </TableHead>
                {plans.map((plan) => (
                  <TableCell key={plan.name} dangerouslySetClassName={tint(plan)}>
                    <Button
                      as="a"
                      href={plan.href}
                      size="sm"
                      variant={plan.popular ? 'primary' : 'base'}
                      aria-label={`${plan.cta}: ${plan.name}`}
                    >
                      {plan.cta}
                    </Button>
                  </TableCell>
                ))}
              </TableRow>
            </tfoot>
          </Table>
        </TableContainer>
      </div>
    </Stack>
  )
}

function PlanValue({ value }: { value: Value }) {
  if (typeof value === 'string') return <>{value}</>
  return value ? (
    <>
      <Check aria-hidden className={styles.included} />
      <span className={styles.visuallyHidden}>Included</span>
    </>
  ) : (
    <>
      <Minus aria-hidden className={styles.excluded} />
      <span className={styles.visuallyHidden}>Not included</span>
    </>
  )
}
