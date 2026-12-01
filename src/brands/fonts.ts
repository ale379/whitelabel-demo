import type { FontId } from './types.ts'

export interface FontOption {
  id: FontId
  label: string
  description: string
  family: string
}

/** The five self-hosted fonts a brand can choose from (see fontsources.ts). */
export const FONT_OPTIONS: readonly FontOption[] = [
  {
    id: 'inter',
    label: 'Inter',
    description: 'Neutral sans-serif',
    family: "'Inter', system-ui, sans-serif",
  },
  {
    id: 'nunito',
    label: 'Nunito',
    description: 'Friendly and rounded',
    family: "'Nunito', system-ui, sans-serif",
  },
  {
    id: 'merriweather',
    label: 'Merriweather',
    description: 'Classic serif',
    family: "'Merriweather', Georgia, serif",
  },
  {
    id: 'barlow-condensed',
    label: 'Barlow Condensed',
    description: 'Compact and sporty',
    family: "'Barlow Condensed', 'Arial Narrow', sans-serif",
  },
  {
    id: 'space-grotesk',
    label: 'Space Grotesk',
    description: 'Modern and technical',
    family: "'Space Grotesk', system-ui, sans-serif",
  },
]

export function fontFamily(id: FontId): string {
  return (FONT_OPTIONS.find((font) => font.id === id) ?? FONT_OPTIONS[0]).family
}
