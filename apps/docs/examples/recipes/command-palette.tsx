'use client'

import { Button, Modal, Stack, Text, toastInfo, toastSuccess } from '@blocks/design-system'
import {
  Copy,
  CreditCard,
  FileText,
  FolderKanban,
  FolderPlus,
  LayoutDashboard,
  type LucideIcon,
  Moon,
  Search,
  SearchX,
  Settings,
  UserPlus,
} from 'lucide-react'
import { type KeyboardEvent, useEffect, useId, useState } from 'react'
import styles from './command-palette.module.css'

interface Command {
  id: string
  group: 'Navigation' | 'Actions' | 'Recent'
  label: string
  icon: LucideIcon
  shortcut?: string
  run: () => void
}

const commands: Command[] = [
  { id: 'dashboard', group: 'Navigation', label: 'Go to Dashboard', icon: LayoutDashboard, shortcut: 'G D', run: () => toastInfo('Opened Dashboard') },
  { id: 'projects', group: 'Navigation', label: 'Go to Projects', icon: FolderKanban, shortcut: 'G P', run: () => toastInfo('Opened Projects') },
  { id: 'billing', group: 'Navigation', label: 'Go to Billing', icon: CreditCard, run: () => toastInfo('Opened Billing') },
  { id: 'settings', group: 'Navigation', label: 'Go to Settings', icon: Settings, shortcut: 'G S', run: () => toastInfo('Opened Settings') },
  { id: 'new-project', group: 'Actions', label: 'Create project', icon: FolderPlus, shortcut: 'C', run: () => toastSuccess('Created “Untitled project”') },
  { id: 'invite', group: 'Actions', label: 'Invite teammate', icon: UserPlus, run: () => toastSuccess('Invite link ready to share') },
  { id: 'theme', group: 'Actions', label: 'Switch to dark theme', icon: Moon, run: () => toastSuccess('Theme set to dark') },
  { id: 'copy-link', group: 'Actions', label: 'Copy link to this page', icon: Copy, run: () => toastSuccess('Link copied') },
  { id: 'q4-plan', group: 'Recent', label: 'Q4 launch plan', icon: FileText, run: () => toastInfo('Opened “Q4 launch plan”') },
  { id: 'onboarding', group: 'Recent', label: 'Onboarding checklist', icon: FileText, run: () => toastInfo('Opened “Onboarding checklist”') },
  { id: 'pricing', group: 'Recent', label: 'Pricing page draft', icon: FileText, run: () => toastInfo('Opened “Pricing page draft”') },
]

const groups = ['Navigation', 'Actions', 'Recent'] as const
const suggested = ['q4-plan', 'new-project', 'invite', 'billing'].flatMap((id) => commands.filter((command) => command.id === id))

// A ⌘K palette: a combobox input owns the keyboard, and the highlighted
// option is announced through aria-activedescendant, so focus never leaves it.
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const id = useId()
  const listboxId = `${id}-results`
  const optionId = (command: Command) => `${id}-${command.id}`

  const matches = commands.filter((command) => command.label.toLowerCase().includes(query.trim().toLowerCase()))
  const activeCommand = matches[Math.min(active, matches.length - 1)]

  // ⌘K on macOS, Ctrl+K elsewhere, from anywhere on the page.
  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function changeOpen(next: boolean) {
    setOpen(next)
    if (next) {
      setQuery('')
      setActive(0)
    }
  }

  // A suggestion opens the palette with that command already highlighted.
  function openAt(command: Command) {
    setQuery('')
    setActive(commands.indexOf(command))
    setOpen(true)
  }

  function run(command: Command) {
    setOpen(false)
    command.run()
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!activeCommand) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const index = (matches.indexOf(activeCommand) + step + matches.length) % matches.length
      setActive(index)
      const next = matches[index]
      if (next) document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(activeCommand)
    }
  }

  return (
    <Stack gap="lg">
      <Modal open={open} onOpenChange={changeOpen}>
        <Modal.Trigger render={<Button type="button" dangerouslySetClassName={styles.trigger} />} aria-keyshortcuts="Meta+K Control+K">
          <Search aria-hidden size={16} />
          <span className={styles.triggerLabel}>Search or jump to…</span>
          <kbd className={`${styles.kbd} ${styles.keyboardOnly}`}>⌘K</kbd>
        </Modal.Trigger>
        <Modal.Content showCloseButton={false} dangerouslySetClassName={styles.dialog}>
          <Modal.Header dangerouslySetClassName={styles.srOnly}>Command palette</Modal.Header>
          <div className={styles.search}>
            <Search aria-hidden size={18} className={styles.searchIcon} />
            <input
              className={styles.input}
              role="combobox"
              aria-label="Search commands"
              aria-expanded={matches.length > 0}
              aria-controls={matches.length > 0 ? listboxId : undefined}
              aria-autocomplete="list"
              aria-activedescendant={activeCommand ? optionId(activeCommand) : undefined}
              placeholder="Type a command or search…"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              onKeyDown={onInputKeyDown}
            />
          </div>
          <div className={styles.results}>
            {matches.length === 0 ? (
              <div className={styles.empty}>
                <SearchX aria-hidden size={24} />
                <Text fontSize="sm" fontWeight="semibold">
                  No results for “{query.trim()}”
                </Text>
                <Text fontSize="sm" color="text-muted">
                  Try a page name, like Billing, or an action, like Invite.
                </Text>
              </div>
            ) : (
              <div id={listboxId} role="listbox" aria-label="Commands">
                {groups.map((group) => {
                  const items = matches.filter((command) => command.group === group)
                  if (items.length === 0) return null
                  return (
                    // biome-ignore lint/a11y/useSemanticElements: a listbox group has no native element outside <select>
                    <div key={group} role="group" aria-labelledby={`${id}-${group}`} className={styles.group}>
                      <div id={`${id}-${group}`} className={styles.groupLabel}>
                        {group}
                      </div>
                      {items.map((command) => (
                        // biome-ignore lint/a11y/useKeyWithClickEvents: the combobox input handles the keyboard for every option
                        <div
                          key={command.id}
                          id={optionId(command)}
                          role="option"
                          tabIndex={-1}
                          aria-selected={command === activeCommand}
                          className={styles.option}
                          onClick={() => run(command)}
                          onMouseMove={() => setActive(matches.indexOf(command))}
                        >
                          <command.icon aria-hidden size={16} className={styles.optionIcon} />
                          <span className={styles.optionLabel}>{command.label}</span>
                          {command.shortcut && <kbd className={`${styles.kbd} ${styles.keyboardOnly}`}>{command.shortcut}</kbd>}
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
          <div className={`${styles.footer} ${styles.keyboardOnly}`} aria-hidden>
            <span>
              <kbd className={styles.kbd}>↑</kbd> <kbd className={styles.kbd}>↓</kbd> to move
            </span>
            <span>
              <kbd className={styles.kbd}>↵</kbd> to run
            </span>
            <span>
              <kbd className={styles.kbd}>esc</kbd> to close
            </span>
          </div>
        </Modal.Content>
      </Modal>
      <section className={styles.suggested} aria-labelledby={`${id}-suggested`}>
        <Text as="h3" id={`${id}-suggested`} fontSize="xs" fontWeight="semibold" color="text-muted" margin="none">
          Suggested
        </Text>
        <ul className={styles.suggestions}>
          {suggested.map((command) => (
            <li key={command.id}>
              <button type="button" className={styles.suggestion} onClick={() => openAt(command)}>
                <command.icon aria-hidden size={16} className={styles.optionIcon} />
                <span className={styles.optionLabel}>{command.label}</span>
                <Text fontSize="xs" color="text-muted">
                  {command.group}
                </Text>
              </button>
            </li>
          ))}
        </ul>
        <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.keyboardOnly}>
          Press ⌘K (Ctrl+K on Windows and Linux) anywhere on this page.
        </Text>
      </section>
    </Stack>
  )
}
