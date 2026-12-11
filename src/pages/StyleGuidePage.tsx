import { useState } from 'react'
import type { ReactNode } from 'react'
import { COLOR_PAIRS } from '../brands/types.ts'
import type { Brand } from '../brands/types.ts'
import { FONT_OPTIONS } from '../brands/fonts.ts'
import { brandToStyle } from '../theme/cssVars.ts'
import { Button } from '../components/Button.tsx'
import { Card } from '../components/Card.tsx'
import { GameTile } from '../components/GameTile.tsx'
import { Input } from '../components/Input.tsx'
import { JackpotBanner } from '../components/JackpotBanner.tsx'
import { JoinDialog } from '../components/JoinDialog.tsx'
import { OddsTile } from '../components/OddsTile.tsx'
import '../components/components.css'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="wl-guide__section" aria-labelledby={id}>
      <h2 id={id} className="wl-guide__heading">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="wl-guide__specimen">
      <span className="wl-guide__label">{label}</span>
      <div className="wl-guide__sample">{children}</div>
    </div>
  )
}

const TYPE_SCALE = [
  { label: 'Display / 2.25rem / 700', className: 'wl-guide__t-2xl', text: 'Welcome to the lobby' },
  { label: 'Heading / 1.75rem / 700', className: 'wl-guide__t-xl', text: 'Featured games' },
  { label: 'Title / 1.25rem / 700', className: 'wl-guide__t-lg', text: 'Mega Jackpot' },
  {
    label: 'Body / 1rem / 400',
    className: 'wl-guide__t-md',
    text: 'Pick a game, place your stake and enjoy. This is body text used in cards and forms.',
  },
  {
    label: 'Small / 0.875rem / 400',
    className: 'wl-guide__t-sm',
    text: 'Demo project with a fictional brand. No real betting or payments.',
  },
] as const

/**
 * Component catalogue and typography page. It renders the same components as the lobby,
 * each in its states, so every Studio change can be checked in one place.
 */
export function StyleGuidePage({ brand }: { brand: Brand }) {
  const [joinOpen, setJoinOpen] = useState(false)
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set(['home']))
  const fontLabel = FONT_OPTIONS.find((font) => font.id === brand.fontId)?.label ?? brand.fontId

  const toggle = (id: string) =>
    setPicked((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <div className="wl-root wl-guide" data-brand={brand.id} style={brandToStyle(brand)}>
      <div className="wl-guide__inner">
        <header className="wl-guide__intro">
          <span className="wl-badge">Style guide</span>
          <h1 className="wl-guide__title">{brand.name}</h1>
          <p>
            Typography and components, in every state. Everything here comes from the brand tokens.
          </p>
        </header>

        <Section id="g-type" title="Typography">
          <p className="wl-guide__meta">Font family: {fontLabel}</p>
          <div className="wl-guide__stack">
            {TYPE_SCALE.map((item) => (
              <Specimen key={item.label} label={item.label}>
                <p className={item.className}>{item.text}</p>
              </Specimen>
            ))}
            <Specimen label="Link">
              <a href="#" onClick={(event) => event.preventDefault()}>
                Responsible play
              </a>
            </Specimen>
            <Specimen label="Alphabet and numbers">
              <p className="wl-guide__t-lg">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
              <p className="wl-guide__t-lg">abcdefghijklmnopqrstuvwxyz</p>
              <p className="wl-guide__t-lg">0123456789 €1,284,650 2.10 3.40</p>
            </Specimen>
          </div>
        </Section>

        <Section id="g-colour" title="Colours">
          <ul className="wl-guide__swatches">
            {COLOR_PAIRS.map((pair) => (
              <li
                key={pair.id}
                className="wl-guide__swatch"
                style={{
                  background: brand.colors[pair.background],
                  color: brand.colors[pair.text],
                }}
              >
                <strong>{pair.label}</strong>
                <span>{brand.colors[pair.background]}</span>
                <span>Text {brand.colors[pair.text]}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="g-buttons" title="Buttons">
          <div className="wl-guide__stack">
            <Specimen label="Medium">
              <div className="wl-guide__row">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="accent">Accent</Button>
              </div>
            </Specimen>
            <Specimen label="Small">
              <div className="wl-guide__row">
                <Button variant="primary" size="sm">
                  Primary
                </Button>
                <Button variant="secondary" size="sm">
                  Secondary
                </Button>
                <Button variant="accent" size="sm">
                  Accent
                </Button>
              </div>
            </Specimen>
            <Specimen label="Disabled">
              <div className="wl-guide__row">
                <Button variant="primary" disabled>
                  Primary
                </Button>
                <Button variant="secondary" disabled>
                  Secondary
                </Button>
                <Button variant="accent" disabled>
                  Accent
                </Button>
              </div>
            </Specimen>
            <Specimen label="Loading">
              <div className="wl-guide__row">
                <Button variant="primary" loading>
                  Primary
                </Button>
                <Button variant="secondary" loading>
                  Secondary
                </Button>
                <Button variant="accent" loading>
                  Accent
                </Button>
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="g-cards" title="Cards">
          <div className="wl-guide__grid">
            <Card>
              <h3 className="wl-card__title">Simple card</h3>
              <p>Cards sit on the surface colour with the card radius.</p>
            </Card>
            <Card>
              <h3 className="wl-card__title">Card with actions</h3>
              <p>Use accent for the one action that matters most.</p>
              <div className="wl-guide__row wl-guide__row--top">
                <Button variant="accent" size="sm">
                  Claim bonus
                </Button>
                <Button variant="secondary" size="sm">
                  Details
                </Button>
              </div>
            </Card>
          </div>
        </Section>

        <Section id="g-odds" title="Odds tiles">
          <Card>
            <p className="wl-event__meta">Demo League &middot; Today, 20:45</p>
            <h3 className="wl-event__title">Riverside FC vs Northgate United</h3>
            <div className="wl-guide__odds">
              <OddsTile
                label="Default"
                odds="2.10"
                selected={picked.has('home')}
                onToggle={() => toggle('home')}
              />
              <OddsTile label="Selected" odds="3.40" selected />
              <OddsTile
                label="Up"
                odds="1.85"
                change="up"
                selected={picked.has('up')}
                onToggle={() => toggle('up')}
              />
              <OddsTile
                label="Down"
                odds="4.20"
                change="down"
                selected={picked.has('down')}
                onToggle={() => toggle('down')}
              />
              <OddsTile label="Locked" odds="2.75" locked />
            </div>
          </Card>
        </Section>

        <Section id="g-forms" title="Inputs">
          <div className="wl-guide__grid">
            <Input label="Default" placeholder="Team or league" />
            <Input label="Filled" defaultValue="Riverside FC" />
            <Input label="Disabled" defaultValue="Not available" disabled />
          </div>
        </Section>

        <Section id="g-badges" title="Badges and tags">
          <div className="wl-guide__row">
            <span className="wl-badge">Welcome offer</span>
            <span className="wl-badge">New</span>
            <span className="wl-badge">Hot</span>
          </div>
        </Section>

        <Section id="g-games" title="Game tiles">
          <div className="wl-guide__games">
            <GameTile title="Moon Wolves" hue={265} art="wolf" tag="Hot" />
            <GameTile title="Crystal Reels" hue={195} art="gems" />
            <GameTile title="Lucky Piglets" hue={320} art="pig" tag="New" />
            <GameTile title="European Roulette" hue={5} art="roulette" />
          </div>
        </Section>

        <Section id="g-jackpot" title="Jackpot banner">
          <JackpotBanner label="Mega Jackpot" start={1284650} />
        </Section>

        <Section id="g-dialog" title="Dialog">
          <div className="wl-guide__row">
            <Button variant="accent" onClick={() => setJoinOpen(true)}>
              Open join dialog
            </Button>
          </div>
          <JoinDialog open={joinOpen} onClose={() => setJoinOpen(false)} brandName={brand.name} />
        </Section>
      </div>
    </div>
  )
}
