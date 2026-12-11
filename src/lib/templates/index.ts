import { createPage, type PageData, type TemplateRecord } from '../types'
import type { TemplateDef } from './helpers'
import { COLLECTION_YOULUNO } from './collection-youluno'

export type { TemplateDef } from './helpers'

/** Galeria enxuta e premium: somente modelos autorais de Thumbnail YouTube 16:9 */
export const BASE_TEMPLATES: TemplateDef[] = [...COLLECTION_YOULUNO]

export const TEMPLATES: TemplateDef[] = [...BASE_TEMPLATES]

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
