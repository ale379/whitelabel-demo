import type { CSSProperties } from 'react'
import { fontFamily } from '../brands/fonts.ts'
import { COLOR_TOKENS, RADIUS_GROUPS } from '../brands/types.ts'
import type { Brand } from '../brands/types.ts'

function kebab(name: string): string {
  return name.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)
}

/** Maps a brand to its CSS custom properties, e.g. primaryBackground -> --color-primary-background. */
export function brandToVariables(brand: Brand): Record<string, string> {
  const variables: Record<string, string> = {}
  for (const token of COLOR_TOKENS) {
    variables[`--color-${kebab(token)}`] = brand.colors[token]
  }
  variables['--font-family'] = fontFamily(brand.fontId)
  for (const group of RADIUS_GROUPS) {
    variables[`--radius-${group}`] = `${brand.radius[group]}px`
  }
  return variables
}

/** The same variables as an inline style object, ready to put on a themed container. */
export function brandToStyle(brand: Brand): CSSProperties {
  return brandToVariables(brand) as CSSProperties
}
