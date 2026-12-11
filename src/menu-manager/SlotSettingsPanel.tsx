import { useId } from 'react'
import { MENU_LIMITS } from '../menus/types.ts'
import type { SlotConfig } from '../menus/types.ts'

interface SlotSettingsPanelProps {
  /** The values in force for this brand. */
  effective: SlotConfig
  /** The shared values, shown as the default when editing a brand. */
  sharedValue: SlotConfig
  /** True when editing a brand: fields can then be reset to the shared value. */
  forBrand: boolean
  overridden: { title: boolean; showTitle: boolean }
  onChange: (patch: Partial<SlotConfig>) => void
  onUseShared: (field: keyof SlotConfig) => void
}

/** Title of the selected menu and whether it is shown. */
export function SlotSettingsPanel({
  effective,
  sharedValue,
  forBrand,
  overridden,
  onChange,
  onUseShared,
}: SlotSettingsPanelProps) {
  const titleId = useId()
  return (
    <div className="studio-group">
      <label htmlFor={titleId} className="studio-label">
        Menu title
      </label>
      <input
        id={titleId}
        className="studio-text"
        value={effective.title}
        maxLength={MENU_LIMITS.title}
        aria-invalid={effective.title.trim() === ''}
        onChange={(event) => onChange({ title: event.target.value })}
      />
      <label className="studio-check">
        <input
          type="checkbox"
          checked={effective.showTitle}
          onChange={(event) => onChange({ showTitle: event.target.checked })}
        />
        Show the title (when hidden it is still the accessible name)
      </label>
      {forBrand && (overridden.title || overridden.showTitle) ? (
        <p className="studio-hint">
          Shared: &ldquo;{sharedValue.title}&rdquo;, title{' '}
          {sharedValue.showTitle ? 'shown' : 'hidden'}.{' '}
          {overridden.title ? (
            <button type="button" className="studio-link" onClick={() => onUseShared('title')}>
              Use the shared title
            </button>
          ) : null}{' '}
          {overridden.showTitle ? (
            <button type="button" className="studio-link" onClick={() => onUseShared('showTitle')}>
              Use the shared setting
            </button>
          ) : null}
        </p>
      ) : null}
    </div>
  )
}
