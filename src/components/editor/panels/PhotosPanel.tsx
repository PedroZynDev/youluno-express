'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Plus, ImageDown, Loader2, Camera, Globe } from 'lucide-react'
import { PanelShell } from './panel-shell'
import { addImageFromSrc, addStockPhoto } from '../add-element'
import { cn } from '@/lib/utils'
import { toast } from '@/hooks/use-toast'

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

interface StockPhoto {
  file: string
  cat: string
  tags: string[]
}

interface StockPhotoTile {
  id: string
  provider: string
  width: number
  height: number
  preview: string
  download: string
  alternates: string[]
  credit: { provider: string; author: string; license: string; url: string }
}

const CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'nature', label: 'Natureza' },
  { id: 'business', label: 'Negócios' },
  { id: 'people', label: 'Pessoas' },
  { id: 'food', label: 'Gastronomia' },
  { id: 'travel', label: 'Viagem' },
  { id: 'texture', label: 'Texturas' },
  { id: 'abstract', label: 'Abstrato' },
]

const TAGS: Record<string, string[]> = {
  nature: ['natureza', 'mountain', 'montanha', 'landscape', 'paisagem', 'forest', 'floresta', 'lake', 'lago', 'sunset', 'outdoor', 'green', 'verde'],
  business: ['negocios', 'office', 'escritorio', 'work', 'trabalho', 'laptop', 'notebook', 'desk', 'mesa', 'startup', 'meeting', 'reuniao', 'coffee', 'cafe', 'minimal'],
  people: ['pessoas', 'team', 'equipe', 'portrait', 'retrato', 'collaboration', 'creative', 'criativo', 'lifestyle'],
  food: ['comida', 'gastronomia', 'flat lay', 'healthy', 'saudavel', 'fresh', 'colorful', 'vegetables', 'meal'],
  travel: ['viagem', 'beach', 'praia', 'ocean', 'mar', 'tropical', 'palm', 'summer', 'verao', 'vacation', 'ferias', 'sunset'],
  texture: ['textura', 'paper', 'papel', 'macro', 'pastel', 'tactile', 'material', 'background', 'fundo'],
  abstract: ['abstrato', 'gradient', 'gradiente', 'color', 'cor', 'modern', 'moderno', 'wallpaper', 'neon', 'roxo', 'vermelho'],
}

const PHOTOS: StockPhoto[] = []
for (const cat of Object.keys(TAGS)) {
  for (let n = 1; n <= 6; n++) {
    PHOTOS.push({ file: `${BASE_PATH}/photos/${cat}-${n}.jpg`, cat, tags: TAGS[cat] })
  }
}

async function searchOpenverse(query: string, signal: AbortSignal): Promise<StockPhotoTile[]> {
  const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=24&mature=false`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Openverse ${res.status}`)
  const data = (await res.json()) as {
    results?: Array<{
      id: string
      title?: string
      url?: string
      thumbnail?: string
      width?: number
      height?: number
      creator?: string
      license?: string
      foreign_landing_url?: string
    }>
  }
  const items = Array.isArray(data.results) ? data.results : []
  return items
    .filter((item) => Boolean(item.thumbnail || item.url))
    .map((item) => {
      const thumb = item.thumbnail || item.url || ''
      const full = item.url || thumb
      return {
        id: `ov-${item.id}`,
        provider: 'Openverse',
        width: item.width || 1200,
        height: item.height || 800,
        preview: thumb,
        download: full,
        alternates: thumb !== full ? [thumb] : [],
        credit: {
          provider: 'Openverse',
          author: item.creator || 'Autor livre',
          license: (item.license || 'CC').toUpperCase(),
          url: item.foreign_landing_url || full,
        },
      }
    })
}

async function searchWikimedia(query: string, signal: AbortSignal): Promise<StockPhotoTile[]> {
  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
    `&gsrsearch=${encodeURIComponent(query + ' filetype:bitmap')}&gsrlimit=24` +
    `&prop=imageinfo&iiprop=url|size&iiurlwidth=640&format=json&origin=*`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Wikimedia ${res.status}`)
  const data = (await res.json()) as {
    query?: {
      pages?: Record<
        string,
        {
          pageid: number
          title?: string
          imageinfo?: Array<{
            url?: string
            thumburl?: string
            width?: number
            height?: number
            descriptionurl?: string
          }>
        }
      >
    }
  }
  const pages = Object.values(data.query?.pages ?? {})
  const out: StockPhotoTile[] = []
  for (const p of pages) {
    const info = p.imageinfo?.[0]
    if (!info?.thumburl && !info?.url) continue
    const preview = info.thumburl || info.url || ''
    const download = info.thumburl || info.url || ''
    if (!/\.(jpe?g|png|webp)(\?|$)/i.test(preview) && !/\.(jpe?g|png|webp)(\?|$)/i.test(info.url || '')) continue
    out.push({
      id: `wm-${p.pageid}`,
      provider: 'Wikimedia',
      width: info.width || 1200,
      height: info.height || 800,
      preview,
      download,
      alternates: info.url && info.url !== download ? [info.url] : [],
      credit: {
        provider: 'Wikimedia',
        author: (p.title || 'Wikimedia Commons').replace(/^File:/i, ''),
        license: 'CC / Domínio Público',
        url: info.descriptionurl || download,
      },
    })
  }
  return out
}

async function searchWebPhotos(query: string, signal: AbortSignal): Promise<StockPhotoTile[]> {
  try {
    const ov = await searchOpenverse(query, signal)
    if (ov.length > 0) return ov
  } catch (err) {
    if (signal.aborted) throw err
  }
  return searchWikimedia(query, signal)
}

export function PhotosPanel() {
  const [cat, setCat] = useState('all')
  const [query, setQuery] = useState('')
  const [hidden, setHidden] = useState<Record<string, boolean>>({})

  const [results, setResults] = useState<StockPhotoTile[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busyTile, setBusyTile] = useState<string | null>(null)
  const lastQuery = useRef('')

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      lastQuery.current = ''
      setResults(null)
      setError(null)
      setBusy(false)
      return
    }
    const controller = new AbortController()
    const t = setTimeout(async () => {
      if (q === lastQuery.current) return
      lastQuery.current = q
      setBusy(true)
      setError(null)
      try {
        const items = await searchWebPhotos(q, controller.signal)
        if (!controller.signal.aborted) {
          setResults(items)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Não foi possível buscar na web agora. Use a biblioteca local abaixo.')
          setResults([])
        }
      } finally {
        if (!controller.signal.aborted) setBusy(false)
      }
    }, 450)
    return () => {
      clearTimeout(t)
      controller.abort()
    }
  }, [query])

  const photos = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PHOTOS.filter((p) => {
      if (hidden[p.file]) return false
      if (cat !== 'all' && p.cat !== cat) return false
      if (!q) return true
      const label = CATEGORIES.find((c) => c.id === p.cat)?.label ?? p.cat
      return p.cat.includes(q) || label.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q))
    })
  }, [cat, query, hidden])

  const add = (p: StockPhoto) => {
    addImageFromSrc(p.file, 900, 514)
    toast({ title: 'Foto adicionada ao canvas' })
  }

  const addStock = async (tile: StockPhotoTile) => {
    if (busyTile) return
    setBusyTile(tile.id)
    try {
      await addStockPhoto(tile)
      toast({
        title: 'Foto adicionada ao canvas',
        description: `${tile.credit.provider} · ${tile.credit.author}`,
      })
    } catch (err) {
      toast({
        title: 'Não foi possível adicionar a foto',
        description: err instanceof Error ? err.message : 'Tente novamente ou escolha outra imagem.',
      })
    } finally {
      setBusyTile(null)
    }
  }

  const typing = query.trim().length >= 2
  const showWeb = typing && (results !== null || busy || error !== null)

  function pickCategory(id: string) {
    setCat(id)
    setQuery('')
    lastQuery.current = ''
    setResults(null)
    setError(null)
  }

  const belowSearch = (
    <div className="cv-tabscroll -mx-4 mt-2.5 flex gap-1.5 overflow-x-auto px-4">
      {CATEGORIES.map((c) => (
        <button
          key={c.id}
          onClick={() => pickCategory(c.id)}
          className={cn(
            'h-7 shrink-0 whitespace-nowrap rounded-full px-3 text-[11.5px] font-semibold transition-colors border',
            cat === c.id
              ? 'bg-[#EF4444]/15 text-[#F87171] border-[#EF4444]/40'
              : 'bg-transparent text-white/65 border-white/10 hover:bg-white/[0.07] hover:text-white',
          )}
          aria-pressed={cat === c.id}
        >
          {c.label}
        </button>
      ))}
    </div>
  )

  return (
    <PanelShell
      title="Fotos"
      subtitle="Busque milhões de fotos livres na web ou use a biblioteca inclusa"
      searchPlaceholder="Buscar fotos (ex: neon, escritório, praia)"
      searchValue={query}
      onSearchValueChange={setQuery}
      onSearch={setQuery}
      belowSearch={belowSearch}
    >
      {showWeb && (
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Globe size={12} className="text-[#EF4444]" />
            <span className="text-[10.5px] font-bold text-white/60 uppercase tracking-wide">
              Resultados da web {results ? `(${results.length})` : ''}
            </span>
            {busy && <Loader2 size={11} className="animate-spin text-[#EF4444] ml-1" />}
          </div>
          {error ? (
            <p className="text-[11.5px] text-white/45 py-2">{error}</p>
          ) : results && results.length === 0 && !busy ? (
            <p className="text-[11.5px] text-white/45 py-2">Nenhuma foto encontrada na web — tente outro termo.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {(results ?? []).map((t) => {
                const isBusy = busyTile === t.id
                return (
                  <button
                    key={t.id}
                    onClick={() => void addStock(t)}
                    disabled={busyTile !== null}
                    className="group relative aspect-[7/5] rounded-xl overflow-hidden border border-white/10 hover:border-[#EF4444] transition-colors bg-[#0C0C0F] disabled:opacity-60"
                    aria-label={`Adicionar foto de ${t.credit.author}`}
                    title={`${t.credit.provider} · ${t.credit.author} — ${t.credit.license}`}
                  >
                    <img
                      src={t.preview}
                      alt={`Foto de ${t.credit.author}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors" />
                    <span className="absolute top-1.5 left-1.5 h-5 px-1.5 rounded-md bg-black/65 backdrop-blur-sm text-[9.5px] font-bold text-white/90 flex items-center">
                      {t.credit.provider}
                    </span>
                    <span className="absolute inset-0 hidden group-hover:flex items-center justify-center">
                      <span className="h-8 px-3 rounded-full bg-[#EF4444] text-white text-[11.5px] font-bold flex items-center gap-1.5 shadow-lg">
                        {isBusy ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
                        {isBusy ? 'Adicionando…' : 'Adicionar'}
                      </span>
                    </span>
                  </button>
                )
              })}
              {busy && Array.from({ length: 4 }).map((_, i) => (
                <div key={`sk-${i}`} className="aspect-[7/5] rounded-xl cv-skeleton" />
              ))}
            </div>
          )}
        </div>
      )}

      {photos.length > 0 && (
        <div>
          {showWeb && (
            <div className="flex items-center gap-1.5 mb-2">
              <Camera size={12} className="text-[#EF4444]" />
              <span className="text-[10.5px] font-bold text-white/60 uppercase tracking-wide">
                Biblioteca inclusa ({photos.length})
              </span>
            </div>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            {photos.map((p) => (
              <button
                key={p.file}
                onClick={() => add(p)}
                className={cn(
                  'group relative aspect-[7/5] rounded-xl overflow-hidden border border-white/10 bg-[#0C0C0F]',
                  'hover:border-[#EF4444] transition-colors'
                )}
                aria-label={`Adicionar foto ${p.cat}`}
              >
                <img
                  src={p.file}
                  alt={`Foto ${p.cat}`}
                  loading="lazy"
                  onError={() => setHidden((h) => ({ ...h, [p.file]: true }))}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                />
                <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors" />
                <span className="absolute inset-0 hidden group-hover:flex items-center justify-center">
                  <span className="h-8 px-3 rounded-full bg-[#EF4444] text-white text-[11.5px] font-bold flex items-center gap-1.5 shadow-lg">
                    <Plus size={12} /> Adicionar
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {photos.length === 0 && !showWeb && (
        <div className="py-16 text-center">
          <ImageDown size={28} className="mx-auto text-white/25 mb-3" />
          <p className="text-[13px] text-white/50 font-medium">Nenhuma foto encontrada para “{query}”</p>
          <p className="text-[11.5px] text-white/35 mt-1">Tente outra palavra-chave ou categoria.</p>
        </div>
      )}

      <p className="text-[10.5px] text-white/35 mt-3 leading-relaxed">
        Fotos gratuitas da biblioteca Youluno e acervos abertos (Openverse e Wikimedia) com licença livre para usar nas suas thumbnails.
      </p>
    </PanelShell>
  )
}
