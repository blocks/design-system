'use client'

import { Button, Input, Label, Modal, Stack } from '@blocks/design-system'
import { Search } from 'lucide-react'
import { useId, useRef } from 'react'
import theme from './theme.module.css'

// The storefront's header search: an icon button opens a dialog holding one
// field, its icon and a plain "Search" submit inside a single border. The
// form is native, so Enter or the button submits it as ?q=…, and the page
// that loads closes the dialog. Opening it puts focus in the field.
export default function SearchDialog() {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  return (
    <div className={theme.theme}>
      <Modal>
        <Modal.Trigger render={<Button type="button" iconOnly size="lg" variant="ghost" borderRadius="circle" />} aria-label="Search the shop">
          <Search aria-hidden />
        </Modal.Trigger>
        <Modal.Content initialFocus={field} dangerouslySetClassName={theme.theme}>
          <Modal.Header>Search North Bound Goods</Modal.Header>
          <Modal.Body>
            <search>
              <Stack as="form" action="" gap="xs">
                <Label htmlFor={`${id}-q`}>What are you looking for?</Label>
                <Input.Group size="lg">
                  <Input.Addon>
                    <Search aria-hidden />
                  </Input.Addon>
                  <Input ref={field} id={`${id}-q`} type="search" name="q" placeholder="Try “candle”" autoComplete="off" required />
                  <Button type="submit" variant="plain">
                    Search
                  </Button>
                </Input.Group>
              </Stack>
            </search>
          </Modal.Body>
        </Modal.Content>
      </Modal>
    </div>
  )
}
