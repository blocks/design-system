// A Server Component: an uncontrolled switch submits with a native form.
import { Button, Stack, Switch } from '@blocks/design-system'

export default function PublicStation() {
  return (
    <Stack as="form" action="/components/switch" method="get" gap="sm" aria-label="Station sharing">
      <Switch name="public" value="yes" defaultChecked>
        Show on the public map
      </Switch>
      <div>
        <Button type="submit" variant="primary">
          Save sharing
        </Button>
      </div>
    </Stack>
  )
}
