import { Button, Separator, Stack } from '@blocks/design-system'

export default function ItemToolbar() {
  return (
    <Stack direction="row" gap="sm" align="center" role="toolbar" aria-label="Item tools" wrap="wrap">
      <Stack direction="row" gap="xs" role="group" aria-label="Edit">
        <Button type="button" size="sm">
          Rename
        </Button>
        <Button type="button" size="sm">
          Duplicate
        </Button>
      </Stack>
      <Separator orientation="vertical" />
      <Stack direction="row" gap="xs" role="group" aria-label="Status">
        <Button type="button" size="sm">
          Mark done
        </Button>
        <Button type="button" size="sm" variant="ghost">
          Archive
        </Button>
      </Stack>
    </Stack>
  )
}
