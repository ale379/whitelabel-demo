import { useId } from 'react'
import { MAX_RADIUS, RADIUS_GROUPS, RADIUS_LABELS } from '../brands/types.ts'
import type { Radius, RadiusGroup } from '../brands/types.ts'

interface RadiusControlProps {
  radius: Radius
  onChange: (group: RadiusGroup, value: number) => void
  onChangeAll: (value: number) => void
}

const QUICK_PRESETS = [
  { label: 'Sharp', value: 0 },
  { label: 'Soft', value: 8 },
  { label: 'Round', value: 16 },
  { label: 'Pill', value: 32 },
] as const

function RadiusSlider({
  group,
  value,
  onChange,
}: {
  group: RadiusGroup
  value: number
  onChange: (group: RadiusGroup, value: number) => void
}) {
  const id = useId()
  return (
    <div className="studio-slider">
      <label htmlFor={id}>{RADIUS_LABELS[group]}</label>
      <input
        id={id}
        type="range"
        min={0}
        max={MAX_RADIUS}
        step={1}
        value={value}
        onChange={(event) => onChange(group, Number(event.target.value))}
      />
      <output htmlFor={id}>{value}px</output>
    </div>
  )
}

export function RadiusControl({ radius, onChange, onChangeAll }: RadiusControlProps) {
  return (
    <fieldset className="studio-group">
      <legend>Corner radius</legend>
      <div className="studio-quick" role="group" aria-label="Set all corners">
        {QUICK_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="studio-button studio-button--small"
            onClick={() => onChangeAll(preset.value)}
          >
            {preset.label} ({preset.value})
          </button>
        ))}
      </div>
      {RADIUS_GROUPS.map((group) => (
        <RadiusSlider key={group} group={group} value={radius[group]} onChange={onChange} />
      ))}
    </fieldset>
  )
}
