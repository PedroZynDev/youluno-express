'use client'

import { useMemo } from 'react'
import { LayoutTemplate, Shapes, Type, Upload, Palette, Layers, Wrench, FolderOpen, LayoutGrid, BookMarked, Image, Video, AudioLines } from 'lucide-react'
import { useEditorStore, type PanelId } from '@/store/editor-store'
import { cn } from '@/lib/utils'
import { useIsMobile } from '@/hooks/use-mobile'
import { useStockVideo } from '@/hooks/use-stock-video'
import { Tip } from './tooltip'

/** Canva-2026 rail: up to 10 tabs (72×72), 72px wide — Templates / Elements / Text / Brand / Uploads / Photos / Videos / Tools / Projects / Apps.
 *  Videos (v0.15 R6) is provider-gated: the tab is rendered only when
 *  /api/stock-video/available says the instance has a stock-video key —
 *  no provider = feature hidden, everything else works (the F2b pattern). */
const PANELS: { id: Exclude<PanelId, null>; label: string; icon: typeof LayoutTemplate }[] = [
  { id: 'templates', label: 'Modelos', icon: LayoutTemplate },
  { id: 'elements', label: 'Elementos', icon: Shapes },
  { id: 'text', label: 'Texto', icon: Type },
  { id: 'brand', label: 'Marca', icon: BookMarked },
  { id: 'uploads', label: 'Uploads', icon: Upload },
  { id: 'photos', label: 'Fotos', icon: Image },
  { id: 'videos', label: 'Vídeos', icon: Video },
  { id: 'audio', label: 'Áudio', icon: AudioLines },
  { id: 'tools', label: 'Ferramentas', icon: Wrench },
  { id: 'projects', label: 'Projetos', icon: FolderOpen },
  { id: 'apps', label: 'Apps', icon: LayoutGrid },
]

export function LeftRail({ vertical = true }: { vertical?: boolean }) {
  const panel = useEditorStore((s) => s.panel)
  const setPanel = useEditorStore((s) => s.setPanel)
  void useIsMobile()

  // v0.15 (R6): fail-closed visibility — the probe starts false, so an
  // unkeyed instance never flashes the tab; a keyed instance reveals it
  // once the (cached, module-level) answer lands
  const stockVideo = useStockVideo()
  const panels = useMemo(
    () => (stockVideo.available ? PANELS : PANELS.filter((p) => p.id !== 'videos')),
    [stockVideo.available],
  )

  return (
    <nav
      className={cn(
        'bg-[#0C0C0F] shrink-0 z-30 border-r border-white/[0.08]',
        vertical ? 'w-[72px] flex flex-col items-center py-1.5 gap-1 overflow-y-auto cv-scroll-dark' : 'flex items-center justify-around px-2 h-14 overflow-x-auto cv-scroll-dark'
      )}
      aria-label="Ferramentas do editor"
    >
      {panels.map((p) => {
        const active = panel === p.id
        return (
          <Tip key={p.id} label={p.label} side={vertical ? 'right' : 'top'}>
            <button
              onClick={() => setPanel(p.id)}
              className={cn(
                'flex flex-col items-center justify-center gap-1 transition-all text-white/55 hover:text-white hover:bg-white/[0.05]',
                vertical ? 'w-[60px] h-[58px] shrink-0 rounded-xl' : 'w-16 h-11 shrink-0 rounded-xl',
                active && 'bg-[#18181F] text-white ring-1 ring-inset ring-[#EF4444]/40'
              )}
              aria-label={p.label}
              aria-pressed={active}
            >
              <p.icon size={20} strokeWidth={active ? 2.2 : 1.9} className={active ? 'text-[#EF4444]' : undefined} />
              <span className="text-[10px] font-medium leading-none">{p.label}</span>
            </button>
          </Tip>
        )
      })}
    </nav>
  )
}

void Palette
void Layers
