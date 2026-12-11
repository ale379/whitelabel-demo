import { useId, useState } from 'react'
import { ALL_BRANDS, DEFAULT_BRAND_IDS } from '../brands/presets.ts'
import { FONT_OPTIONS } from '../brands/fonts.ts'
import type { Brand } from '../brands/types.ts'
import { brandToStyle } from '../theme/cssVars.ts'
import { Logo } from '../components/Logo.tsx'
import { brandSiteUrl } from '../site/siteRequest.ts'
import './library.css'

type SortKey = 'id' | 'name'

/** A tiny page made of the brand's own tokens, so each card shows the real look. */
function MiniPreview({ brand }: { brand: Brand }) {
  return (
    <div
      className="library-mini"
      data-brand={brand.id}
      style={brandToStyle(brand)}
      aria-hidden="true"
    >
      <div className="library-mini__bar">
        <Logo name={brand.name} svg={brand.logoSvg} />
      </div>
      <div className="library-mini__body">
        <div className="library-mini__hero">Play</div>
        <div className="library-mini__row">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

function describe(brand: Brand): string {
  const font = FONT_OPTIONS.find((option) => option.id === brand.fontId)?.label ?? brand.fontId
  const radii = Object.values(brand.radius)
  const radius = radii.every((value) => value === radii[0]) ? `${radii[0]}px` : 'mixed'
  return `${font}, ${radius} corners, ${brand.headerVariant} header, ${brand.footerVariant} footer`
}

interface LibraryPageProps {
  onOpen: (brand: Brand) => void
}

/** The full list of brands in the project, with search and sorting. */
export function LibraryPage({ onOpen }: LibraryPageProps) {
  const searchId = useId()
  const sortId = useId()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('id')

  const needle = query.trim().toLowerCase()
  const brands = ALL_BRANDS.filter(
    (brand) =>
      brand.name.toLowerCase().includes(needle) || String(brand.id) === needle.replace('#', ''),
  ).toSorted((a, b) => (sort === 'id' ? a.id - b.id : a.name.localeCompare(b.name)))

  return (
    <main className="library">
      <header className="library__header">
        <div>
          <h1>Brands</h1>
          <p className="library__hint">
            {ALL_BRANDS.length} {ALL_BRANDS.length === 1 ? 'brand' : 'brands'} in this project. Add
            one by adding a folder to <code>src/brands/</code> named after its ID.
          </p>
        </div>
        <div className="library__tools">
          <div className="library__field">
            <label htmlFor={searchId}>Search</label>
            <input
              id={searchId}
              type="search"
              value={query}
              placeholder="Name or ID"
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="library__field">
            <label htmlFor={sortId}>Sort by</label>
            <select
              id={sortId}
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
            >
              <option value="id">ID</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </header>

      <p className="library__hint">
        Opening a brand replaces what is in Brand Studio. Export first to keep your changes.
      </p>

      {brands.length === 0 ? (
        <p role="status" className="library__empty">
          No brand matches &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <ul className="library__grid">
          {brands.map((brand) => (
            <li key={brand.id} className="library__card">
              <MiniPreview brand={brand} />
              <div className="library__info">
                <h2>
                  {brand.name} <span className="library__id">#{brand.id}</span>
                  {DEFAULT_BRAND_IDS.includes(brand.id) ? (
                    <span className="library__tag">Default</span>
                  ) : null}
                </h2>
                <p>{describe(brand)}</p>
              </div>
              <div className="library__actions">
                <a
                  className="library__link"
                  href={brandSiteUrl(brand.id)}
                  target="_blank"
                  rel="noopener"
                  aria-label={`View the ${brand.name} site in a new tab`}
                >
                  View site
                </a>
                <button
                  type="button"
                  className="library__open"
                  onClick={() => onOpen(brand)}
                  aria-label={`Open ${brand.name} in Brand Studio`}
                >
                  Open in Studio
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
