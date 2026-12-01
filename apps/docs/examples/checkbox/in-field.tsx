import { Checkbox, Field, FieldDescription, FieldLabel } from '@blocks/design-system'

// Server-authored and uncontrolled: the label comes from Field.
export default function InField() {
  return (
    <Field name="public">
      <FieldLabel>
        <Checkbox defaultChecked />
        Show this station on the public map
      </FieldLabel>
      <FieldDescription>Anyone with the link can see its readings.</FieldDescription>
    </Field>
  )
}
