import { useId } from 'react'
import { MENU_MAX_ITEMS, MENU_MAX_LABEL } from '../brands/types.ts'

interface MenuControlProps {
  items: readonly string[]
  onChange: (items: readonly string[]) => void
}

/** Edits the main navigation: rename, reorder, add and remove items. */
export function MenuControl({ items, onChange }: MenuControlProps) {
  const baseId = useId()

  const rename = (index: number, label: string) =>
    onChange(items.map((item, position) => (position === index ? label : item)))

  const remove = (index: number) => onChange(items.filter((_, position) => position !== index))

  const move = (index: number, offset: -1 | 1) => {
    const target = index + offset
    if (target < 0 || target >= items.length) return
    const next = [...items]
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }

  return (
    <fieldset className="studio-group">
      <legend>Menu</legend>
      <p className="studio-hint">
        Main navigation, up to {MENU_MAX_ITEMS} items. It is saved as <code>menu.json</code>.
      </p>
      <ul className="studio-menu">
        {items.map((item, index) => (
          <li key={index} className="studio-menu__row">
            <label htmlFor={`${baseId}-${index}`} className="studio-visually-hidden">
              Menu item {index + 1}
            </label>
            <input
              id={`${baseId}-${index}`}
              type="text"
              className="studio-text"
              value={item}
              maxLength={MENU_MAX_LABEL}
              onChange={(event) => rename(index, event.target.value)}
            />
            <button
              type="button"
              className="studio-button studio-button--small"
              aria-label={`Move ${item || `item ${index + 1}`} up`}
              disabled={index === 0}
              onClick={() => move(index, -1)}
            >
              ↑
            </button>
            <button
              type="button"
              className="studio-button studio-button--small"
              aria-label={`Move ${item || `item ${index + 1}`} down`}
              disabled={index === items.length - 1}
              onClick={() => move(index, 1)}
            >
              ↓
            </button>
            <button
              type="button"
              className="studio-button studio-button--small"
              aria-label={`Remove ${item || `item ${index + 1}`}`}
              disabled={items.length === 1}
              onClick={() => remove(index)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="studio-button studio-button--small"
        disabled={items.length >= MENU_MAX_ITEMS}
        onClick={() => onChange([...items, ''])}
      >
        Add item
      </button>
    </fieldset>
  )
}
