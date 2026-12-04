/** Turns a menu asset path into a URL. Paths start with / and are served from public/. */
export function assetUrl(src: string): string {
  if (src.startsWith('/') && !src.startsWith('//')) {
    return `${import.meta.env.BASE_URL}${src.slice(1)}`
  }
  return src
}
