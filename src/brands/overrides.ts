// Brand overrides: the escape hatch for what design tokens cannot express.
//
// Every src/brands/<id>/overrides.css is loaded here, so adding one needs no other change.
// main.tsx imports this file LAST, after the tokens and the components, so these rules win.
//
// Rules for an overrides.css file:
// - Scope every selector with [data-brand='<id>'] so other brands are never affected.
// - If a rule is really a colour, font or radius, put it in brand.json instead.
// - Overrides are not part of brand.json, so Brand Studio does not export them.
import.meta.glob('./*/overrides.css', { eager: true })
