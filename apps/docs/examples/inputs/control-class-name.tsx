import { Label, Stack, useControlClassName } from '@blocks/design-system'

// useControlClassName returns the class names Input uses, for a native
// element the package doesn't wrap. It calls no React hooks, so it also works
// in Server Components.
export default function ControlClassName() {
  const className = useControlClassName({ size: 'md' })
  return (
    <Stack gap="xxs">
      <Label htmlFor="report-date">Observed on</Label>
      <input id="report-date" type="date" defaultValue="2026-12-01" className={className} />
    </Stack>
  )
}
