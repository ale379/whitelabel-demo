import type { AuthState } from '../menus/types.ts'

export interface SiteRequest {
  /** The brand id from ?brand=. It may not match any brand. */
  brandId: number | null
  auth: AuthState
}

/**
 * Reads ?brand=<id> (and &user=in for a logged-in visitor) from the address. Returns null when
 * there is no brand parameter, so the normal app opens.
 */
export function siteRequestFromQuery(search: string): SiteRequest | null {
  const params = new URLSearchParams(search)
  const raw = params.get('brand')
  if (raw === null) return null
  const id = /^[1-9][0-9]{0,5}$/.test(raw.trim()) ? Number(raw.trim()) : null
  return { brandId: id, auth: params.get('user') === 'in' ? 'loggedIn' : 'loggedOut' }
}

/** The address of a brand's site. `base` is the app's base path ('/' locally, '/whitelabel-demo/' on Pages). */
export function brandSiteUrl(brandId: number, base: string = import.meta.env.BASE_URL): string {
  return `${base}?brand=${brandId}`
}
