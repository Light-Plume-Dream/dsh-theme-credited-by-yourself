#!/usr/bin/env node
// Regenerate runtime theme assets and the embedded defaults in client.js.
// Source files live under theme/; this script only writes lib/assets and the
// built-in theme block at the top of client.js.
import { createHash } from 'node:crypto'
import { readFile, readdir, unlink, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { basename, dirname, extname, join, relative, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const themeDir = join(root, 'theme')
const assetsDir = join(root, 'lib', 'assets')
const clientPath = join(root, 'client.js')
const packageName = '@local/dsh-dafeiyu-studio'

const pack = JSON.parse(await readFile(join(themeDir, 'builtin-themes.json'), 'utf8'))
const customCss = await readFile(join(themeDir, 'theme-custom.css'), 'utf8')
const sources = [...new Set(Object.values(pack.themes || {}).flatMap((theme) => Object.values(theme.assets || {})))].sort()

await mkdir(assetsDir, { recursive: true })
for (const name of await readdir(assetsDir)) await unlink(join(assetsDir, name))

const assetUrls = {}
for (const source of sources) {
  const sourcePath = resolve(themeDir, source)
  const bytes = await readFile(sourcePath)
  const revision = createHash('sha1').update(bytes).digest('hex').slice(0, 12)
  const extension = extname(source)
  const outputName = `${basename(source, extension)}-${revision}${extension}`
  await writeFile(join(assetsDir, outputName), bytes)
  assetUrls[source] = `plugins/${packageName}/assets/${outputName}`
}
await writeFile(join(themeDir, 'asset-urls.json'), `${JSON.stringify(assetUrls, null, 2)}\n`)

const client = await readFile(clientPath, 'utf8')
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
  '',
  '',
].join('\n')
await writeFile(clientPath, `${client.slice(0, start)}${block}${client.slice(end)}`)
console.log(`Synced ${sources.length} assets and the embedded theme data into client.js.`)
