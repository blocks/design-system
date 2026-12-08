'use client'

import { Button, Grid, Heading, InputSelect, Label, Stack } from '@blocks/design-system'
import { useId, useRef, useState } from 'react'
import styles from './catalog-filters.module.css'
import theme from './theme.module.css'

// The catalog's filters are a plain form. "Reset filters" is a native reset
// button, drawn as a plain text action; it stays disabled until a filter
// changes, and after a reset focus goes back to the first filter.
export default function CatalogFilters() {
  const id = useId()
  const [changed, setChanged] = useState(false)
  const first = useRef<HTMLSelectElement>(null)

  return (
    <form
      aria-labelledby={`${id}-title`}
      onChange={() => setChanged(true)}
      onReset={() => {
        setChanged(false)
        first.current?.focus()
      }}
      className={theme.theme}
    >
      <Stack gap="md" padding="lg">
        <Stack direction="row" justify="space-between" align="center" gap="md">
          <Heading as="h3" id={`${id}-title`} fontSize="lg" fontWeight="body" margin="none">
            Filters
          </Heading>
          <Button type="reset" variant="plain" size="sm" disabled={!changed}>
            Reset filters
          </Button>
        </Stack>
        <Grid columns={{ base: 1, sm: 2 }} gap="md">
          <Stack gap="xs">
            <Label htmlFor={`${id}-category`}>Category</Label>
            <InputSelect ref={first} id={`${id}-category`} name="category" defaultValue="all">
              <option value="all">All goods</option>
              <option value="stationery">Stationery</option>
              <option value="kitchen">Kitchen</option>
              <option value="home">Home</option>
            </InputSelect>
          </Stack>
          <Stack gap="xs">
            <Label htmlFor={`${id}-price`}>Price</Label>
            <InputSelect id={`${id}-price`} name="price" defaultValue="any">
              <option value="any">Any price</option>
              <option value="under-25">Under $25</option>
              <option value="25-50">$25 to $50</option>
            </InputSelect>
          </Stack>
        </Grid>
        <label className={styles.check}>
          <input type="checkbox" name="in-stock" />
          In stock only
        </label>
      </Stack>
    </form>
  )
}
