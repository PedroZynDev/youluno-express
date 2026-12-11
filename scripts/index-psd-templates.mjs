import fs from 'node:fs'
import path from 'node:path'
import { readPsd } from 'ag-psd'

const psdDir = path.resolve(process.cwd(), 'public', 'templates-psd')
fs.mkdirSync(psdDir, { recursive: true })

function countLayers(children = []) {
  let total = 0
  for (const layer of children) {
    if (layer.hidden) continue
    if (layer.children?.length) total += countLayers(layer.children)
    else total += 1
  }
  return total
}

const files = fs.readdirSync(psdDir).filter((f) => /\.psd$/i.test(f)).sort()
const templates = []

for (const file of files) {
  const fullPath = path.join(psdDir, file)
  const base = file.replace(/\.psd$/i, '')
  let width = 1280
  let height = 720
  let layers = 0

  try {
    const buf = fs.readFileSync(fullPath)
    const psd = readPsd(buf, {
      skipLayerImageData: true,
      skipCompositeImageData: true,
      skipThumbnail: true,
    })
    width = psd.width || 1280
    height = psd.height || 720
    layers = countLayers(psd.children)
  } catch (err) {
    console.warn(`[index-psd] Aviso ao ler ${file}:`, err?.message || err)
  }

  let preview = null
  for (const ext of ['.png', '.jpg', '.jpeg', '.webp']) {
    if (fs.existsSync(path.join(psdDir, base + ext))) {
      preview = base + ext
      break
    }
  }

  templates.push({
    id: base.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: base.replace(/[-_]+/g, ' ').trim(),
    file,
    preview,
    width,
    height,
    layers,
  })
}

const manifestPath = path.join(psdDir, 'manifest.json')
fs.writeFileSync(manifestPath, JSON.stringify({ templates }, null, 2) + '\n', 'utf8')
console.log(`[index-psd] ${templates.length} modelo(s) PSD indexado(s) em ${manifestPath}`)
