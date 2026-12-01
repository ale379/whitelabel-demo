import { useId } from 'react'
import type { ColorPair, Colors, ColorToken } from '../brands/types.ts'
import { HexField } from './HexField.tsx'
import { pairContrast } from './pairContrast.ts'

interface ColorPairControlProps {
  pair: ColorPair
  colors: Colors
  onChange: (token: ColorToken, value: string) => void
}

export function ColorPairControl({ pair, colors, onChange }: ColorPairControlProps) {
  const backgroundId = useId()
  const textId = useId()
  const result = pairContrast(colors, pair)

  return (
    <fieldset className="studio-pair">
      <legend>{pair.label}</legend>
      <p className="studio-hint">{pair.description}</p>

      <div className="studio-pair__row">
        <div
          className="studio-pair__sample"
          style={{ background: colors[pair.background], color: colors[pair.text] }}
          aria-hidden="true"
        >
          Aa
        </div>
        <div className="studio-pair__fields">
          <label htmlFor={backgroundId}>Background</label>
          <HexField
            id={backgroundId}
            label={`${pair.label} background`}
            value={colors[pair.background]}
            onChange={(value) => onChange(pair.background, value)}
          />
          <label htmlFor={textId}>Text</label>
          <HexField
            id={textId}
            label={`${pair.label} text`}
            value={colors[pair.text]}
            onChange={(value) => onChange(pair.text, value)}
          />
        </div>
      </div>

      {result && (
        <p className={`studio-contrast studio-contrast--${result.level}`}>
          <span className="studio-contrast__badge">
            {result.level === 'fail' ? '✗ Fails AA' : `✓ ${result.level}`}
          </span>
          Contrast {result.ratio.toFixed(1)}:1
        </p>
      )}
    </fieldset>
  )
}
