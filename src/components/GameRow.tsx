import type { ReactNode } from 'react'
import { useId } from 'react'

interface GameRowProps {
  title: string
  children: ReactNode
}

/** A titled, horizontally scrollable row of game tiles. */
export function GameRow({ title, children }: GameRowProps) {
  const headingId = useId()
  return (
    <section className="wl-row" aria-labelledby={headingId}>
      <div className="wl-row__head">
        <h2 id={headingId} className="wl-row__title">
          {title}
        </h2>
        <a
          className="wl-row__more"
          href="#"
          onClick={(event) => event.preventDefault()}
          aria-label={`See all: ${title}`}
        >
          See all
        </a>
      </div>
      <ul className="wl-row__list">{children}</ul>
    </section>
  )
}
