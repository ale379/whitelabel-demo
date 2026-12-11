import axe from 'axe-core'
import { expect, vi } from 'vitest'

// axe probes canvas support; jsdom only logs a noisy "not implemented" message.
vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

// jsdom has no layout engine, so colour contrast cannot be measured here.
// Contrast is checked per colour pair by the app itself (src/utils/contrast.ts).
export async function expectNoA11yViolations(container: Element) {
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
  const summary = results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help}\n${violation.nodes.map((node) => `  ${node.html}`).join('\n')}`,
  )
  expect(summary, summary.join('\n')).toEqual([])
}
