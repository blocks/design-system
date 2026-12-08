import { BodySmall, Input, InputAddon, InputGroup, Label, Stack } from '@blocks/design-system'
import { Link2 } from 'lucide-react'

// Text adornments, an error and a disabled group. The group follows the
// Input inside: its variant, its disabled state and its focus.
export default function GroupStates() {
  return (
    <Stack gap="md">
      <Stack gap="xxs">
        <Label htmlFor="group-price">Gift card amount (USD)</Label>
        <InputGroup>
          <InputAddon>$</InputAddon>
          <Input id="group-price" type="number" name="amount" min={10} defaultValue={25} />
          <InputAddon>.00</InputAddon>
        </InputGroup>
      </Stack>
      <Stack gap="xxs">
        <Label htmlFor="group-site">Shop website</Label>
        <InputGroup>
          <InputAddon>
            <Link2 aria-hidden />
            https://
          </InputAddon>
          <Input id="group-site" variant="error" defaultValue="north bound goods" aria-describedby="group-site-error" />
        </InputGroup>
        <BodySmall id="group-site-error" color="danger-text" margin="none">
          A web address can’t contain spaces.
        </BodySmall>
      </Stack>
      <Stack gap="xxs">
        <Label htmlFor="group-handle">Maker handle</Label>
        <InputGroup size="sm">
          <InputAddon>@</InputAddon>
          <Input id="group-handle" defaultValue="arkcolour" disabled />
        </InputGroup>
      </Stack>
    </Stack>
  )
}
