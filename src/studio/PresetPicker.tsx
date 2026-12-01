import { PRESETS } from '../brands/presets.ts'

interface PresetPickerProps {
  activeId: string
  onSelect: (id: string) => void
}

export function PresetPicker({ activeId, onSelect }: PresetPickerProps) {
  return (
    <fieldset className="studio-group">
      <legend>Start from a preset</legend>
      <p className="studio-hint">Choosing a preset replaces your current edits.</p>
      <div className="studio-presets">
        {PRESETS.map((preset) => (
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
    </fieldset>
  )
}
