import { useId, useState } from 'react'
import { ALL_BRANDS } from '../brands/presets.ts'
import { itemsInSlot } from '../menus/resolve.ts'
import type { ResolvedItem } from '../menus/resolve.ts'
import { SLOT_IDS, SLOT_LABELS } from '../menus/types.ts'
import type { AuthState, SlotConfig, SlotId } from '../menus/types.ts'
import { ItemList } from './ItemList.tsx'
import { MenuExportPanel } from './MenuExportPanel.tsx'
import { MenuPreview } from './MenuPreview.tsx'
import { SlotSettingsPanel } from './SlotSettingsPanel.tsx'
import {
  makeItem,
  nextOrder,
  orderAfterMove,
  orderIn,
  setPlacement,
  toMenuItem,
  uniqueId,
  withItem,
  withoutItem,
} from './menuEdit.ts'
import { useMenuManager } from './useMenuManager.ts'
import '../studio/studio.css'
import './menu-manager.css'

const PREVIEW_WIDTHS = [
  { id: 'mobile', label: 'Mobile', width: 360 },
  { id: 'tablet', label: 'Tablet', width: 768 },
  { id: 'desktop', label: 'Desktop', width: null },
] as const

type PreviewWidthId = (typeof PREVIEW_WIDTHS)[number]['id']

const AUTH_OPTIONS: readonly { id: AuthState; label: string }[] = [
  { id: 'loggedOut', label: 'Logged out' },
  { id: 'loggedIn', label: 'Logged in' },
]

/**
 * The Menus tab. Pick a brand, choose where a menu appears (header or one of three footer
 * columns), and edit the items. Shared items appear in every brand unless the brand hides or
 * replaces them. The preview shows the real header and footer.
 */
export function MenuManagerPage() {
  const menus = useMenuManager()
  const { brand, current, listed, shared } = menus
  const brandFieldId = useId()
  const [slot, setSlot] = useState<SlotId>('header')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [auth, setAuth] = useState<AuthState>('loggedOut')
  const [previewId, setPreviewId] = useState<PreviewWidthId>('desktop')
  const preview = PREVIEW_WIDTHS.find((option) => option.id === previewId) ?? PREVIEW_WIDTHS[2]

  const forBrand = menus.target === 'brand'
  const entries = itemsInSlot(listed, slot)
  const sharedIds = new Set(shared.items.map((item) => item.id))
  // New items go after the last item this menu owns, so shared items placed late stay last.
  const owned = listed.items.filter((item) => !forBrand || item.source === 'brand')
  const nextOrderIn = (target: SlotId) => nextOrder(owned, target)

  const effective = listed.slots[slot]
  const sharedSlot = menus.resolved.slots[slot]
  const sharedOnly = { ...effective, ...shared.slots[slot] } as SlotConfig
  const brandSlot = current.slots[slot] ?? {}
  const overridden = {
    title: forBrand && brandSlot.title !== undefined,
    showTitle: forBrand && brandSlot.showTitle !== undefined,
  }

  const setSlotConfig = (patch: Partial<SlotConfig>) =>
    menus.edit((menu) => ({
      ...menu,
      slots: { ...menu.slots, [slot]: { ...menu.slots[slot], ...patch } },
    }))

  const useShared = (field: keyof SlotConfig) =>
    menus.edit((menu) => {
      const next = { ...menu.slots[slot] }
      delete next[field]
      return { ...menu, slots: { ...menu.slots, [slot]: next } }
    })

  const move = (item: ResolvedItem, direction: -1 | 1) => {
    const sorted = entries.map((entry) => ({ id: entry.id, order: orderIn(entry, slot) ?? 0 }))
    const order = orderAfterMove(sorted, item.id, direction)
    if (order === null) return
    menus.edit((menu) => withItem(menu, item.id, (found) => setPlacement(found, slot, true, order)))
  }

  const add = () => {
    const id = uniqueId('new-item', menus.allIds)
    const order = nextOrderIn(slot)
    menus.edit((menu) => ({ ...menu, items: [...menu.items, makeItem(id, slot, order)] }))
    setEditingId(id)
  }

  const replaceShared = (item: ResolvedItem) => {
    menus.edit((menu) => ({ ...menu, items: [...menu.items, toMenuItem(item)] }))
    setEditingId(item.id)
  }

  const hideShared = (item: ResolvedItem) =>
    menus.edit((menu) => ({ ...menu, hideShared: [...new Set([...menu.hideShared, item.id])] }))

  const showShared = (id: string) =>
    menus.edit((menu) => ({
      ...menu,
      hideShared: menu.hideShared.filter((hidden) => hidden !== id),
    }))

  const hiddenItems = shared.items.filter((item) => current.hideShared.includes(item.id))

  return (
    <div className="studio">
      <aside className="studio-panel" aria-label="Menu controls">
        <div className="studio-panel__scroll">
          <header className="studio-panel__header">
            <h1>Menus</h1>
            <p className="studio-hint">
              Choose what to edit, then set where each page appears and who sees it.
            </p>
          </header>

          <fieldset className="studio-group">
            <legend>Editing</legend>
            <label className="studio-check">
              <input
                type="radio"
                name="menu-target"
                checked={forBrand}
                onChange={() => {
                  menus.setTarget('brand')
                  setEditingId(null)
                }}
              />
              The menus of one brand
            </label>
            <label className="studio-check">
              <input
                type="radio"
                name="menu-target"
                checked={!forBrand}
                onChange={() => {
                  menus.setTarget('shared')
                  setEditingId(null)
                }}
              />
              Shared defaults (added to every brand)
            </label>
          </fieldset>

          <div className="studio-group">
            <label htmlFor={brandFieldId} className="studio-label">
              {forBrand ? 'Brand' : 'Preview with brand'}
            </label>
            <select
              id={brandFieldId}
              className="studio-text"
              value={menus.brandId}
              onChange={(event) => {
                menus.selectBrand(Number(event.target.value))
                setEditingId(null)
              }}
            >
              {ALL_BRANDS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name} (#{option.id})
                </option>
              ))}
            </select>
          </div>

          <div className="studio-group" role="group" aria-label="Menu to edit">
            <p className="studio-label">Menu</p>
            <div className="menu-slots">
              {SLOT_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  className="studio-button studio-button--small"
                  aria-pressed={slot === id}
                  onClick={() => {
                    setSlot(id)
                    setEditingId(null)
                  }}
                >
                  {SLOT_LABELS[id]}
                </button>
              ))}
            </div>
          </div>

          <SlotSettingsPanel
            effective={effective}
            sharedValue={forBrand ? sharedOnly : sharedSlot}
            forBrand={forBrand}
            overridden={overridden}
            onChange={setSlotConfig}
            onUseShared={useShared}
          />

          <ItemList
            entries={entries}
            sharedIds={sharedIds}
            editingShared={!forBrand}
            editingId={editingId}
            onEdit={setEditingId}
            onMove={move}
            onHide={hideShared}
            onReplace={replaceShared}
            onChangeItem={(id, change) => menus.edit((menu) => withItem(menu, id, change))}
            onDelete={(id) => {
              menus.edit((menu) => withoutItem(menu, id))
              setEditingId(null)
            }}
            onAdd={add}
            nextOrderIn={nextOrderIn}
          />

          {forBrand && hiddenItems.length > 0 ? (
            <div className="studio-group">
              <p className="studio-label">Shared items hidden for {brand.name}</p>
              <ul className="menu-list">
                {hiddenItems.map((item) => (
                  <li key={item.id} className="menu-row">
                    <div className="menu-row__summary">
                      <div className="menu-row__text">
                        <strong>{item.label}</strong>
                        <span className="studio-hint">
                          {item.href || '(no link, opens its submenu)'}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="studio-button studio-button--small"
                        onClick={() => showShared(item.id)}
                      >
                        Show again
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <MenuExportPanel
          target={menus.target}
          brandId={brand.id}
          menu={current}
          validationError={menus.validity.ok ? null : menus.validity.error}
          onImport={menus.replace}
          onReset={() => {
            menus.reset()
            setEditingId(null)
          }}
        />
      </aside>

      <main className="studio-stage">
        <div className="studio-toolbar" role="group" aria-label="Viewing as">
          <span className="studio-toolbar__label">Viewing as</span>
          {AUTH_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="studio-button studio-button--small"
              aria-pressed={auth === option.id}
              onClick={() => setAuth(option.id)}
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
            <MenuPreview brand={brand} menu={menus.resolved} auth={auth} />
          </div>
        </div>
      </main>
    </div>
  )
}
