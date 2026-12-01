import type { HTMLAttributes } from 'react'

export function Card({ className = '', children, ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <section className={`wl-card ${className}`.trim()} {...rest}>
      {children}
    </section>
  )
}
