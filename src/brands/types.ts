export const COLOR_TOKENS = [
  'background',
  'text',
  'surface',
  'surfaceText',
  'primaryBackground',
  'primaryText',
  'secondaryBackground',
  'secondaryText',
  'accentBackground',
  'accentText',
] as const

export type ColorToken = (typeof COLOR_TOKENS)[number]
export type Colors = Record<ColorToken, string>

export const RADIUS_GROUPS = ['button', 'card', 'input', 'tile'] as const
export type RadiusGroup = (typeof RADIUS_GROUPS)[number]
export type Radius = Record<RadiusGroup, number>

export const FONT_IDS = [
  'inter',
  'nunito',
  'merriweather',
  'barlow-condensed',
  'space-grotesk',
] as const
export type FontId = (typeof FONT_IDS)[number]

export const HEADER_VARIANTS = ['classic', 'compact'] as const
export type HeaderVariant = (typeof HEADER_VARIANTS)[number]

export const FOOTER_VARIANTS = ['columns', 'minimal'] as const
export type FooterVariant = (typeof FOOTER_VARIANTS)[number]

/** The design tokens of a brand: the content of brand.json, and everything Brand Studio styles. */
export interface BrandConfig {
  /** Positive whole number, assigned in increasing order (1, 2, 3, ...). 0 means not assigned yet. */
  id: number
  name: string
  colors: Colors
  fontId: FontId
  radius: Radius
  headerVariant: HeaderVariant
  footerVariant: FooterVariant
}

/** Menu limits, enforced by parseMenu. */
export const MENU_MAX_ITEMS = 8
export const MENU_MAX_LABEL = 20
export const DEFAULT_MENU: readonly string[] = ['Home', 'Casino', 'Live casino', 'Promotions']

/**
 * One complete brand, as the components use it. On disk it is a folder, src/brands/<id>/:
 * brand.json (BrandConfig), menu.json (menu), logo.svg (logoSvg) and optional overrides.css.
 */
export interface Brand extends BrandConfig {
  /** Main navigation labels, in order. */
  menu: readonly string[]
  /** The validated logo markup, or null to show the generic mark with the brand name. */
  logoSvg: string | null
}

export interface ColorPair {
  id: string
  label: string
  description: string
  background: ColorToken
  text: ColorToken
}

/** Colour tokens are always edited and checked as background + text pairs. */
export const COLOR_PAIRS: readonly ColorPair[] = [
  {
    id: 'page',
    label: 'Page',
    description: 'The page and normal body text',
    background: 'background',
    text: 'text',
  },
  {
    id: 'surface',
    label: 'Surface',
    description: 'Cards, odds tiles, menus and panels on top of the page',
    background: 'surface',
    text: 'surfaceText',
  },
  {
    id: 'primary',
    label: 'Primary',
    description: 'Main buttons, active states, classic header',
    background: 'primaryBackground',
    text: 'primaryText',
  },
  {
    id: 'secondary',
    label: 'Secondary',
    description: 'Secondary buttons and the footer',
    background: 'secondaryBackground',
    text: 'secondaryText',
  },
  {
    id: 'accent',
    label: 'Accent',
    description: 'Badges, promotions and elements that need attention',
    background: 'accentBackground',
    text: 'accentText',
  },
]

export const RADIUS_LABELS: Record<RadiusGroup, string> = {
  button: 'Buttons',
  card: 'Cards',
  input: 'Inputs',
  tile: 'Odds tiles',
}

export const MAX_RADIUS = 48
