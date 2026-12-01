// A Server Component: an uncontrolled group in a native form.
import { Body, Button, Radio, RadioGroup, Stack } from '@blocks/design-system'

export default function AlertDelivery() {
  return (
    <Stack as="form" action="/components/radio" method="get" gap="sm" aria-label="Alert delivery">
      <Body id="delivery-label" fontWeight="semibold" margin="none">
        Send storm alerts by
      </Body>
      <RadioGroup name="delivery" defaultValue="email" aria-labelledby="delivery-label">
        <Radio value="email">Email</Radio>
        <Radio value="sms">Text message</Radio>
        <Radio value="push">Push notification</Radio>
        <Radio value="pager" disabled>
          Pager (retired)
        </Radio>
      </RadioGroup>
      <div>
        <Button type="submit" variant="primary">
          Save delivery
        </Button>
      </div>
    </Stack>
  )
}
