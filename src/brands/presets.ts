import type { Brand } from './types.ts'

/**
 * Three fictional preset brands. Names, colours and logos are invented.
 * Rename freely, and make sure a name does not match a real brand.
 */
export const PRESETS: readonly Brand[] = [
  {
    id: 'solisbet',
    name: 'SolisBet',
    colors: {
      background: '#faf7ff',
      text: '#2a1b3d',
      surface: '#ffffff',
      surfaceText: '#2a1b3d',
      primaryBackground: '#6d28d9',
      primaryText: '#ffffff',
      secondaryBackground: '#ede4ff',
      secondaryText: '#3b1d6e',
      accentBackground: '#fb923c',
      accentText: '#2a1b3d',
    },
    fontId: 'nunito',
    radius: { button: 32, card: 32, input: 32, tile: 32 },
    headerVariant: 'classic',
    footerVariant: 'columns',
  },
  {
    id: 'nocturnebet',
    name: 'NocturneBet',
    colors: {
      background: '#0b1230',
      text: '#f5f7ff',
      surface: '#131d45',
      surfaceText: '#ffffff',
      primaryBackground: '#d6197a',
      primaryText: '#ffffff',
      secondaryBackground: '#ffffff',
      secondaryText: '#0b1230',
      accentBackground: '#5b7cff',
      accentText: '#0b1230',
    },
    fontId: 'space-grotesk',
    radius: { button: 16, card: 16, input: 16, tile: 16 },
    headerVariant: 'compact',
    footerVariant: 'minimal',
  },
  {
    id: 'greenbet',
    name: 'GreenBet',
    colors: {
      background: '#06050a',
      text: '#fcfdfc',
      surface: '#14141a',
      surfaceText: '#f7f7f7',
      primaryBackground: '#14141a',
      primaryText: '#ffffff',
      secondaryBackground: '#14141a',
      secondaryText: '#ffffff',
      accentBackground: '#5fcd30',
      accentText: '#0f2a1a',
    },
    fontId: 'barlow-condensed',
    radius: { button: 0, card: 0, input: 2, tile: 0 },
    headerVariant: 'classic',
    footerVariant: 'minimal',
  },
]

export function findPreset(id: string): Brand | undefined {
  return PRESETS.find((preset) => preset.id === id)
}
