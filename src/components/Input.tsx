import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function Input({ label, className = '', ...rest }: InputProps) {
  const id = useId()
  return (
    <div className="wl-field">
      <label htmlFor={id} className="wl-field__label">
        {label}
      </label>
      <input id={id} className={`wl-input ${className}`.trim()} {...rest} />
    </div>
  )
}
