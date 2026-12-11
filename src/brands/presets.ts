import { parseLogoSvg } from '../utils/validateLogo.ts'
import { parseBrand } from '../utils/validateBrand.ts'
import { parseMenuFile } from '../menus/validate.ts'
import type { Brand } from './types.ts'

/**
 * Every brand is a folder named after its id (src/brands/1, src/brands/2, ...) with three files:
 *   brand.json  design tokens, header and footer variants
 *   menu.json   this brand's menus (header, footer columns); shared items come from src/menus
 *   logo.svg    the logo, drawn by the designer with its own colours
 * An optional overrides.css is loaded separately (see overrides.ts).
 * Folders are discovered automatically: to add a brand, add a folder. All names, colours and
 * logos are invented.
 */
const configs = import.meta.glob<unknown>('./*/brand.json', { eager: true, import: 'default' })
const menus = import.meta.glob<unknown>('./*/menu.json', { eager: true, import: 'default' })
const logos = import.meta.glob<string>('./*/logo.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
})

function folderOf(path: string): string {
  return path.split('/')[1]
}

function loadAll(): readonly Brand[] {
  const folders = new Set(
    [...Object.keys(configs), ...Object.keys(menus), ...Object.keys(logos)].map(folderOf),
  )

  const brands = [...folders].map((folder) => {
    const where = `src/brands/${folder}`
    const config = configs[`./${folder}/brand.json`]
    const menu = menus[`./${folder}/menu.json`]
    const logo = logos[`./${folder}/logo.svg`]
    if (config === undefined || menu === undefined || logo === undefined) {
      throw new Error(`${where} must contain brand.json, menu.json and logo.svg.`)
    }

    const parsedConfig = parseBrand(config)
    if (!parsedConfig.ok) throw new Error(`Invalid ${where}/brand.json: ${parsedConfig.error}`)
    if (parsedConfig.brand.id === 0 || String(parsedConfig.brand.id) !== folder) {
      throw new Error(
        `${where}/brand.json has id ${parsedConfig.brand.id}, so the folder must be named ${parsedConfig.brand.id || 'after its id'}.`,
      )
    }

    const parsedMenu = parseMenuFile(menu)
    if (!parsedMenu.ok) throw new Error(`Invalid ${where}/menu.json: ${parsedMenu.error}`)

    const parsedLogo = parseLogoSvg(logo, `logo${folder}-`)
    if (!parsedLogo.ok) throw new Error(`Invalid ${where}/logo.svg: ${parsedLogo.error}`)

    return { ...parsedConfig.brand, menu: parsedMenu.menu, logoSvg: parsedLogo.svg }
  })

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
