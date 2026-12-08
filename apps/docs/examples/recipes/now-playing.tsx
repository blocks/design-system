'use client'

import { Button, Heading, Stack, Text } from '@blocks/design-system'
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { type CSSProperties, useEffect, useId, useState } from 'react'
import styles from './now-playing.module.css'

interface Track {
  title: string
  artist: string
  seconds: number
  /** The cover's two token colors: generated art, no image files. */
  cover: [string, string]
}

const album = 'Low Tide Signals'
const tracks: [Track, ...Track[]] = [
  { title: 'Harbor Lights', artist: 'The Quiet Cartographers', seconds: 214, cover: ['--ds-color-accent', '--ds-color-warning'] },
  { title: 'Paper Lanterns', artist: 'The Quiet Cartographers', seconds: 187, cover: ['--ds-color-warning', '--ds-color-danger'] },
  { title: 'Salt and Static', artist: 'The Quiet Cartographers', seconds: 243, cover: ['--ds-color-success', '--ds-color-info'] },
  { title: 'Northbound', artist: 'The Quiet Cartographers', seconds: 199, cover: ['--ds-color-info', '--ds-color-accent'] },
  { title: 'Fog Horn Lullaby', artist: 'The Quiet Cartographers', seconds: 262, cover: ['--ds-color-danger', '--ds-color-accent'] },
]

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

function Cover({ track, size }: { track: Track; size: 'lg' | 'sm' }) {
  const style = { '--from': `var(${track.cover[0]})`, '--to': `var(${track.cover[1]})` } as CSSProperties
  return <span className={size === 'lg' ? styles.cover : styles.thumb} style={style} aria-hidden />
}

export default function NowPlaying() {
  const [current, setCurrent] = useState(0)
  const [elapsed, setElapsed] = useState(62)
  const [playing, setPlaying] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [volume, setVolume] = useState(70)
  const id = useId()
  const track = tracks[current] ?? tracks[0]

  function skip(by: number) {
    setCurrent((index) => (index + by + tracks.length) % tracks.length)
    setElapsed(0)
  }

  // Advance one second at a time while playing; at the end, repeat or go on.
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setElapsed((seconds) => {
        if (seconds + 1 < track.seconds) return seconds + 1
        if (!repeat) setCurrent((index) => (index + 1) % tracks.length)
        return 0
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [playing, repeat, track.seconds])

  const queue = tracks.map((each, index) => ({ each, index })).filter(({ index }) => index !== current)

  return (
    <section className={styles.player} aria-labelledby={`${id}-title`}>
      <div className={styles.now}>
        <Cover track={track} size="lg" />
        <Stack gap="md" dangerouslySetClassName={styles.controls}>
          <Stack gap="xxs">
            <Stack direction="row" gap="md" align="center">
              {/* Bars that dance while the track plays: decoration only. */}
              <span className={playing ? `${styles.bars} ${styles.dancing}` : styles.bars} aria-hidden>
                <span />
                <span />
                <span />
                <span />
              </span>
              <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.eyebrow}>
                {playing ? 'Now playing' : 'Paused'} · {album}
              </Text>
            </Stack>
            <Heading as="h3" fontSize="xl" id={`${id}-title`} margin="none">
              {track.title}
            </Heading>
            <Text color="text-muted">{track.artist}</Text>
          </Stack>

          <div className={styles.scrubber}>
            <input
              type="range"
              className={styles.range}
              min={0}
              max={track.seconds}
              value={elapsed}
              onChange={(event) => setElapsed(Number(event.target.value))}
              aria-label="Seek"
              aria-valuetext={`${clock(elapsed)} of ${clock(track.seconds)}`}
              style={{ '--fill': `${(elapsed / track.seconds) * 100}%` } as CSSProperties}
            />
            <Stack direction="row" justify="space-between">
              <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.time}>
                {clock(elapsed)}
              </Text>
              <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.time}>
                −{clock(track.seconds - elapsed)}
              </Text>
            </Stack>
          </div>

          <Stack direction="row" align="center" justify="space-between" gap="xs">
            <Button variant="ghost" size="lg" iconOnly aria-label="Shuffle" aria-pressed={shuffle} onClick={() => setShuffle(!shuffle)} dangerouslySetClassName={styles.transport}>
              <Shuffle aria-hidden size={18} />
            </Button>
            <Button variant="ghost" size="lg" iconOnly aria-label="Previous track" onClick={() => skip(-1)} dangerouslySetClassName={styles.transport}>
              <SkipBack aria-hidden size={20} />
            </Button>
            <Button variant="primary" borderRadius="circle" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)} dangerouslySetClassName={styles.play}>
              {playing ? <Pause aria-hidden size={22} /> : <Play aria-hidden size={22} />}
            </Button>
            <Button variant="ghost" size="lg" iconOnly aria-label="Next track" onClick={() => skip(1)} dangerouslySetClassName={styles.transport}>
              <SkipForward aria-hidden size={20} />
            </Button>
            <Button variant="ghost" size="lg" iconOnly aria-label="Repeat track" aria-pressed={repeat} onClick={() => setRepeat(!repeat)} dangerouslySetClassName={styles.transport}>
              <Repeat aria-hidden size={18} />
            </Button>
          </Stack>

          <label className={styles.volume}>
            <Volume2 aria-hidden size={16} />
            <span className={styles.visuallyHidden}>Volume</span>
            <input
              type="range"
              className={styles.range}
              min={0}
              max={100}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              aria-valuetext={`${volume}%`}
              style={{ '--fill': `${volume}%` } as CSSProperties}
            />
          </label>
        </Stack>
      </div>

      <div className={styles.queue}>
        <Heading as="h4" fontSize="sm" margin="none" id={`${id}-queue`}>
          Up next
        </Heading>
        <ol aria-labelledby={`${id}-queue`} className={styles.list}>
          {queue.map(({ each, index }) => (
            <li key={each.title}>
              <button
                type="button"
                className={styles.item}
                onClick={() => {
                  setCurrent(index)
                  setElapsed(0)
                  setPlaying(true)
                }}
              >
                <Cover track={each} size="sm" />
                <span className={styles.itemText}>
                  <span className={styles.itemTitle}>{each.title}</span>
                  <span className={styles.itemMeta}>{clock(each.seconds)}</span>
                </span>
                <span className={styles.visuallyHidden}>, play now</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <span className={styles.visuallyHidden} role="status">
        {playing ? `Playing ${track.title}` : `Paused`}
      </span>
    </section>
  )
}
