// ─────────────────────────────────────────────────────────────
// Canvix built-in template library (seeded into DB + used client-side)
//
// v0.8: 110 templates, organised as collections so the library can
// keep growing without monster files:
//   · collection-v07        — the original 60 (starters + premium)
//   · collection-v08-*      — 50 new premium-grade originals across
//                             every category, styled after what's
//                             trending on the big template platforms
//                             (original designs — nothing is copied)
//
// Every template is free forever. The "premium" badge is a quality
// label, never a paywall.
// ─────────────────────────────────────────────────────────────

import { createPage, type PageData, type TemplateRecord } from '../types'
import type { TemplateDef } from './helpers'
import { COLLECTION_V07 } from './collection-v07'
import { COLLECTION_V08_THUMBNAILS } from './collection-v08-thumbnails'
import { templateVariants } from './variants'

export type { TemplateDef } from './helpers'

const isYoutube16x9 = (t: TemplateDef) =>
  t.category === 'thumbnail' && Math.abs(t.width / t.height - 16 / 9) < 0.02

/** Somente templates 16:9 focados em YouTube e Thumbnails */
export const BASE_TEMPLATES: TemplateDef[] = [
  ...COLLECTION_V08_THUMBNAILS.filter(isYoutube16x9),
  ...COLLECTION_V07.filter(isYoutube16x9),
]

/**
 * The full library: 122 originals + 244 computed variants (Aurora
 * colourways + Ink typography swaps — see variants.ts) = 366 designs.
 * Variants are derived at module load, so the shipped bytes stay at
 * the originals' size; the DB seed materialises the same list.
 */
export const TEMPLATES: TemplateDef[] = [...BASE_TEMPLATES, ...templateVariants(BASE_TEMPLATES)]

export function templatesAsRecords(): TemplateRecord[] {
  return TEMPLATES.map((t) => ({
    id: t.slug,
    slug: t.slug,
    name: t.name,
    category: t.category,
    width: t.width,
    height: t.height,
    accent: t.accent,
    pages: t.pages,
    ...(t.fields ? { fields: t.fields } : {}),
  }))
}

export function blankPage(): PageData {
  return createPage()
}
