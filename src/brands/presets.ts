import { parseBrand } from '../utils/validateBrand.ts'
import type { Brand } from './types.ts'

/**
 * Every brand is a JSON file in ./data named after its id (1.json, 2.json, ...).
 * They are discovered automatically: to add a brand, drop a new file in that folder.
 * No other code change is needed. All names, colours and logos are invented.
 */
const modules = import.meta.glob<unknown>('./data/*.json', { eager: true, import: 'default' })

function loadAll(): readonly Brand[] {
  const brands = Object.entries(modules).map(([path, source]) => {
    const result = parseBrand(source)
    if (!result.ok) throw new Error(`Invalid brand file ${path}: ${result.error}`)
    const fileName = path.split('/').pop()
    if (result.brand.id === 0 || fileName !== `${result.brand.id}.json`) {
      throw new Error(`Brand file ${path} must be named after its id, for example ${result.brand.id || 5}.json.`)
    }
    return result.brand
  })
  const ids = new Set(brands.map((brand) => brand.id))
  if (ids.size !== brands.length) throw new Error('Two brand files share the same id.')
  return brands.sort((a, b) => a.id - b.id)
}

/** The full library, sorted by id. */
export const ALL_BRANDS: readonly Brand[] = loadAll()

/** The three brands offered as quick starting points in Brand Studio. */
export const DEFAULT_BRAND_IDS: readonly number[] = [1, 2, 3]

export const DEFAULT_BRANDS: readonly Brand[] = DEFAULT_BRAND_IDS.flatMap((id) => {
  const brand = ALL_BRANDS.find((candidate) => candidate.id === id)
  return brand ? [brand] : []
})

export function findBrand(id: number): Brand | undefined {
  return ALL_BRANDS.find((brand) => brand.id === id)
}
