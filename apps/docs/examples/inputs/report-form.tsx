import { Button, Input, Label, Stack, Textarea } from '@blocks/design-system'

// A Server Component: a native form with no client JavaScript.
export default function ReportForm() {
  return (
    <Stack as="form" action="/components/inputs" method="get" gap="none" aria-label="Snow report">
      <Input.Wrap>
        <Label htmlFor="report-station">Station</Label>
        <Input id="report-station" name="station" defaultValue="Mount Hood" required />
      </Input.Wrap>
      <Input.Wrap>
        {/* Input.Label is presentational; as="label" with htmlFor makes it a real label. */}
        <Input.Label as="label" htmlFor="report-surface">
          Surface
        </Input.Label>
        <Input.Select id="report-surface" name="surface" defaultValue="powder">
          <option value="powder">Powder</option>
          <option value="crust">Wind crust</option>
          <option value="ice">Ice</option>
        </Input.Select>
      </Input.Wrap>
      <Input.Wrap>
        <Label htmlFor="report-notes">Notes</Label>
        <Textarea id="report-notes" name="notes" rows={3} />
      </Input.Wrap>
      <Input.Wrap>
        <Label htmlFor="report-observer">Observer</Label>
        <Input id="report-observer" name="observer" disabled defaultValue="Automated station" />
      </Input.Wrap>
      <div>
        <Button type="submit" variant="primary">
          Send report
        </Button>
      </div>
    </Stack>
  )
}
