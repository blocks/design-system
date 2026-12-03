import {
  Badge,
  BodySmall,
  Button,
  Grid,
  Heading,
  Separator,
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
import { Download, Mountain, Printer } from 'lucide-react'
import type { ReactNode } from 'react'
import styles from './invoice.module.css'

const lineItems = [
  { description: 'Discovery workshops', detail: 'Two on-site days with field staff', quantity: 2, unit: 'days', rate: 1800 },
  { description: 'Interface design', detail: 'Offline note-taking and sync flows', quantity: 46, unit: 'hrs', rate: 150 },
  { description: 'Usability testing', detail: 'Eight sessions, recruiting included', quantity: 8, unit: 'sessions', rate: 425 },
  { description: 'Design system handoff', detail: 'Tokens, component specs and a walkthrough', quantity: 1, unit: 'package', rate: 2400 },
]

const taxRate = 0.09
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

// A printable invoice, rendered entirely on the server. Totals are computed
// from the line items; the module's print rules hide the actions and borders.
export default function Invoice() {
  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.rate, 0)
  const tax = subtotal * taxRate
  const total = subtotal + tax

  return (
    <article aria-labelledby="invoice-title" className={styles.sheet}>
      <Stack gap="xl">
        <Stack direction="row" justify="space-between" align="start" gap="lg" wrap="wrap">
          <Stack direction="row" gap="md" align="center">
            <span className={styles.mark}>
              <Mountain aria-hidden />
            </span>
            <Stack gap="none">
              <Text fontWeight="semibold">Northfold Studio</Text>
              <Text fontSize="sm" color="text-muted">
                Product design for field teams
              </Text>
            </Stack>
          </Stack>
          <Stack direction="row" gap="sm" dangerouslySetClassName={styles.actions}>
            <Button as="a" href="#invoice-print" size="sm">
              <Printer aria-hidden className={styles.icon} />
              Print
            </Button>
            <Button as="a" href="#invoice-pdf" size="sm" variant="primary">
              <Download aria-hidden className={styles.icon} />
              Download PDF
            </Button>
          </Stack>
        </Stack>

        <Stack gap="sm">
          <Stack direction="row" gap="md" align="center" wrap="wrap">
            <Heading as="h2" id="invoice-title" fontSize="xxl">
              Invoice
            </Heading>
            <Badge tone="warning">Unpaid · due Dec 18</Badge>
          </Stack>
          <Text color="text-muted">Field app redesign, phase 2</Text>
        </Stack>

        <Grid gap="lg" dangerouslySetClassName={styles.parties}>
          <Party title="Billed to">
            <Text fontWeight="semibold">Cedar Creek Watershed Council</Text>
            <br />
            Attn: Dana Whitfield
            <br />
            88 River Road
            <br />
            Tacoma, WA 98402
          </Party>
          <Party title="From">
            <Text fontWeight="semibold">Northfold Studio LLC</Text>
            <br />
            412 Alder Street, Suite 3
            <br />
            Bellingham, WA 98225
            <br />
            billing@northfold.example
          </Party>
          <dl className={styles.meta}>
            <div>
              <dt>Invoice no.</dt>
              <dd>INV-2026-0142</dd>
            </div>
            <div>
              <dt>Issued</dt>
              <dd>
                <time dateTime="2026-11-18">Nov 18, 2026</time>
              </dd>
            </div>
            <div>
              <dt>Due</dt>
              <dd>
                <time dateTime="2026-12-18">Dec 18, 2026</time>
              </dd>
            </div>
          </dl>
        </Grid>

        <TableContainer tabIndex={0} role="region" aria-labelledby="invoice-items-caption">
          <Table dangerouslySetClassName={styles.table}>
            <caption id="invoice-items-caption" className={styles.caption}>
              Services for INV-2026-0142
            </caption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Description</TableHead>
                <TableHead scope="col" textAlign="right">
                  Qty
                </TableHead>
                <TableHead scope="col" textAlign="right">
                  Rate
                </TableHead>
                <TableHead scope="col" textAlign="right">
                  Amount
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lineItems.map((item) => (
                <TableRow key={item.description}>
                  <TableCell>
                    <Text fontWeight="medium">{item.description}</Text>
                    <br />
                    <Text fontSize="xs" color="text-muted">
                      {item.detail}
                    </Text>
                  </TableCell>
                  <TableCell textAlign="right">
                    {item.quantity} {item.unit}
                  </TableCell>
                  <TableCell textAlign="right">{money.format(item.rate)}</TableCell>
                  <TableCell textAlign="right">{money.format(item.quantity * item.rate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <dl className={styles.totals} aria-label="Totals">
          <div>
            <dt>Subtotal</dt>
            <dd>{money.format(subtotal)}</dd>
          </div>
          <div>
            <dt>Sales tax ({taxRate * 100}%)</dt>
            <dd>{money.format(tax)}</dd>
          </div>
          <div className={styles.total}>
            <dt>Total due</dt>
            <dd>{money.format(total)}</dd>
          </div>
        </dl>

        <Separator />

        <Grid gap="lg" dangerouslySetClassName={styles.notes}>
          <Stack as="section" gap="xs" aria-labelledby="invoice-payment">
            <Heading as="h3" id="invoice-payment" fontSize="sm">
              Payment
            </Heading>
            <BodySmall margin="none" color="text-muted">
              ACH or wire to Harbor Valley Credit Union, account ending 4821. Use <span className={styles.nowrap}>INV-2026-0142</span> as the reference. Net 30; a 1.5%
              monthly fee applies after the due date.
            </BodySmall>
          </Stack>
          <Stack as="section" gap="xs" aria-labelledby="invoice-notes">
            <Heading as="h3" id="invoice-notes" fontSize="sm">
              Notes
            </Heading>
            <BodySmall margin="none" color="text-muted">
              Thank you, Dana. Phase 3 kicks off January 12; the statement of work follows by email this week.
            </BodySmall>
          </Stack>
        </Grid>
      </Stack>
    </article>
  )
}

function Party({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Stack gap="xs">
      <Text fontSize="xs" fontWeight="semibold" color="text-muted">
        {title}
      </Text>
      <p className={styles.address}>{children}</p>
    </Stack>
  )
}
