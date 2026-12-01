import type { CSSProperties } from 'react'
import { GameArt } from './GameArt.tsx'
import type { ArtId } from './artIds.ts'

interface GameTileProps {
  title: string
  /** 0-360. Sets the colour of the generated cover. */
  hue: number
  /** Which illustrated motif to draw. */
  art: ArtId
  tag?: string
}

/** Placeholder game cover: an illustrated SVG scene with the title on top. No real artwork is used. */
export function GameTile({ title, hue, art, tag }: GameTileProps) {
  const style = { '--game-hue': hue } as CSSProperties
  return (
    <a className="wl-game" href="#" style={style} onClick={(event) => event.preventDefault()}>
      <GameArt art={art} hue={hue} />
      {tag ? <span className="wl-game__tag">{tag}</span> : null}
      <span className="wl-game__title">{title}</span>
    </a>
  )
}
