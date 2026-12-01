import { Field, FieldDescription, FieldLabel, Switch } from '@blocks/design-system'

export default function InField() {
  return (
    <Field name="autoSync">
      <FieldLabel>
        <Switch defaultChecked />
        Sync readings every hour
      </FieldLabel>
      <FieldDescription>Turn off to save battery on solar-powered stations.</FieldDescription>
    </Field>
  )
}
