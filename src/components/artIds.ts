export const ART_IDS = [
  'wolf',
  'pig',
  'pyramid',
  'gems',
  'dog',
  'helmet',
  'snowflake',
  'fruit',
  'stag',
  'eagle',
  'car',
  'apple',
  'skull',
  'cards',
  'roulette',
  'crown',
  'chips',
  'rocket',
  'bomb',
  'plinko',
  'star',
  'dice',
  'coin',
] as const
export type ArtId = (typeof ART_IDS)[number]

export function isArtId(value: string): value is ArtId {
  return (ART_IDS as readonly string[]).includes(value)
}
