'use client'

import { Button } from '@blocks/design-system'
import { Shuffle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { studies, studySize } from './content'

/** The assembly studies: one artwork at a time on the indigo grid, with Recompose moving to the next. */
export function Study() {
  const [index, setIndex] = useState(0)
  const study = studies[index] ?? studies[0]
  const next = studies[(index + 1) % studies.length] ?? studies[0]

  // Fetch the next study before it's asked for, so Recompose swaps at once.
  useEffect(() => {
    const image = new Image()
    image.src = next.src
  }, [next.src])

  return (
    <figure className="study">
      <div className="study-grid" aria-hidden="true" />
      <div className="study-meta">
        <span className="study-marker" aria-hidden="true" />
        <span>Assembly studies</span>
      </div>
      <span className="registration" aria-hidden="true" />
      {/* biome-ignore lint/performance/noImgElement: the finished WebPs are served as they are, at their reserved size */}
      <img
        key={study.src}
        className="sculpture"
        src={study.src}
        alt={study.alt}
        width={studySize.width}
        height={studySize.height}
        fetchPriority={index === 0 ? 'high' : 'auto'}
      />
      <figcaption className="study-caption" aria-live="polite">
        <span className="study-id">
          {String(index + 1).padStart(2, '0')} / {String(studies.length).padStart(2, '0')}
        </span>
        <span>{study.name}</span>
      </figcaption>
      <Button onClick={() => setIndex((current) => (current + 1) % studies.length)} dangerouslySetClassName="recompose">
        <Shuffle size={15} aria-hidden />
        Recompose
      </Button>
    </figure>
  )
}
