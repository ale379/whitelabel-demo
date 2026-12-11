import {
  COLOR_TOKENS,
  FONT_IDS,
  FOOTER_VARIANTS,
  HEADER_VARIANTS,
  MAX_RADIUS,
  RADIUS_GROUPS,
} from '../brands/types.ts'
import type {
  Brand,
  BrandConfig,
  Colors,
  FontId,
  FooterVariant,
  HeaderVariant,
  Radius,
} from '../brands/types.ts'
import { normalizeHex } from './contrast.ts'

export type ParseResult = { ok: true; brand: BrandConfig } | { ok: false; error: string }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Brand ids are whole numbers. Older files with a text id load as 0 (not assigned). */
function parseId(value: unknown): number {
  const id = typeof value === 'string' && /^\d+$/.test(value.trim()) ? Number(value) : value
  return typeof id === 'number' && Number.isSafeInteger(id) && id > 0 ? id : 0
}

function oneOf<T extends string>(options: readonly T[], value: unknown): T | null {
  return typeof value === 'string' && (options as readonly string[]).includes(value)
    ? (value as T)
    : null
}

/** Validates the content of a brand.json (imported file, localStorage) and returns clean tokens or a readable error. */
export function parseBrand(input: unknown): ParseResult {
  if (!isRecord(input)) return { ok: false, error: 'The file is not a brand object.' }

  const name = typeof input.name === 'string' ? input.name.trim() : ''
  if (name.length === 0 || name.length > 40) {
    return { ok: false, error: 'The brand needs a name of 1 to 40 characters.' }
  }

  if (!isRecord(input.colors)) return { ok: false, error: 'Missing "colors".' }
  const colors = {} as Colors
  for (const token of COLOR_TOKENS) {
    const raw = input.colors[token]
    const hex = typeof raw === 'string' ? normalizeHex(raw) : null
    if (!hex) return { ok: false, error: `Colour "${token}" is missing or not a valid hex value.` }
    colors[token] = hex
  }

  const fontId: FontId | null = oneOf(FONT_IDS, input.fontId)
  if (!fontId) return { ok: false, error: `"fontId" must be one of: ${FONT_IDS.join(', ')}.` }

  if (!isRecord(input.radius)) return { ok: false, error: 'Missing "radius".' }
  const radius = {} as Radius
  for (const group of RADIUS_GROUPS) {
    const raw = input.radius[group]
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || raw > MAX_RADIUS) {
      return { ok: false, error: `Radius "${group}" must be a number from 0 to ${MAX_RADIUS}.` }
    }
    radius[group] = Math.round(raw)
  }

  const headerVariant: HeaderVariant | null = oneOf(HEADER_VARIANTS, input.headerVariant)
  if (!headerVariant) {
    return { ok: false, error: `"headerVariant" must be one of: ${HEADER_VARIANTS.join(', ')}.` }
  }
  const footerVariant: FooterVariant | null = oneOf(FOOTER_VARIANTS, input.footerVariant)
  if (!footerVariant) {
    return { ok: false, error: `"footerVariant" must be one of: ${FOOTER_VARIANTS.join(', ')}.` }
  }

  return {
    ok: true,
    brand: {
      id: parseId(input.id),
      name,
      colors,
      fontId,
      radius,
      headerVariant,
      footerVariant,
    },
  }
}

/** The part of a brand that lives in brand.json: tokens only, without menu and logo. */
export function brandToConfig(brand: Brand): BrandConfig {
  return {
    id: brand.id,
    name: brand.name,
    colors: brand.colors,
    fontId: brand.fontId,
    radius: brand.radius,
    headerVariant: brand.headerVariant,
    footerVariant: brand.footerVariant,
  }
}
