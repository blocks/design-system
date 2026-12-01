// A Server Component: named parts, uncontrolled, default portal.
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, Stack } from '@blocks/design-system'

const items = [
  { value: 'hourly', label: 'Every hour' },
  { value: 'daily', label: 'Once a day' },
  { value: 'weekly', label: 'Once a week' },
]

export default function NamedParts() {
  return (
    <Stack gap="xxs">
      <Select items={items} defaultValue="daily">
        <SelectLabel>Reading frequency</SelectLabel>
        <SelectTrigger />
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Stack>
  )
}
