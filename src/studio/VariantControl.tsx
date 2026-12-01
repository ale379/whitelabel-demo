import { useId } from 'react'

export interface VariantOption<T extends string> {
  value: T
  label: string
  description: string
}

interface VariantControlProps<T extends string> {
  legend: string
  options: readonly VariantOption<T>[]
  value: T
  onChange: (value: T) => void
}

export function VariantControl<T extends string>({
  legend,
  options,
  value,
  onChange,
}: VariantControlProps<T>) {
  const name = useId()
  return (
    <fieldset className="studio-group">
      <legend>{legend}</legend>
      <div className="studio-options">
        {options.map((option) => (
          <label key={option.value} className="studio-option">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span className="studio-option__text">
              <span className="studio-option__title">{option.label}</span>
              <span className="studio-hint">{option.description}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
