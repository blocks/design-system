// A Server Component: named parts, default portal.
import { Button, Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@blocks/design-system'

export default function NamedParts() {
  return (
    <Popover>
      <PopoverTrigger render={<Button type="button" variant="ghost" />}>What is SWE?</PopoverTrigger>
      <PopoverContent side="top">
        <PopoverTitle>Snow water equivalent</PopoverTitle>
        <PopoverDescription>The depth of water the snowpack would make if it all melted at once.</PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}
