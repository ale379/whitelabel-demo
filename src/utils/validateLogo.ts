export type LogoResult = { ok: true; svg: string } | { ok: false; error: string }

const MAX_LOGO_CHARS = 40_000

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Logos are inlined into the page, so one logo's ids must not clash with another's (a gradient
 * called "a" in two brands would otherwise resolve to the first one on the All brands page).
 */
function prefixIds(svg: string, prefix: string): string {
  const ids = [...svg.matchAll(/\sid=(["'])(.+?)\1/g)].map((match) => match[2])
  return ids.reduce((markup, id) => {
    const escaped = escapeRegExp(id)
    return markup
      .replace(new RegExp(`(\\sid=["'])${escaped}(["'])`, 'g'), `$1${prefix}${id}$2`)
      .replace(new RegExp(`url\\((["']?)#${escaped}\\1\\)`, 'g'), `url($1#${prefix}${id}$1)`)
      .replace(new RegExp(`(href=["'])#${escaped}(["'])`, 'g'), `$1#${prefix}${id}$2`)
  }, svg)
}

/** True when the first <svg> is only closed by the last </svg> (nested svg elements are fine, siblings are not). */
function isSingleRoot(svg: string): boolean {
  let depth = 0
  for (const match of svg.matchAll(/<(\/?)svg[\s>/]/gi)) {
    depth += match[1] ? -1 : 1
    if (depth === 0 && match.index + match[0].length < svg.lastIndexOf('</svg>') + 1) return false
    if (depth < 0) return false
  }
  return depth === 0
}

/**
 * Checks the markup of a logo.svg before it is inlined. Logos come from the repo (never from
 * visitors), so this is a guard against mistakes, not an attack filter: it rejects what would
 * break the page or leak into other brands. Designers keep their own colours, nothing is rewritten
 * except ids (see prefixIds), and only when idPrefix is given.
 */
export function parseLogoSvg(source: unknown, idPrefix?: string): LogoResult {
  if (typeof source !== 'string') return { ok: false, error: 'The logo is not a text file.' }
  const svg = source
    .replace(/^\uFEFF/, '')
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim()

  if (svg.length > MAX_LOGO_CHARS) return { ok: false, error: 'The logo file is too large.' }
  if (!/^<svg[\s>]/i.test(svg) || !/<\/svg>$/i.test(svg)) {
    return { ok: false, error: 'The logo must be a single <svg> element.' }
  }
  if (!isSingleRoot(svg)) return { ok: false, error: 'The logo must be a single <svg> element.' }
  const openingTag = svg.slice(0, svg.indexOf('>') + 1)
  if (!/\sviewBox=/.test(openingTag)) {
    return { ok: false, error: 'The <svg> needs a viewBox so the logo can scale.' }
  }
  if (/<\s*style[\s>]/i.test(svg)) {
    return {
      ok: false,
      error:
        'The logo uses a <style> block, whose class names would affect other brands. Export it with inline attributes.',
    }
  }
  if (
    /<\s*(script|foreignObject|iframe|object|embed|image)[\s>/]/i.test(svg) ||
    /\son\w+\s*=/i.test(svg) ||
    /javascript:/i.test(svg)
  ) {
    return { ok: false, error: 'The logo contains scripts, embedded content or event handlers.' }
  }
  if (/href\s*=\s*["'](?!#)/i.test(svg)) {
    return { ok: false, error: 'The logo links to something outside itself.' }
  }
  return { ok: true, svg: idPrefix ? prefixIds(svg, idPrefix) : svg }
}
