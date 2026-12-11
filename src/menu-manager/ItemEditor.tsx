import { useId, useState } from 'react'
import { MENU_LIMITS, SLOT_IDS, SLOT_LABELS } from '../menus/types.ts'
import type { MenuItem, SlotId } from '../menus/types.ts'
import { setPlacement } from './menuEdit.ts'
import { SubmenuEditor } from './SubmenuEditor.tsx'

interface ItemEditorProps {
  item: MenuItem
  /** Position for an item newly added to a slot: after the last one there. */
  nextOrderIn: (slot: SlotId) => number
  onChange: (change: (item: MenuItem) => MenuItem) => void
  onDelete: () => void
}

/** Every field of a menu item: text, link, where it appears, who sees it, icon, image, submenu. */
export function ItemEditor({ item, nextOrderIn, onChange, onDelete }: ItemEditorProps) {
  const baseId = useId()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const patch = (change: Partial<MenuItem>) => onChange((current) => ({ ...current, ...change }))

  const imageSrc = item.image?.src ?? ''
  const imageAlt = item.image?.alt ?? ''
  const setImage = (src: string, alt: string) =>
    patch({ image: src === '' && alt === '' ? null : { src, alt } })

  return (
    <div className="menu-editor">
      <div className="studio-group">
        <label htmlFor={`${baseId}-label`} className="studio-label">
          Page name
        </label>
        <input
          id={`${baseId}-label`}
          className="studio-text"
          value={item.label}
          maxLength={MENU_LIMITS.label}
          onChange={(event) => patch({ label: event.target.value })}
        />
      </div>

      <div className="studio-group">
        <label htmlFor={`${baseId}-href`} className="studio-label">
          Page link
        </label>
        <input
          id={`${baseId}-href`}
          className="studio-text"
          value={item.href}
          maxLength={MENU_LIMITS.href}
          placeholder="/casino"
          onChange={(event) => patch({ href: event.target.value })}
        />
        <p className="studio-hint">
          A page path (/casino), an anchor (#top) or an https:// link. It can be blank when the item
          has a submenu.
        </p>
        <label className="studio-check">
          <input
            type="checkbox"
            checked={item.newTab}
            onChange={(event) => patch({ newTab: event.target.checked })}
          />
          Open in a new tab
        </label>
        <label className="studio-check">
          <input
            type="checkbox"
            checked={item.enabled}
            onChange={(event) => patch({ enabled: event.target.checked })}
          />
          Enabled (untick to keep it without showing it)
        </label>
      </div>

      <fieldset className="studio-group">
        <legend>Appears in</legend>
        {SLOT_IDS.map((slot) => (
          <label key={slot} className="studio-check">
            <input
              type="checkbox"
              checked={item.placements.some((placement) => placement.slot === slot)}
              onChange={(event) =>
                onChange((current) =>
                  setPlacement(current, slot, event.target.checked, nextOrderIn(slot)),
                )
              }
            />
            {SLOT_LABELS[slot]}
          </label>
        ))}
        {item.placements.length === 0 ? (
          <p className="studio-hint">Not placed anywhere, so it is not shown.</p>
        ) : null}
      </fieldset>

      <fieldset className="studio-group">
        <legend>Shown to</legend>
        <label className="studio-check">
          <input
            type="checkbox"
            checked={item.visibility.loggedOut}
            onChange={(event) =>
              patch({ visibility: { ...item.visibility, loggedOut: event.target.checked } })
            }
          />
          Logged out visitors
        </label>
        <label className="studio-check">
          <input
            type="checkbox"
            checked={item.visibility.loggedIn}
            onChange={(event) =>
              patch({ visibility: { ...item.visibility, loggedIn: event.target.checked } })
            }
          />
          Logged in visitors
        </label>
      </fieldset>

      <div className="studio-group">
        <label htmlFor={`${baseId}-icon`} className="studio-label">
          Icon (optional)
        </label>
        <input
          id={`${baseId}-icon`}
          className="studio-text"
          value={item.icon ?? ''}
          placeholder="/menu-assets/icon-star.svg"
          onChange={(event) =>
            patch({ icon: event.target.value === '' ? null : event.target.value })
          }
        />
        <p className="studio-hint">
          A path to a file in <code>public/</code> or an https:// link. It keeps its own colours.
        </p>
      </div>

      <fieldset className="studio-group">
        <legend>Image instead of the text (optional)</legend>
        <label htmlFor={`${baseId}-image`} className="studio-hint">
          Image path
        </label>
        <input
          id={`${baseId}-image`}
          className="studio-text"
          value={imageSrc}
          placeholder="/menu-assets/jackpots-wordmark.svg"
          onChange={(event) => setImage(event.target.value, imageAlt)}
        />
        <label htmlFor={`${baseId}-alt`} className="studio-hint">
          Alt text (required with an image, it is the name of the link)
        </label>
        <input
          id={`${baseId}-alt`}
          className="studio-text"
          value={imageAlt}
          maxLength={MENU_LIMITS.alt}
          aria-invalid={imageSrc !== '' && imageAlt.trim() === ''}
          onChange={(event) => setImage(imageSrc, event.target.value)}
        />
      </fieldset>

      <SubmenuEditor entries={item.children} onChange={(children) => patch({ children })} />

      <div className="menu-editor__danger">
        {confirmDelete ? (
          <>
            <span className="studio-hint">Delete &ldquo;{item.label || item.id}&rdquo;?</span>
            <button type="button" className="studio-button studio-button--small" onClick={onDelete}>
              Yes, delete
            </button>
            <button
              type="button"
              className="studio-button studio-button--small"
              onClick={() => setConfirmDelete(false)}
            >
              Keep
            </button>
          </>
        ) : (
          <button
            type="button"
            className="studio-button studio-button--small"
            onClick={() => setConfirmDelete(true)}
          >
            Delete item
          </button>
        )}
      </div>
    </div>
  )
}
