import { useState } from 'react'
import type { Brand } from '../brands/types.ts'
import { brandToStyle } from '../theme/cssVars.ts'
import { Button } from '../components/Button.tsx'
import { Footer } from '../components/Footer.tsx'
import type { FooterGroup } from '../components/Footer.tsx'
import { GameRow } from '../components/GameRow.tsx'
import { GameTile } from '../components/GameTile.tsx'
import { Header } from '../components/Header.tsx'
import { Input } from '../components/Input.tsx'
import { JackpotBanner } from '../components/JackpotBanner.tsx'
import { JoinDialog } from '../components/JoinDialog.tsx'
import { isArtId } from '../components/artIds.ts'
import categories from '../data/games.json'
import '../components/components.css'

const FOOTER_GROUPS: readonly FooterGroup[] = [
  { title: 'Company', links: ['About', 'Careers', 'Contact'] },
  { title: 'Support', links: ['Help centre', 'Responsible play', 'Verification'] },
  { title: 'Legal', links: ['Terms', 'Privacy', 'Cookies'] },
]

/** A basic casino lobby that uses every component. Brand tokens are applied on the container only. */
export function DemoPage({ brand }: { brand: Brand }) {
  const [query, setQuery] = useState('')
  const [joinOpen, setJoinOpen] = useState(false)
  const needle = query.trim().toLowerCase()

  const rows = categories
    .map((category) => ({
      ...category,
      games: category.games.filter((game) => game.title.toLowerCase().includes(needle)),
    }))
    .filter((category) => category.games.length > 0)

  return (
    <div className="wl-root" data-brand={brand.id} style={brandToStyle(brand)}>
      <Header
        brandName={brand.name}
        logoSvg={brand.logoSvg}
        variant={brand.headerVariant}
        navItems={brand.menu.filter((item) => item.trim() !== '')}
      />

      <main className="wl-demo">
        <section className="wl-promo" aria-labelledby="demo-promo">
          <span className="wl-badge">Welcome offer</span>
          <h1 id="demo-promo">Play your favourites</h1>
          <p>Demo lobby with fictional games. Every colour, font and corner comes from tokens.</p>
          <div className="wl-demo__actions">
            <Button variant="accent" onClick={() => setJoinOpen(true)}>
              Join now
            </Button>
            <Button variant="secondary">Learn more</Button>
          </div>
        </section>

        <JackpotBanner label="Mega Jackpot" start={1284650} />

        <div className="wl-search">
          <Input
            label="Search games"
            placeholder="Try “wolf” or “roulette”"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {rows.length === 0 ? (
          <p className="wl-empty" role="status">
            No games match &ldquo;{query}&rdquo;.
          </p>
        ) : (
          rows.map((category) => (
            <GameRow key={category.id} title={category.title}>
              {category.games.map((game) => (
                <li key={game.id}>
                  <GameTile
                    title={game.title}
                    hue={game.hue}
                    art={isArtId(game.art) ? game.art : 'coin'}
                    tag={'tag' in game ? game.tag : undefined}
                  />
                </li>
              ))}
            </GameRow>
          ))
        )}
      </main>

      <JoinDialog open={joinOpen} onClose={() => setJoinOpen(false)} brandName={brand.name} />

      <Footer
        brandName={brand.name}
        logoSvg={brand.logoSvg}
        variant={brand.footerVariant}
        groups={FOOTER_GROUPS}
      />
    </div>
  )
}
