'use client'

import { Field, Textarea } from '@blocks/design-system'
import { useState } from 'react'

export default function ClientDotApi() {
  const [notes, setNotes] = useState('')
  return (
    <Field name="notes" validationMode="onChange" validate={(value) => (String(value).length > 80 ? 'Keep notes to 80 characters.' : null)}>
      <Field.Label>Observer notes</Field.Label>
      <Field.Control render={<Textarea rows={3} />} value={notes} onValueChange={(value) => setNotes(String(value))} />
      <Field.Description>{80 - notes.length} characters left.</Field.Description>
      <Field.Error />
    </Field>
  )
}
