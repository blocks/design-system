// A Server Component: the named Field parts are client components that share
// one context, and the form itself is native.
import { Button, Field, FieldControl, FieldDescription, FieldError, FieldLabel, Stack } from '@blocks/design-system'

export default function StationElevation() {
  return (
    <Stack as="form" action="/components/field" method="get" gap="md" aria-label="Station details">
      <Field name="elevation" validationMode="onBlur">
        <FieldLabel>Elevation (ft)</FieldLabel>
        <FieldControl type="number" required min={0} max={20000} defaultValue="5370" />
        <FieldDescription>Measured at the snow pillow, between 0 and 20,000 ft.</FieldDescription>
        <FieldError match="valueMissing">Enter the station’s elevation.</FieldError>
        <FieldError match="rangeOverflow">Elevation must be 20,000 ft or less.</FieldError>
        <FieldError match="rangeUnderflow">Elevation can’t be negative.</FieldError>
      </Field>
      <div>
        <Button type="submit" variant="primary">
          Save station
        </Button>
      </div>
    </Stack>
  )
}
