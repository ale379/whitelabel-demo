import { useEffect, useState } from 'react'
import { DEFAULT_BRANDS, findBrand } from '../brands/presets.ts'
import type {
  Brand,
  BrandConfig,
  ColorToken,
  FontId,
  FooterVariant,
  HeaderVariant,
  RadiusGroup,
} from '../brands/types.ts'
import { RADIUS_GROUPS } from '../brands/types.ts'
import { loadBrand, saveBrand } from '../utils/storage.ts'

/** Holds the brand being edited. It is saved to localStorage on every change. */
export function useBrandStudio() {
  const [initial] = useState<Brand>(() => loadBrand() ?? DEFAULT_BRANDS[0])
  const [brand, setBrand] = useState<Brand>(initial)
  const [basePresetId, setBasePresetId] = useState<number>(
    () => findBrand(initial.id)?.id ?? DEFAULT_BRANDS[0].id,
  )

  useEffect(() => {
    saveBrand(brand)
  }, [brand])

  const setId = (id: number) => setBrand((current) => ({ ...current, id }))

  const setName = (name: string) => setBrand((current) => ({ ...current, name }))

  const setColor = (token: ColorToken, value: string) =>
    setBrand((current) => ({ ...current, colors: { ...current.colors, [token]: value } }))

  const setFont = (fontId: FontId) => setBrand((current) => ({ ...current, fontId }))

  const setRadius = (group: RadiusGroup, value: number) =>
    setBrand((current) => ({ ...current, radius: { ...current.radius, [group]: value } }))

  const setAllRadius = (value: number) =>
    setBrand((current) => ({
      ...current,
      radius: Object.fromEntries(RADIUS_GROUPS.map((group) => [group, value])) as Brand['radius'],
    }))

  const setHeaderVariant = (headerVariant: HeaderVariant) =>
    setBrand((current) => ({ ...current, headerVariant }))

  const setFooterVariant = (footerVariant: FooterVariant) =>
    setBrand((current) => ({ ...current, footerVariant }))

  const applyPreset = (id: number) => {
    const preset = findBrand(id)
    if (!preset) return
    setBrand(preset)
    setBasePresetId(preset.id)
  }

  const reset = () => applyPreset(basePresetId)

  // brand.json holds tokens only, so an imported file keeps the current menu and logo.
  const importBrand = (imported: BrandConfig) =>
    setBrand((current) => ({ ...imported, menu: current.menu, logoSvg: current.logoSvg }))

  const setMenu = (menu: readonly string[]) => setBrand((current) => ({ ...current, menu }))

  return {
    brand,
    basePresetId,
    setId,
    setName,
    setColor,
    setFont,
    setRadius,
    setAllRadius,
    setHeaderVariant,
    setFooterVariant,
    applyPreset,
    reset,
    importBrand,
    setMenu,
  }
}
