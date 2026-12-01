import { ALL_BRANDS, DEFAULT_BRANDS } from '../brands/presets.ts'

interface PresetPickerProps {
  activeId: number
  onSelect: (id: number) => void
  onBrowse: () => void
}

export function PresetPicker({ activeId, onSelect, onBrowse }: PresetPickerProps) {
  return (
    <fieldset className="studio-group">
      <legend>Start from a default</legend>
      <p className="studio-hint">Choosing a preset replaces your current edits.</p>
      <div className="studio-presets">
        {DEFAULT_BRANDS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="studio-preset"
            aria-pressed={activeId === preset.id}
            onClick={() => onSelect(preset.id)}
          >
            <span className="studio-preset__swatches" aria-hidden="true">
              <span style={{ background: preset.colors.background }} />
              <span style={{ background: preset.colors.primaryBackground }} />
              <span style={{ background: preset.colors.accentBackground }} />
            </span>
            {preset.name}
          </button>
        ))}
      </div>
      <button type="button" className="studio-link" onClick={onBrowse}>
        Browse all {ALL_BRANDS.length} brands
      </button>
    </fieldset>
  )
}
