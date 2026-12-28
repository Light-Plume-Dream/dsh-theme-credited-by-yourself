#!/usr/bin/env node
// Regenerate runtime theme assets and the embedded defaults in client.js.
// Source files live under theme/; this script only writes lib/assets and the
// built-in theme block at the top of client.js.
import { createHash } from 'node:crypto'
import { readFile, readdir, unlink, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const themeDir = join(root, 'theme')
const assetsDir = join(root, 'lib', 'assets')
const clientPath = join(root, 'client.js')
const packageName = '@local/dsh-dafeiyu-studio'
// The DSH package-asset route serves images and fonts only. AI theme videos are
// embedded as data URLs so the client can still seed them into IndexedDB.
const aiInlineMediaMime = new Map([
  ['.mp4', 'video/mp4'],
  ['.webm', 'video/webm'],
  ['.mov', 'video/quicktime'],
  ['.m4v', 'video/mp4'],
])
// Text assets are hashed and copied verbatim. Git on Windows may check them out
// with CRLF, so normalize their line endings before hashing to keep asset names
// and the generated client.js identical on every platform.
const textAssetExtensions = new Set(['.svg', '.css', '.js', '.mjs', '.json', '.txt', '.md', '.html', '.xml'])

async function readText(filePath) {
  return (await readFile(filePath, 'utf8')).replace(/^\uFEFF/u, '').replace(/\r\n?/gu, '\n')
}

async function readAssetBytes(filePath) {
  const bytes = await readFile(filePath)
  if (!textAssetExtensions.has(extname(filePath).toLowerCase())) return bytes
  return Buffer.from(bytes.toString('utf8').replace(/\r\n?/gu, '\n'), 'utf8')
}

const pack = JSON.parse(await readText(join(themeDir, 'builtin-themes.json')))
const customCss = await readText(join(themeDir, 'theme-custom.css'))
const sources = [...new Set(Object.values(pack.themes || {}).flatMap((theme) => Object.values(theme.assets || {})))].sort()

const aiRoot = join(themeDir, 'ai-presets')
const aiThemes = {}
const aiPresets = {}
const aiAssetUrls = {}
let aiDirs = []
try {
  aiDirs = (await readdir(aiRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name)
    .sort()
} catch (error) {
  if (error && error.code !== 'ENOENT') throw error
}
for (const dirName of aiDirs) {
  const directory = join(aiRoot, dirName)
  const manifestPath = join(directory, 'theme.json')
  const manifest = JSON.parse(await readText(manifestPath))
  const id = typeof manifest.id === 'string' && manifest.id ? manifest.id : dirName
  if (!/^[a-z0-9][a-z0-9-]*$/u.test(id)) throw new Error(`Invalid AI theme id: ${id}`)
  const key = `ai:${id}`
  const assets = {}
  for (const [assetKey, source] of Object.entries(manifest.assets || {})) {
    if (typeof source !== 'string' || source === '') continue
    const sourcePath = resolve(directory, source)
    if (!sourcePath.startsWith(directory + sep)) throw new Error(`AI theme asset escapes its folder: ${directory}/${source}`)
    const bytes = await readAssetBytes(sourcePath)
    const revision = createHash('sha1').update(bytes).digest('hex').slice(0, 12)
    const extension = extname(source)
    const stem = basename(source, extension).replace(/[^A-Za-z0-9._-]+/gu, '-')
    const outputName = `ai-${id}-${stem}-${revision}${extension}`
    const inlineMime = aiInlineMediaMime.get(extension.toLowerCase())
    assets[assetKey] = inlineMime
      ? `data:${inlineMime};base64,${bytes.toString('base64')}`
      : `plugins/${packageName}/assets/${outputName}`
  }
  if (Object.keys(assets).length) aiAssetUrls[key] = assets
  aiThemes[key] = {
    ...(manifest.theme && typeof manifest.theme === 'object' ? manifest.theme : {}),
    name: typeof manifest.name === 'string' && manifest.name.trim() ? manifest.name : id,
    builtIn: false,
    aiPreset: true,
    aiId: id,
    aiVersion: Number.isInteger(manifest.version) ? manifest.version : 1,
  }
  if (manifest.preset && typeof manifest.preset === 'object') aiPresets[key] = manifest.preset
}

await mkdir(assetsDir, { recursive: true })
for (const name of await readdir(assetsDir)) await unlink(join(assetsDir, name))

const assetUrls = {}
for (const source of sources) {
  const sourcePath = resolve(themeDir, source)
  const bytes = await readAssetBytes(sourcePath)
  const extension = extname(source)
  const inlineMime = aiInlineMediaMime.get(extension.toLowerCase())
  if (inlineMime) {
    // The package-asset route serves images and fonts only. Inline built-in
    // video/audio so fresh installs can seed it into IndexedDB as a Blob.
    assetUrls[source] = `data:${inlineMime};base64,${bytes.toString('base64')}`
    continue
  }
  const revision = createHash('sha1').update(bytes).digest('hex').slice(0, 12)
  const outputName = `${basename(source, extension)}-${revision}${extension}`
  await writeFile(join(assetsDir, outputName), bytes)
  assetUrls[source] = `plugins/${packageName}/assets/${outputName}`
}
// AI package assets are written after the built-in cleanup so they are not removed.
for (const dirName of aiDirs) {
  const directory = join(aiRoot, dirName)
  const manifest = JSON.parse(await readText(join(directory, 'theme.json')))
  const id = typeof manifest.id === 'string' && manifest.id ? manifest.id : dirName
  for (const source of Object.values(manifest.assets || {})) {
    if (typeof source !== 'string' || source === '') continue
    const sourcePath = resolve(directory, source)
    if (!sourcePath.startsWith(directory + sep)) throw new Error(`AI theme asset escapes its folder: ${directory}/${source}`)
    const bytes = await readAssetBytes(sourcePath)
    const extension = extname(source)
    if (aiInlineMediaMime.has(extension.toLowerCase())) continue
    const stem = basename(source, extension).replace(/[^A-Za-z0-9._-]+/gu, '-')
    const revision = createHash('sha1').update(bytes).digest('hex').slice(0, 12)
    await writeFile(join(assetsDir, `ai-${id}-${stem}-${revision}${extension}`), bytes)
  }
}
// Media delivered inline remains available to the client through the embedded
// BUILTIN_ASSET_URLS map, but is not repeated in the source index file.
const assetUrlsForFile = Object.fromEntries(Object.entries(assetUrls).filter(
  ([source]) => !aiInlineMediaMime.has(extname(source).toLowerCase()),
))
await writeFile(join(themeDir, 'asset-urls.json'), `${JSON.stringify(assetUrlsForFile, null, 2)}\n`)
const aiPack = { themes: aiThemes, presets: aiPresets }

const client = await readText(clientPath)
const start = client.indexOf('    // Generated from theme/builtin-themes.json')
const end = client.indexOf('    const DICT = {', start)
if (start < 0 || end < 0) throw new Error('client.js embedded theme block markers were not found')
const css = { '大肥鱼·深海工坊': customCss }
const block = [
  '    // Generated from theme/builtin-themes.json, theme/theme-custom.css and theme/asset-urls.json.',
  '    // Keep the theme folder as the source of truth; update this block when the built-in theme changes.',
  `    const BUILTIN_THEME_PACK = ${JSON.stringify(pack)}`,
  `    const BUILTIN_THEME_CSS = ${JSON.stringify(css)}`,
  `    const BUILTIN_ASSET_URLS = ${JSON.stringify(assetUrls)}`,
  `    const AI_THEME_PACK = ${JSON.stringify(aiPack)}`,
  `    const AI_THEME_ASSET_URLS = ${JSON.stringify(aiAssetUrls)}`,
  '',
  '',
].join('\n')
await writeFile(clientPath, `${client.slice(0, start)}${block}${client.slice(end)}`)
console.log(`Synced ${sources.length} built-in assets, ${aiDirs.length} AI theme package(s), and the embedded theme data into client.js.`)
