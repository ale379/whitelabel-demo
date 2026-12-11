import { useId, useState } from 'react'
import { COLOR_PAIRS } from '../brands/types.ts'
import type { FooterVariant, HeaderVariant } from '../brands/types.ts'
import { useResolvedMenu } from '../menus/useResolvedMenu.ts'
import { DemoPage } from '../pages/DemoPage.tsx'
import { StyleGuidePage } from '../pages/StyleGuidePage.tsx'
import { ColorPairControl } from './ColorPairControl.tsx'
import { ExportPanel } from './ExportPanel.tsx'
import { FontControl } from './FontControl.tsx'
import { PresetPicker } from './PresetPicker.tsx'
import { RadiusControl } from './RadiusControl.tsx'
import { VariantControl } from './VariantControl.tsx'
import type { VariantOption } from './VariantControl.tsx'
import { pairContrast } from './pairContrast.ts'
import { useBrandStudio } from './useBrandStudio.ts'
import './studio.css'

const HEADER_OPTIONS: readonly VariantOption<HeaderVariant>[] = [
  { value: 'classic', label: 'Classic', description: 'Logo left, navigation in one row' },
  { value: 'compact', label: 'Compact', description: 'Centred logo, navigation below' },
]

const FOOTER_OPTIONS: readonly VariantOption<FooterVariant>[] = [
  { value: 'columns', label: 'Columns', description: 'Link groups with a legal strip' },
  { value: 'minimal', label: 'Minimal', description: 'One row of links and legal text' },
]

const PREVIEW_WIDTHS = [
  { id: 'mobile', label: 'Mobile', width: 360 },
  { id: 'tablet', label: 'Tablet', width: 768 },
  { id: 'desktop', label: 'Desktop', width: null },
] as const

type PreviewWidthId = (typeof PREVIEW_WIDTHS)[number]['id']

const VIEWS = [
  { id: 'lobby', label: 'Lobby' },
  { id: 'components', label: 'Components' },
] as const

type ViewId = (typeof VIEWS)[number]['id']

interface StudioPageProps {
  onBrowseBrands: () => void
  onOpenMenus: () => void
}

export function StudioPage({ onBrowseBrands, onOpenMenus }: StudioPageProps) {
  const studio = useBrandStudio()
  const { brand } = studio
  const menu = useResolvedMenu(brand.id, brand.menu)
  const nameId = useId()
  const brandIdFieldId = useId()
  const [previewId, setPreviewId] = useState<PreviewWidthId>('desktop')
  const [view, setView] = useState<ViewId>('lobby')
  const preview = PREVIEW_WIDTHS.find((option) => option.id === previewId) ?? PREVIEW_WIDTHS[2]

  const failing = COLOR_PAIRS.filter((pair) => {
    const result = pairContrast(brand.colors, pair)
    return result !== null && result.level === 'fail'
  }).length

  return (
    <div className="studio">
      <aside className="studio-panel" aria-label="Brand Studio controls">
        <div className="studio-panel__scroll">
          <header className="studio-panel__header">
            <h1>Brand Studio</h1>
            <p className="studio-hint">Build a brand, see it live on the right, then export it.</p>
          </header>

          <PresetPicker
            activeId={studio.basePresetId}
            onSelect={studio.applyPreset}
            onBrowse={onBrowseBrands}
          />

          <div className="studio-group">
            <label htmlFor={nameId} className="studio-label">
              Brand name
            </label>
            <input
              id={nameId}
              type="text"
              className="studio-text"
              value={brand.name}
              maxLength={40}
              onChange={(event) => studio.setName(event.target.value)}
            />
          </div>

          <div className="studio-group">
            <label htmlFor={brandIdFieldId} className="studio-label">
              Brand ID
            </label>
            <input
              id={brandIdFieldId}
              type="number"
              className="studio-text"
              min={1}
              step={1}
              value={brand.id === 0 ? '' : brand.id}
              placeholder="Next free number"
              onChange={(event) => {
                const next = Math.floor(Number(event.target.value))
                studio.setId(Number.isSafeInteger(next) && next > 0 ? next : 0)
              }}
            />
            <p className="studio-hint">
              Whole numbers in increasing order. The ID names the exported files and scopes the CSS
              (<code>data-brand</code>).
            </p>
          </div>

          <section className="studio-section" aria-labelledby="studio-colours">
            <h2 id="studio-colours">Colours</h2>
            <p
              className={`studio-summary${failing > 0 ? ' studio-summary--warn' : ''}`}
              role="status"
            >
              {failing === 0
                ? '✓ All colour pairs meet WCAG AA.'
                : `⚠ ${failing} of ${COLOR_PAIRS.length} colour pairs fail WCAG AA (4.5:1). You can still export.`}
            </p>
            {COLOR_PAIRS.map((pair) => (
              <ColorPairControl
                key={pair.id}
                pair={pair}
                colors={brand.colors}
                onChange={studio.setColor}
              />
            ))}
          </section>

          <section className="studio-section" aria-labelledby="studio-type">
            <h2 id="studio-type">Typography and shape</h2>
            <FontControl value={brand.fontId} onChange={studio.setFont} />
            <RadiusControl
              radius={brand.radius}
              onChange={studio.setRadius}
              onChangeAll={studio.setAllRadius}
            />
          </section>

          <section className="studio-section" aria-labelledby="studio-layout">
            <h2 id="studio-layout">Layout</h2>
            <VariantControl
              legend="Header"
              options={HEADER_OPTIONS}
              value={brand.headerVariant}
              onChange={studio.setHeaderVariant}
            />
            <VariantControl
              legend="Footer"
              options={FOOTER_OPTIONS}
              value={brand.footerVariant}
              onChange={studio.setFooterVariant}
            />
          </section>

          <section className="studio-section" aria-labelledby="studio-content">
            <h2 id="studio-content">Content</h2>
            <p className="studio-hint">
              The logo is a designed file, <code>logo.svg</code> in the brand folder, so Studio does
              not edit it. Menus have their own tab.
            </p>
            <button type="button" className="studio-link" onClick={onOpenMenus}>
              Edit menus
            </button>
          </section>
        </div>

        <ExportPanel brand={brand} onImport={studio.importBrand} onReset={studio.reset} />
      </aside>

      <main className="studio-stage">
        <div className="studio-toolbar" role="group" aria-label="Preview page">
          <span className="studio-toolbar__label">Page</span>
          {VIEWS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="studio-button studio-button--small"
              aria-pressed={view === option.id}
              onClick={() => setView(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="studio-toolbar" role="group" aria-label="Preview width">
          <span className="studio-toolbar__label">Preview</span>
          {PREVIEW_WIDTHS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="studio-button studio-button--small"
              aria-pressed={previewId === option.id}
              onClick={() => setPreviewId(option.id)}
            >
              {option.label}
              {option.width ? ` (${option.width}px)` : ''}
            </button>
          ))}
        </div>
        <div className="studio-frame-wrap">
          <div
            className="studio-frame"
            style={{ width: preview.width ? `${preview.width}px` : '100%' }}
          >
            {view === 'lobby' ? (
              <DemoPage brand={brand} menu={menu} auth="loggedOut" />
            ) : (
              <StyleGuidePage brand={brand} />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
