'use client'

import { Button, Card, Heading, Stack, Text, Textarea } from '@blocks/design-system'
import { Check, CheckCheck, Download, FileText, SendHorizontal } from 'lucide-react'
import { type FormEvent, type KeyboardEvent, useEffect, useId, useRef, useState } from 'react'
import styles from './chat-conversation.module.css'

type Sender = 'me' | 'maya'

interface Message {
  id: string
  from: Sender
  day: string
  time: string
  text: string
  attachment?: { name: string; detail: string }
  status?: 'sent' | 'read'
}

const initialMessages: Message[] = [
  { id: 'm1', from: 'maya', day: 'Yesterday', time: '4:12 pm', text: 'The permit office says Larch Creek trailhead reopens Friday 🎉' },
  { id: 'm2', from: 'maya', day: 'Yesterday', time: '4:12 pm', text: 'They need the crew list by Thursday noon, though.' },
  { id: 'm3', from: 'me', day: 'Yesterday', time: '4:30 pm', text: 'Great news. I’ll pull the roster tonight.', status: 'read' },
  { id: 'm4', from: 'me', day: 'Yesterday', time: '4:31 pm', text: 'Do they want vehicle plates too?', status: 'read' },
  { id: 'm5', from: 'maya', day: 'Yesterday', time: '4:45 pm', text: 'Yes, plates and one emergency contact per person.' },
  {
    id: 'm6',
    from: 'maya',
    day: 'Today',
    time: '9:02 am',
    text: 'Here’s the form. Pages 2 and 3 are ours.',
    attachment: { name: 'larch-creek-permit.pdf', detail: 'PDF · 2.4 MB' },
  },
  { id: 'm7', from: 'me', day: 'Today', time: '9:20 am', text: 'Got it, filling it in now.', status: 'read' },
]

const replies = ['Perfect, thank you!', 'Sounds good 👍', 'See you at the trailhead Friday.']

const names: Record<Sender, string> = { me: 'You', maya: 'Maya Okafor' }

// Consecutive messages from one sender on one day share a group.
function groupMessages(messages: Message[]) {
  const groups: { day: string; from: Sender; messages: Message[] }[] = []
  for (const message of messages) {
    const last = groups.at(-1)
    if (last && last.from === message.from && last.day === message.day) last.messages.push(message)
    else groups.push({ day: message.day, from: message.from, messages: [message] })
  }
  return groups
}

// A messaging view. The history is a role="log" region, so new messages are
// announced; Enter sends and Shift+Enter adds a line. Maya's replies are
// simulated with timers so the read receipt and typing indicator move.
export default function ChatConversation() {
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(true)
  const logRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const id = useId()

  // Keep the newest message in view.
  useEffect(() => {
    const log = logRef.current
    if (log && messages.length > 0) log.scrollTop = log.scrollHeight
  }, [messages])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function later(callback: () => void, delay: number) {
    timers.current.push(window.setTimeout(callback, delay))
  }

  function send(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault()
    const text = draft.trim()
    if (!text) return

    const messageId = `m${messages.length + 1}`
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase()
    const reply = replies[messages.filter((message) => message.from === 'me').length % replies.length] ?? 'Thanks!'

    setMessages((current) => [...current, { id: messageId, from: 'me', day: 'Today', time, text, status: 'sent' }])
    setDraft('')
    setTyping(false)

    later(() => {
      setMessages((current) => current.map((message) => (message.id === messageId ? { ...message, status: 'read' } : message)))
      setTyping(true)
    }, 1200)
    later(() => {
      setTyping(false)
      setMessages((current) => [...current, { id: `${messageId}-reply`, from: 'maya', day: 'Today', time, text: reply }])
    }, 3200)
  }

  function sendOnEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      send()
    }
  }

  const groups = groupMessages(messages)
  const lastMine = messages.findLast((message) => message.from === 'me')

  return (
    <Card as="section" aria-labelledby={`${id}-name`} padding="none" borderRadius="xl" dangerouslySetClassName={styles.chat}>
      <header className={styles.header}>
        <span className={styles.avatar} aria-hidden>
          MO
          <span className={styles.presence} />
        </span>
        <Stack gap="none">
          <Heading as="h2" id={`${id}-name`} fontSize="md">
            Maya Okafor
          </Heading>
          <Text fontSize="xs" color="text-muted">
            Online · Trail crew lead
          </Text>
        </Stack>
      </header>

      <div ref={logRef} role="log" aria-label="Messages with Maya Okafor" className={styles.log}>
        {groups.map((group, index) => (
          <div key={group.messages[0]?.id} className={styles.groupWrap}>
            {group.day !== groups[index - 1]?.day && (
              <p className={styles.day}>
                <span>{group.day}</span>
              </p>
            )}
            <div className={group.from === 'me' ? styles.mine : styles.theirs}>
              <span className={styles.visuallyHidden}>{names[group.from]}:</span>
              {group.messages.map((message) => (
                <div key={message.id} className={styles.bubble}>
                  {message.attachment && (
                    <Card padding="sm" backgroundColor="bg-subtle" borderWidth="none" borderRadius="md" dangerouslySetClassName={styles.attachment}>
                      <Stack direction="row" gap="sm" align="center">
                        <FileText aria-hidden className={styles.fileIcon} />
                        <Stack gap="none" flex="1" dangerouslySetClassName={styles.fileText}>
                          <Text fontSize="sm" fontWeight="semibold" title={message.attachment.name} dangerouslySetClassName={styles.fileName}>
                            {message.attachment.name}
                          </Text>
                          <Text fontSize="xs" color="text-muted">
                            {message.attachment.detail}
                          </Text>
                        </Stack>
                        <Button
                          as="a"
                          href="#chat-conversation-file"
                          variant="ghost"
                          size="sm"
                          aria-label={`Download ${message.attachment.name}`}
                          dangerouslySetClassName={styles.download}
                        >
                          <Download aria-hidden />
                        </Button>
                      </Stack>
                    </Card>
                  )}
                  {message.text}
                </div>
              ))}
              <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.meta}>
                {group.messages.at(-1)?.time}
                {lastMine && group.messages.includes(lastMine) && (
                  <>
                    {' · '}
                    {lastMine.status === 'read' ? <CheckCheck aria-hidden /> : <Check aria-hidden />}
                    {lastMine.status === 'read' ? 'Read' : 'Sent'}
                  </>
                )}
              </Text>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.typingRow} aria-live="polite">
        {typing && (
          <span className={styles.typing}>
            <span aria-hidden className={styles.dots}>
              <span />
              <span />
              <span />
            </span>
            <span className={styles.visuallyHidden}>Maya is typing</span>
          </span>
        )}
      </div>

      <form onSubmit={send} className={styles.composer}>
        <Textarea
          rows={1}
          value={draft}
          aria-label="Message Maya Okafor"
          aria-describedby={`${id}-hint`}
          placeholder="Message Maya"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={sendOnEnter}
          dangerouslySetClassName={styles.input}
        />
        <Button type="submit" variant="primary" aria-label="Send" disabled={!draft.trim()} dangerouslySetClassName={styles.send}>
          <SendHorizontal aria-hidden />
        </Button>
        <span id={`${id}-hint`} className={styles.visuallyHidden}>
          Enter sends, Shift+Enter adds a new line.
        </span>
      </form>
    </Card>
  )
}
