import { describe, expect, it } from 'vitest'
import { ALL_BRANDS } from '../brands/presets.ts'
import { brandSiteUrl, siteRequestFromQuery } from './siteRequest.ts'

describe('siteRequestFromQuery', () => {
  it('reads the brand id and defaults to a logged-out visitor', () => {
    expect(siteRequestFromQuery('?brand=3')).toEqual({ brandId: 3, auth: 'loggedOut' })
  })

  it('reads the logged-in flag', () => {
    expect(siteRequestFromQuery('?brand=2&user=in')).toEqual({ brandId: 2, auth: 'loggedIn' })
    expect(siteRequestFromQuery('?brand=2&user=out')?.auth).toBe('loggedOut')
  })

  it('returns null without a brand parameter, so the app opens', () => {
    expect(siteRequestFromQuery('')).toBeNull()
    expect(siteRequestFromQuery('?user=in')).toBeNull()
  })

  it('keeps an invalid id as null so the page can say the brand was not found', () => {
    for (const bad of ['abc', '0', '-1', '1.5', '', '1e3', '9999999', '<script>']) {
      expect(siteRequestFromQuery(`?brand=${encodeURIComponent(bad)}`)?.brandId).toBeNull()
    }
  })
})

describe('brandSiteUrl', () => {
  it('builds the link with the base path', () => {
    expect(brandSiteUrl(4, '/')).toBe('/?brand=4')
    expect(brandSiteUrl(4, '/whitelabel-demo/')).toBe('/whitelabel-demo/?brand=4')
  })

  it('round-trips for every brand in the project', () => {
    for (const brand of ALL_BRANDS) {
      const query = brandSiteUrl(brand.id, '/').slice(1)
      expect(siteRequestFromQuery(query)?.brandId).toBe(brand.id)
    }
  })
})
