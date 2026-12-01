import { useId } from 'react'
import { FONT_OPTIONS } from '../brands/fonts.ts'
import type { FontId } from '../brands/types.ts'

interface FontControlProps {
  value: FontId
  onChange: (id: FontId) => void
}

export function FontControl({ value, onChange }: FontControlProps) {
  const name = useId()
  return (
    <fieldset className="studio-group">
      <legend>Font</legend>
      <div className="studio-options">
        {FONT_OPTIONS.map((font) => (
          <label key={font.id} className="studio-option">
            <input
              type="radio"
              name={name}
              value={font.id}
              checked={value === font.id}
              onChange={() => onChange(font.id)}
            />
            <span className="studio-option__text">
              <span className="studio-option__title" style={{ fontFamily: font.family }}>
                {font.label}
              </span>
              <span className="studio-hint">{font.description}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
