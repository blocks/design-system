'use client'

import { Badge, Button, Link, Popover, Tabs, Text } from '@blocks/design-system'
import { Bell, BellOff, Check, Settings } from 'lucide-react'
import { useRef, useState } from 'react'
import styles from './notification-center.module.css'

interface Notification {
  id: string
  actor: string
  initials: string
  action: string
  target: string
  time: string
  mention: boolean
  unread: boolean
}

const initialNotifications: Notification[] = [
  { id: 'n1', actor: 'Maya Okafor', initials: 'MO', action: 'mentioned you in', target: 'Venue shortlist', time: '4 min ago', mention: true, unread: true },
  { id: 'n2', actor: 'Tomás Reyes', initials: 'TR', action: 'assigned you', target: 'Fix CSV export encoding', time: '22 min ago', mention: false, unread: true },
  { id: 'n3', actor: 'Priya Natarajan', initials: 'PN', action: 'replied to your comment on', target: 'Search filters spec', time: '1 h ago', mention: true, unread: true },
  { id: 'n4', actor: 'Jun Park', initials: 'JP', action: 'approved', target: 'Release 3.2.0', time: 'Yesterday', mention: false, unread: false },
  { id: 'n5', actor: 'Elena Vasquez', initials: 'EV', action: 'invited you to', target: 'Q1 planning', time: 'Nov 28', mention: false, unread: false },
]

const tabs = [
  { value: 'all', label: 'All', empty: 'No notifications yet.', show: () => true },
  { value: 'mentions', label: 'Mentions', empty: 'No one has mentioned you yet.', show: (item: Notification) => item.mention },
  { value: 'unread', label: 'Unread', empty: 'You’re all caught up.', show: (item: Notification) => item.unread },
]

// A bell in an app bar. The count lives in the button's accessible name, so
// the visual Badge is hidden from screen readers.
export default function NotificationCenter() {
  const [items, setItems] = useState(initialNotifications)
  const [tab, setTab] = useState('all')
  const tabList = useRef<HTMLDivElement>(null)
  const unread = items.filter((item) => item.unread).length

  function toggleRead(id: string) {
    // On Unread the row is about to leave the list, so focus moves to the tab first.
    if (tab === 'unread') tabList.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus()
    setItems((current) => current.map((item) => (item.id === id ? { ...item, unread: !item.unread } : item)))
  }

  const markAllRead = () => setItems((current) => current.map((item) => ({ ...item, unread: false })))

  return (
    <header className={styles.bar}>
      <a href="#fieldnote-home" className={styles.brand}>
        <span className={styles.logo} aria-hidden>
          F
        </span>
        Fieldnote
      </a>
      <nav aria-label="Main" className={styles.nav}>
        <a href="#fieldnote-projects" aria-current="page">
          Projects
        </a>
        <a href="#fieldnote-docs">Docs</a>
        <a href="#fieldnote-reports">Reports</a>
      </nav>
      <Popover>
        <Popover.Trigger
          render={<Button type="button" variant="ghost" size="lg" iconOnly borderRadius="circle" dangerouslySetClassName={styles.bell} />}
          aria-label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
        >
          <Bell aria-hidden size={18} />
          {unread > 0 && (
            <Badge tone="danger" variant="solid" aria-hidden dangerouslySetClassName={styles.count}>
              {unread}
            </Badge>
          )}
        </Popover.Trigger>
        <Popover.Content side="bottom" align="end" dangerouslySetClassName={styles.panel}>
          <div className={styles.head}>
            <Popover.Title>Notifications</Popover.Title>
            <Button type="button" variant="link" size="sm" disabled={unread === 0} onClick={markAllRead}>
              <Check aria-hidden size={14} />
              Mark all as read
            </Button>
          </div>
          <Tabs value={tab} onValueChange={setTab}>
            <Tabs.List ref={tabList} aria-label="Filter notifications" dangerouslySetClassName={styles.tabs}>
              {tabs.map((tab) => (
                <Tabs.Tab key={tab.value} value={tab.value}>
                  {tab.label}
                  {tab.value === 'unread' && unread > 0 && <Badge tone="accent">{unread}</Badge>}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {tabs.map((tab) => {
              const shown = items.filter(tab.show)
              return (
                <Tabs.Panel key={tab.value} value={tab.value} dangerouslySetClassName={styles.tabPanel}>
                  {shown.length === 0 ? (
                    <div className={styles.empty}>
                      <BellOff aria-hidden size={20} />
                      <Text fontSize="sm" color="text-muted">
                        {tab.empty}
                      </Text>
                    </div>
                  ) : (
                    <ul className={styles.list}>
                      {shown.map((item) => (
                        <li key={item.id} className={styles.item} data-unread={item.unread || undefined}>
                          <span className={styles.avatar} aria-hidden>
                            {item.initials}
                          </span>
                          <div className={styles.text}>
                            <Text fontSize="sm">
                              {item.unread && <span className={styles.srOnly}>Unread: </span>}
                              <strong>{item.actor}</strong> {item.action} <Link href={`#${item.id}`}>{item.target}</Link>
                            </Text>
                            <Text fontSize="xs" color="text-muted">
                              {item.time}
                            </Text>
                          </div>
                          <button
                            type="button"
                            className={styles.toggle}
                            aria-label={`Mark “${item.target}” as ${item.unread ? 'read' : 'unread'}`}
                            onClick={() => toggleRead(item.id)}
                          >
                            <span className={styles.dot} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Tabs.Panel>
              )
            })}
          </Tabs>
          <div className={styles.foot}>
            <Link href="#notification-settings" fontSize="sm" dangerouslySetClassName={styles.settings}>
              <Settings aria-hidden size={14} />
              Notification settings
            </Link>
          </div>
        </Popover.Content>
      </Popover>
      <a href="#fieldnote-account" className={styles.me} aria-label="Your account, Ana Lima">
        AL
      </a>
    </header>
  )
}
