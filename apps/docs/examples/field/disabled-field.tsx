import { Field, FieldControl, FieldDescription, FieldLabel } from '@blocks/design-system'

export default function DisabledField() {
  return (
    <Field disabled>
      <FieldLabel>Station ID</FieldLabel>
      <FieldControl defaultValue="651:OR:SNTL" />
      <FieldDescription>Assigned by the network; it can’t be changed.</FieldDescription>
    </Field>
  )
}
