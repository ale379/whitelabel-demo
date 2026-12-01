import type { ColorPair, Colors } from '../brands/types.ts'
import { contrastLevel, contrastRatio } from '../utils/contrast.ts'

/** Contrast of a pair's text colour on its background colour, or null if a colour is invalid. */
export function pairContrast(colors: Colors, pair: ColorPair) {
  const ratio = contrastRatio(colors[pair.text], colors[pair.background])
  return ratio === null ? null : { ratio, level: contrastLevel(ratio) }
}
