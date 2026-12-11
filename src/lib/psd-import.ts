'use client'

import { readPsd, type Layer, type Color } from 'ag-psd'
import { createImageElement, createTextElement, uid, type AnyElement } from '@/lib/types'
import type { TemplateDef } from '@/lib/templates'
import { useEditorStore } from '@/store/editor-store'

function colorToHex(c?: Color): string {
  if (!c) return '#FFFFFF'
  if ('r' in c && 'g' in c && 'b' in c) {
    const r = Math.max(0, Math.min(255, Math.round(c.r)))
    const g = Math.max(0, Math.min(255, Math.round(c.g)))
    const b = Math.max(0, Math.min(255, Math.round(c.b)))
    return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`
  }
  return '#FFFFFF'
}

function mapFontFamily(raw?: string): string {
  if (!raw) return 'Montserrat'
  const lower = raw.toLowerCase()
  if (lower.includes('anton')) return 'Anton'
  if (lower.includes('bebas')) return 'Bebas Neue'
  if (lower.includes('impact')) return 'Impact'
  if (lower.includes('montserrat')) return 'Montserrat'
  if (lower.includes('poppins')) return 'Poppins'
  if (lower.includes('oswald')) return 'Oswald'
  if (lower.includes('inter')) return 'Inter'
  if (lower.includes('roboto')) return 'Roboto'
  if (lower.includes('bangers')) return 'Bangers'
  return raw.split('-')[0].trim() || 'Montserrat'
}

function walkLayers(
  layers: Layer[] | undefined,
  parentOpacity: number,
  out: AnyElement[],
) {
  if (!layers?.length) return
  for (const layer of layers) {
    if (layer.hidden) continue
    const layerOpacity = Math.max(0, Math.min(1, (layer.opacity ?? 1) * parentOpacity))
    if (layerOpacity <= 0.005) continue

    // Group / folder layer: walk children in order
    if (layer.children && layer.children.length > 0) {
      walkLayers(layer.children, layerOpacity, out)
      continue
    }

    const left = Math.round(layer.left ?? 0)
    const top = Math.round(layer.top ?? 0)
    const right = Math.round(layer.right ?? left)
    const bottom = Math.round(layer.bottom ?? top)
    const w = Math.max(1, right - left)
    const h = Math.max(1, bottom - top)

    // Editable Photoshop text layer
    if (layer.text && typeof layer.text.text === 'string' && layer.text.text.trim().length > 0) {
      const style = layer.text.style ?? layer.text.styleRuns?.[0]?.style
      const para = layer.text.paragraphStyle ?? layer.text.paragraphStyleRuns?.[0]?.style
      const rawFont = style?.font?.name
      const fontSize = Math.max(10, Math.round(style?.fontSize ?? Math.max(24, h * 0.65)))
      const isBold = Boolean(
        style?.fauxBold ||
          (rawFont && /bold|black|heavy|extra/i.test(rawFont)),
      )
      const isItalic = Boolean(
        style?.fauxItalic ||
          (rawFont && /italic|oblique/i.test(rawFont)),
      )
      const alignRaw = para?.justification
      const align: 'left' | 'center' | 'right' =
        alignRaw === 'center'
          ? 'center'
          : alignRaw === 'right'
            ? 'right'
            : 'left'

      out.push(
        createTextElement({
          name: layer.name || 'Texto PSD',
          text: layer.text.text.replace(/\r\n?/g, '\n'),
          x: left,
          y: top,
          width: Math.max(w + 24, fontSize * 2),
          height: Math.max(h + 12, Math.round(fontSize * 1.3)),
          fontSize,
          fontFamily: mapFontFamily(rawFont),
          bold: isBold,
          italic: isItalic,
          uppercase: Boolean(style?.fontCaps === 2),
          fill: colorToHex(style?.fillColor),
          align,
          opacity: layerOpacity,
        }),
      )
      continue
    }

    // Raster / Smart Object / Shape / Effect layer with rendered canvas
    if (layer.canvas && layer.canvas.width > 0 && layer.canvas.height > 0) {
      const dataUrl = layer.canvas.toDataURL('image/png')
      out.push(
        createImageElement(dataUrl, layer.canvas.width, layer.canvas.height, {
          name: layer.name || 'Camada PSD',
          x: left,
          y: top,
          width: layer.canvas.width,
          height: layer.canvas.height,
          radius: 0,
          opacity: layerOpacity,
        }),
      )
    }
  }
}

export async function parsePsdBuffer(buffer: ArrayBuffer, fileName = 'Modelo PSD'): Promise<TemplateDef> {
  const psd = readPsd(buffer, {
    useImageData: false,
    skipThumbnail: true,
  })

  const width = Math.max(100, Math.round(psd.width || 1280))
  const height = Math.max(100, Math.round(psd.height || 720))
  const elements: AnyElement[] = []

  walkLayers(psd.children, 1, elements)

  // Fallback to composite canvas if PSD has no individual layer bitmaps
  if (elements.length === 0 && psd.canvas && psd.canvas.width > 0 && psd.canvas.height > 0) {
    const dataUrl = psd.canvas.toDataURL('image/png')
    elements.push(
      createImageElement(dataUrl, psd.canvas.width, psd.canvas.height, {
        name: 'Imagem PSD',
        x: 0,
        y: 0,
        width,
        height,
        radius: 0,
      }),
    )
  }

  const cleanName = fileName.replace(/\.psd$/i, '').replace(/[-_]+/g, ' ').trim() || 'Modelo PSD'
  return {
    slug: `psd:${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
    name: cleanName,
    category: 'youtube',
    width,
    height,
    accent: '#EF4444',
    pages: [
      {
        id: uid(),
        background: { type: 'solid', color: '#09090B' },
        elements,
      },
    ],
  }
}

export async function importPsdFile(file: File): Promise<{ template: TemplateDef; layerCount: number }> {
  const buffer = await file.arrayBuffer()
  const template = await parsePsdBuffer(buffer, file.name)
  return { template, layerCount: template.pages[0]?.elements.length ?? 0 }
}

export async function importPsdFromUrl(url: string, title?: string): Promise<{ template: TemplateDef; layerCount: number }> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Não foi possível baixar o PSD (${res.status})`)
  const buffer = await res.arrayBuffer()
  const fallbackName = url.split('/').pop()?.split('?')[0] || 'Modelo PSD'
  const template = await parsePsdBuffer(buffer, title || decodeURIComponent(fallbackName))
  return { template, layerCount: template.pages[0]?.elements.length ?? 0 }
}

export function applyPsdTemplateToEditor(template: TemplateDef) {
  const store = useEditorStore.getState()
  store.applyTemplate(template)
  store.setDesignName(template.name)
}
