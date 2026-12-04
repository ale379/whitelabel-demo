import type { ResolvedItem } from '../menus/resolve.ts'
import { MENU_LIMITS } from '../menus/types.ts'
import type { MenuItem, SlotId } from '../menus/types.ts'
import { ItemEditor } from './ItemEditor.tsx'

interface ItemListProps {
  /** Items placed in this slot, in order. */
  entries: readonly ResolvedItem[]
  /** Ids of shared items, to mark brand items that replace one. */
  sharedIds: ReadonlySet<string>
  /** True when editing the shared menu, where every item can be changed. */
  editingShared: boolean
  editingId: string | null
  onEdit: (id: string | null) => void
  onMove: (item: ResolvedItem, direction: -1 | 1) => void
  onHide: (item: ResolvedItem) => void
  onReplace: (item: ResolvedItem) => void
  onChangeItem: (id: string, change: (item: MenuItem) => MenuItem) => void
  onDelete: (id: string) => void
  onAdd: () => void
  nextOrderIn: (slot: SlotId) => number
}

function visibilityBadge(item: ResolvedItem): string | null {
  const { loggedOut, loggedIn } = item.visibility
  if (loggedOut && loggedIn) return null
  if (loggedOut) return 'Logged out only'
  if (loggedIn) return 'Logged in only'
  return 'Hidden from everyone'
}

export function ItemList({
  entries,
  sharedIds,
  editingShared,
  editingId,
  onEdit,
  onMove,
  onHide,
  onReplace,
  onChangeItem,
  onDelete,
  onAdd,
  nextOrderIn,
}: ItemListProps) {
  return (
    <div className="studio-group">
      <p className="studio-label">Items in this menu</p>
      {entries.length > MENU_LIMITS.perSlotAdvice ? (
        <p className="studio-hint">
          More than {MENU_LIMITS.perSlotAdvice} entries in one menu is hard to use on mobile.
        </p>
      ) : null}
      {entries.length === 0 ? <p className="studio-hint">Nothing here yet.</p> : null}
      <ul className="menu-list">
        {entries.map((item, index) => {
          const editable = editingShared || item.source === 'brand'
          const badges = [
            !editingShared && item.source === 'shared' ? 'Shared' : null,
            item.source === 'brand' && sharedIds.has(item.id) ? 'Replaces a shared item' : null,
            item.enabled ? null : 'Disabled',
            visibilityBadge(item),
            item.children.length > 0 ? `${item.children.length} in submenu` : null,
            item.image ? 'Image' : null,
          ].filter((badge): badge is string => badge !== null)
          const open = editingId === item.id && editable
          return (
            <li key={item.id} className="menu-row">
              <div className="menu-row__summary">
                <div className="menu-row__text">
                  <strong>{item.label || '(no name)'}</strong>
                  <span className="studio-hint">{item.href || "(no link, opens its submenu)"}</span>
                  {badges.length > 0 ? (
                    <span className="menu-row__badges">
                      {badges.map((badge) => (
                        <span key={badge} className="menu-badge">
                          {badge}
                        </span>
                      ))}
                    </span>
                  ) : null}
                </div>
                <div className="menu-row__actions">
                  {editable ? (
                    <>
                      <button
                        type="button"
                        className="studio-button studio-button--small"
                        aria-label={`Move ${item.label} up`}
                        disabled={index === 0}
                        onClick={() => onMove(item, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="studio-button studio-button--small"
                        aria-label={`Move ${item.label} down`}
                        disabled={index === entries.length - 1}
                        onClick={() => onMove(item, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="studio-button studio-button--small"
                        aria-expanded={open}
                        onClick={() => onEdit(open ? null : item.id)}
                      >
                        {open ? 'Close' : 'Edit'}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="studio-button studio-button--small"
                        onClick={() => onReplace(item)}
                      >
                        Replace
                      </button>
                      <button
                        type="button"
                        className="studio-button studio-button--small"
                        onClick={() => onHide(item)}
                      >
                        Hide here
                      </button>
                    </>
                  )}
                </div>
              </div>
              {open ? (
                <ItemEditor
                  item={item}
                  nextOrderIn={nextOrderIn}
                  onChange={(change) => onChangeItem(item.id, change)}
                  onDelete={() => onDelete(item.id)}
                />
              ) : null}
            </li>
          )
        })}
      </ul>
      <button type="button" className="studio-button studio-button--small" onClick={onAdd}>
        Add item to this menu
      </button>
    </div>
  )
}
