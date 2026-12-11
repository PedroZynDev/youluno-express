'use client'

import { useCallback, useEffect, useState } from 'react'
import type { DesignRecord, PageData } from '@/lib/types'

export interface DesignMeta {
  id: string
  name: string
  width: number
  height: number
  thumbnail: string | null
  source: string
  ownerId: string | null
  claimable?: boolean
  mine?: boolean
  folderId?: string | null
  deletedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface FolderMeta {
  id: string
  name: string
  createdAt: string
  designCount: number
}

interface StoredDesign extends DesignMeta {
  pages: PageData[]
}

const DESIGNS_KEY = 'youluno_express_designs_v1'
const FOLDERS_KEY = 'youluno_express_folders_v1'

export class ApiError extends Error {
  code?: string
  fix?: string
  constructor(message: string, code?: string, fix?: string) {
    super(message)
    this.code = code
    this.fix = fix
  }
}

function readDesigns(): StoredDesign[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(DESIGNS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as StoredDesign[]) : []
  } catch {
    return []
  }
}

function writeDesigns(items: StoredDesign[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(DESIGNS_KEY, JSON.stringify(items))
  } catch {
    // Quota exceeded — trim thumbnails on older designs and retry once
    try {
      const trimmed = items.map((d, idx) => (idx > 6 ? { ...d, thumbnail: null } : d))
      window.localStorage.setItem(DESIGNS_KEY, JSON.stringify(trimmed))
    } catch {
      // Ignore if storage is full
    }
  }
}

function readFolders(): { id: string; name: string; createdAt: string }[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(FOLDERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeFolders(items: { id: string; name: string; createdAt: string }[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(FOLDERS_KEY, JSON.stringify(items))
  } catch {
    // Ignore
  }
}

function genId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

function toMeta(d: StoredDesign): DesignMeta {
  const { pages: _pages, ...meta } = d
  return meta
}

export function listDesignsLocal(folderId?: string | null): DesignMeta[] {
  return readDesigns()
    .filter((d) => !d.deletedAt && (!folderId || d.folderId === folderId))
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .map(toMeta)
}

export function saveDesignLocal(
  id: string,
  patch: {
    name?: string
    pages?: PageData[]
    width?: number
    height?: number
    thumbnail?: string | null
  },
): { updatedAt: string } {
  const now = new Date().toISOString()
  const items = readDesigns()
  const idx = items.findIndex((d) => d.id === id)
  if (idx >= 0) {
    items[idx] = {
      ...items[idx],
      ...(patch.name !== undefined ? { name: patch.name } : {}),
      ...(patch.pages !== undefined ? { pages: patch.pages } : {}),
      ...(patch.width !== undefined ? { width: patch.width } : {}),
      ...(patch.height !== undefined ? { height: patch.height } : {}),
      ...(patch.thumbnail ? { thumbnail: patch.thumbnail } : {}),
      updatedAt: now,
    }
    writeDesigns(items)
  }
  return { updatedAt: now }
}

export function useDesigns(folderId?: string | null) {
  const [designs, setDesigns] = useState<DesignMeta[] | null>(null)
  const [loadedFor, setLoadedFor] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setDesigns(listDesignsLocal(folderId))
    setLoadedFor(folderId ?? null)
  }, [folderId])

  useEffect(() => {
    void Promise.resolve().then(() => refresh())
  }, [refresh])

  const loading = designs === null || loadedFor !== (folderId ?? null)

  return {
    designs,
    loading,
    refresh,
    dbIssue: null as string | null,
    clearDbIssue: () => {},
    hasMore: false,
    loadMore: async () => {},
  }
}

export function useFolders() {
  const [folders, setFolders] = useState<FolderMeta[] | null>(null)

  const refresh = useCallback(async () => {
    const designs = readDesigns().filter((d) => !d.deletedAt)
    const raw = readFolders()
    setFolders(
      raw.map((f) => ({
        ...f,
        designCount: designs.filter((d) => d.folderId === f.id).length,
      })),
    )
  }, [])

  useEffect(() => {
    void Promise.resolve().then(() => refresh())
  }, [refresh])

  return { folders, refresh }
}

export async function createFolder(name: string): Promise<FolderMeta> {
  const folder = { id: genId('fld'), name, createdAt: new Date().toISOString() }
  writeFolders([...readFolders(), folder])
  return { ...folder, designCount: 0 }
}

export async function renameFolder(id: string, name: string): Promise<void> {
  writeFolders(readFolders().map((f) => (f.id === id ? { ...f, name } : f)))
}

export async function deleteFolder(id: string): Promise<void> {
  writeFolders(readFolders().filter((f) => f.id !== id))
  writeDesigns(readDesigns().map((d) => (d.folderId === id ? { ...d, folderId: null } : d)))
}

export async function moveDesignToFolder(id: string, folderId: string | null): Promise<void> {
  writeDesigns(readDesigns().map((d) => (d.id === id ? { ...d, folderId } : d)))
}

export async function createDesign(opts: {
  name: string
  width: number
  height: number
  pages: PageData[]
  source?: string
  folderId?: string | null
}): Promise<DesignRecord> {
  const now = new Date().toISOString()
  const item: StoredDesign = {
    id: genId('yl'),
    name: opts.name,
    width: opts.width,
    height: opts.height,
    thumbnail: null,
    source: opts.source ?? 'blank',
    ownerId: null,
    mine: true,
    folderId: opts.folderId ?? null,
    deletedAt: null,
    createdAt: now,
    updatedAt: now,
    pages: opts.pages,
  }
  writeDesigns([item, ...readDesigns()])
  return item as unknown as DesignRecord
}

export async function fetchDesign(id: string): Promise<DesignRecord> {
  const found = readDesigns().find((d) => d.id === id)
  if (!found) throw new ApiError('Design não encontrado')
  return found as unknown as DesignRecord
}

export async function duplicateDesign(id: string, folderId?: string | null): Promise<DesignRecord> {
  const source = await fetchDesign(id)
  return createDesign({
    name: `${source.name} (cópia)`,
    width: source.width,
    height: source.height,
    pages: source.pages,
    source: `duplicate:${id}`,
    folderId: folderId ?? null,
  })
}

export async function deleteDesign(id: string): Promise<void> {
  const now = new Date().toISOString()
  writeDesigns(readDesigns().map((d) => (d.id === id ? { ...d, deletedAt: now } : d)))
}

export async function listTrash(): Promise<DesignMeta[]> {
  return readDesigns()
    .filter((d) => !!d.deletedAt)
    .sort((a, b) => new Date(b.deletedAt!).getTime() - new Date(a.deletedAt!).getTime())
    .map(toMeta)
}

export async function restoreDesign(id: string): Promise<void> {
  writeDesigns(readDesigns().map((d) => (d.id === id ? { ...d, deletedAt: null } : d)))
}

export async function deleteDesignForever(id: string): Promise<void> {
  writeDesigns(readDesigns().filter((d) => d.id !== id))
}

export async function renameDesign(id: string, name: string): Promise<void> {
  const now = new Date().toISOString()
  writeDesigns(readDesigns().map((d) => (d.id === id ? { ...d, name, updatedAt: now } : d)))
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'agora'
  if (mins < 60) return `há ${mins} min`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `há ${hours} h`
  const days = Math.floor(hours / 24)
  if (days < 30) return `há ${days} d`
  return new Date(iso).toLocaleDateString('pt-BR')
}
