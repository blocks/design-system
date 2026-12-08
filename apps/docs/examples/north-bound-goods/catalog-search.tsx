import { Box, Input, InputAddon, InputGroup, Label, Stack } from '@blocks/design-system'
import { Search } from 'lucide-react'
import theme from './theme.module.css'

// A Server Component: the catalog's search is a native GET form, so Enter
// submits it without JavaScript. The search icon is decorative; the visible
// label names the field.
export default function CatalogSearch() {
  return (
    <Box as="search" dangerouslySetClassName={theme.theme}>
      <Stack as="form" action="" gap="xs" padding="lg">
        <Label htmlFor="catalog-search">Search the catalog</Label>
        <InputGroup size="lg">
          <InputAddon>
            <Search aria-hidden />
          </InputAddon>
          <Input id="catalog-search" type="search" name="q" placeholder="Bookmarks, candles, mugs…" autoComplete="off" />
        </InputGroup>
      </Stack>
    </Box>
  )
}
