import { useState } from 'react'
import { normalizeHex } from '../utils/contrast.ts'

interface HexFieldProps {
  id: string
  label: string
  value: string
  onChange: (hex: string) => void
}

/** A colour picker plus a hex text box. The text box keeps what you type until it is a valid colour. */
export function HexField({ id, label, value, onChange }: HexFieldProps) {
  const [draft, setDraft] = useState<string | null>(null)
  const invalid = draft !== null && normalizeHex(draft) === null

  return (
    <div className="studio-hex">
      <input
        type="color"
        className="studio-hex__picker"
        aria-label={`${label}, colour picker`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <input
        id={id}
        type="text"
        className="studio-hex__text"
        value={draft ?? value}
        maxLength={7}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={invalid || undefined}
        onChange={(event) => {
          const next = event.target.value
          setDraft(next)
          const hex = normalizeHex(next)
          if (hex) onChange(hex)
        }}
        onBlur={() => setDraft(null)}
      />
    </div>
  )
}
