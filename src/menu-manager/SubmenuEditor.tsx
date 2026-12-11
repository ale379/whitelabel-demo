import { useId } from 'react'
import { MENU_LIMITS } from '../menus/types.ts'
import type { SubLink } from '../menus/types.ts'
import { makeSubLink, moveChild, uniqueId } from './menuEdit.ts'

interface SubmenuEditorProps {
  entries: readonly SubLink[]
  onChange: (children: SubLink[]) => void
}

/** The entries of one submenu: name, link, flags and order. Submenus go one level deep. */
export function SubmenuEditor({ entries, onChange }: SubmenuEditorProps) {
  const baseId = useId()
  const sorted = entries.toSorted((a, b) => a.order - b.order)

  const patch = (id: string, change: Partial<SubLink>) =>
    onChange(sorted.map((child) => (child.id === id ? { ...child, ...change } : child)))

  const add = () => {
    const id = uniqueId('entry', new Set(sorted.map((child) => child.id)))
    const order = sorted.length === 0 ? 10 : sorted[sorted.length - 1].order + 10
    onChange([...sorted, makeSubLink(id, order)])
  }

  return (
    <fieldset className="studio-group">
      <legend>Submenu</legend>
      {sorted.length === 0 ? (
        <p className="studio-hint">No submenu. Add entries to open a dropdown under this item.</p>
      ) : null}
      <ul className="menu-sub">
        {sorted.map((child, index) => (
          <li key={child.id} className="menu-sub__row">
            <div className="menu-sub__fields">
              <label className="menu-sub__field" htmlFor={`${baseId}-${child.id}-label`}>
                <span className="studio-label">Page text</span>
              </label>
              <label className="menu-sub__field" htmlFor={`${baseId}-${child.id}-href`}>
                <span className="studio-label">Page link</span>
              </label>
              <input
                id={`${baseId}-${child.id}-label`}
                className="studio-text"
                value={child.label}
                maxLength={MENU_LIMITS.label}
                placeholder="e.g. Slots"
                onChange={(event) => patch(child.id, { label: event.target.value })}
              />
              <input
                id={`${baseId}-${child.id}-href`}
                className="studio-text"
                value={child.href}
                maxLength={MENU_LIMITS.href}
                placeholder="/casino/slots"
                onChange={(event) => patch(child.id, { href: event.target.value })}
              />
            </div>
            <div className="menu-sub__flags">
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={child.newTab}
                  onChange={(event) => patch(child.id, { newTab: event.target.checked })}
                />
                New tab
              </label>
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={child.enabled}
                  onChange={(event) => patch(child.id, { enabled: event.target.checked })}
                />
                Enabled
              </label>
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={child.visibility.loggedOut}
                  onChange={(event) =>
                    patch(child.id, {
                      visibility: { ...child.visibility, loggedOut: event.target.checked },
                    })
                  }
                />
                Logged out
              </label>
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={child.visibility.loggedIn}
                  onChange={(event) =>
                    patch(child.id, {
                      visibility: { ...child.visibility, loggedIn: event.target.checked },
                    })
                  }
                />
                Logged in
              </label>
            </div>
            <div className="menu-sub__buttons">
              <button
                type="button"
                className="studio-button studio-button--small"
                aria-label={`Move ${child.label || 'entry'} up`}
                disabled={index === 0}
                onClick={() => onChange(moveChild(sorted, child.id, -1))}
              >
                ↑
              </button>
              <button
                type="button"
                className="studio-button studio-button--small"
                aria-label={`Move ${child.label || 'entry'} down`}
                disabled={index === sorted.length - 1}
                onClick={() => onChange(moveChild(sorted, child.id, 1))}
              >
                ↓
              </button>
              <button
                type="button"
                className="studio-button studio-button--small"
                aria-label={`Remove ${child.label || 'entry'}`}
                onClick={() => onChange(sorted.filter((other) => other.id !== child.id))}
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="studio-button studio-button--small"
        disabled={sorted.length >= MENU_LIMITS.children}
        onClick={add}
      >
        Add submenu entry
      </button>
    </fieldset>
  )
}
