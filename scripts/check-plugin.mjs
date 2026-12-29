#!/usr/bin/env node
// Dependency-free smoke checks for the runtime bundle and its generated files.
import { spawnSync } from 'node:child_process'
import { readFile, readdir, stat } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const rel = (path) => relative(root, path).split(sep).join('/')
const readJson = async (path) => JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/u, ''))
const readText = async (path) => (await readFile(path, 'utf8')).replace(/^\uFEFF/u, '').replace(/\r\n?/gu, '\n')
const isFile = async (path) => {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

const checks = []
const check = async (label, work) => {
  await work()
  checks.push(label)
}

const packagePath = join(root, 'package.json')
const pkg = await readJson(packagePath)

await check('package manifest and DSH version requirement', async () => {
  assert.equal(pkg.name, '@local/dsh-dafeiyu-studio')
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/u)
  assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh?.client?.platform, 'web')
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-locale'))
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-settings-general'))
  assert.ok(typeof pkg.engines?.dsh === 'string' && pkg.engines.dsh.length > 0)
  assert.match(pkg.engines.dsh, /0\.3\.0-rc\.4/u)
  assert.match(pkg.engines.dsh, /0\.4\.0-rc\.1/u)
})

await check('runtime entry points and display resources exist', async () => {
  const targets = [
    pkg.exports['.'],
    pkg.exports['./client'],
    pkg.exports['./icon'],
    pkg.exports['./locale/*.json']?.replace('*', 'zh'),
    pkg.exports['./locale/*.json']?.replace('*', 'en'),
    pkg.dsh.bundle.patch,
  ]
  for (const target of targets) {
    assert.ok(await isFile(resolve(root, target)), `missing manifest target: ${target}`)
  }
  for (const file of ['README.md', 'skills/theme-preset-creation/SKILL.md', 'scripts/sync-theme.mjs']) {
    assert.ok(await isFile(join(root, file)), `missing runtime file: ${file}`)
  }
})

await check('locale metadata is valid', async () => {
  for (const locale of ['zh', 'en']) {
    const data = await readJson(join(root, 'locale', `${locale}.json`))
    assert.ok(data.meta?.title?.trim(), `${locale} title missing`)
    assert.ok(data.meta?.description?.trim().length > 30, `${locale} description is too short`)
  }
})

await check('JavaScript syntax', async () => {
  for (const file of ['index.js', 'client.js', 'scripts/sync-theme.mjs', 'scripts/check-plugin.mjs']) {
    const result = spawnSync(process.execPath, ['--check', join(root, file)], { encoding: 'utf8' })
    assert.equal(result.status, 0, `${file} failed syntax check:\n${result.stderr}`)
  }
})

const clientSource = await readText(join(root, 'client.js'))
const readEmbeddedJson = (name, endMarker) => {
  const prefix = `    const ${name} = `
  const start = clientSource.indexOf(prefix)
  const end = clientSource.indexOf(endMarker, start)
  assert.ok(start >= 0 && end > start, `embedded constant not found: ${name}`)
  return JSON.parse(clientSource.slice(start + prefix.length, end).trim().replace(/;\s*$/u, ''))
}

await check('Client loader identity matches the package name', async () => {
  assert.match(clientSource, /^window\.__ModuleLoader__\.load\(\{\s*\n\s*id: '@local\/dsh-dafeiyu-studio',/u)
  assert.match(clientSource, /ctx\.slots\.register\(\{\s*\n\s*name: 'settings\.section',\s*\n\s*id: SECTION_ID,/u)
})

await check('embedded built-in themes and CSS match theme/ sources', async () => {
  const pack = readEmbeddedJson('BUILTIN_THEME_PACK', '\n    const BUILTIN_THEME_CSS')
  const css = readEmbeddedJson('BUILTIN_THEME_CSS', '\n    const BUILTIN_ASSET_URLS')
  assert.deepEqual(pack, await readJson(join(root, 'theme', 'builtin-themes.json')))
  assert.equal(css[pack.activeThemeKey], await readText(join(root, 'theme', 'theme-custom.css')))
})

await check('embedded asset URLs and packaged files agree', async () => {
  const assetUrls = readEmbeddedJson('BUILTIN_ASSET_URLS', '\n    const AI_THEME_PACK')
  const sourceAssetUrls = await readJson(join(root, 'theme', 'asset-urls.json'))
  const embeddedFileAssetUrls = Object.fromEntries(Object.entries(assetUrls).filter(
    ([, url]) => typeof url === 'string' && !url.startsWith('data:'),
  ))
  assert.deepEqual(embeddedFileAssetUrls, sourceAssetUrls)
  const aiAssetUrls = readEmbeddedJson('AI_THEME_ASSET_URLS', '\n    const DICT')
  const expectedPrefix = `plugins/${pkg.name}/assets/`
  const referenced = new Set()
  for (const [suffix, url] of Object.entries({ ...assetUrls, ...aiAssetUrls })) {
    if (typeof url === 'string' && url.startsWith('data:')) continue
    const assets = typeof url === 'string' ? { value: url } : url
    for (const [assetKey, assetUrl] of Object.entries(assets)) {
      if (typeof assetUrl !== 'string' || assetUrl.startsWith('data:')) continue
      assert.ok(assetUrl.startsWith(expectedPrefix), `${suffix}.${assetKey} points outside the package: ${assetUrl}`)
      const fileName = assetUrl.slice(expectedPrefix.length)
      assert.ok(!fileName.includes('/') && !fileName.includes('\\'), `unsafe asset path: ${assetUrl}`)
      const localPath = join(root, 'lib', 'assets', fileName)
      assert.ok(await isFile(localPath), `missing packaged asset: ${rel(localPath)}`)
      referenced.add(fileName)
    }
  }
  const packaged = await readdir(join(root, 'lib', 'assets'))
  assert.deepEqual(packaged.filter((name) => name !== '.gitkeep').sort(), [...referenced].sort())
})

await check('current Big Fish preset, official dynamic icons and inline dynamic wallpaper are packaged', async () => {
  const pack = readEmbeddedJson('BUILTIN_THEME_PACK', '\n    const BUILTIN_THEME_CSS')
  const assetUrls = readEmbeddedJson('BUILTIN_ASSET_URLS', '\n    const AI_THEME_PACK')
  const themeKey = '大肥鱼·深海工坊'
  assert.ok(pack.version >= 3, 'built-in theme pack should include the refreshed preset version')
  assert.equal(pack.workshopPresets[themeKey].backgroundMotion, true)
  assert.equal(pack.themes[themeKey].assets.brandLogo, 'theme-logo.webp')
  assert.equal(pack.themes[themeKey].assets.statusIcon, 'status-smile-dynamic.webp')
  assert.equal(pack.themes[themeKey].assets.composerSendSending, 'composer-sending-dizzy.webp')
  assert.equal(pack.themes[themeKey].assets.composerSendStop, 'composer-stop-thinking.webp')
  assert.equal(pack.themes[themeKey].assets.themeBackdropDynamic, 'dafeiyu-daily.mp4')
  assert.ok(
    /^data:video\/mp4;base64,[A-Za-z0-9+/=]+$/u.test(assetUrls['dafeiyu-daily.mp4'] || ''),
    'the default dynamic wallpaper must be embedded as an inline MP4 data URL',
  )
  for (const sourceName of ['theme-logo.webp', 'status-smile-dynamic.webp', 'composer-sending-dizzy.webp', 'composer-stop-thinking.webp']) {
    const assetUrl = assetUrls[sourceName] || ''
    assert.ok(assetUrl.startsWith(`plugins/${pkg.name}/assets/`), `${sourceName} must be a packaged asset`)
    const assetBytes = await readFile(join(root, 'lib', 'assets', assetUrl.split('/').pop()))
    assert.equal(assetBytes.subarray(0, 4).toString(), 'RIFF')
    assert.equal(assetBytes.subarray(8, 12).toString(), 'WEBP')
    assert.ok(assetBytes.includes(Buffer.from('ANIM')) && assetBytes.includes(Buffer.from('ANMF')), `${sourceName} must contain animation frames`)
  }
})

await check('new titlebar and delivered-file defaults exist in every built-in preset', async () => {
  const pack = readEmbeddedJson('BUILTIN_THEME_PACK', '\n    const BUILTIN_THEME_CSS')
  const keys = [
    'titlebarBg', 'titlebarBgOpacity', 'titlebarBgBlur',
    'titlebarMenuTextColor', 'titlebarButtonColor',
    'deliverableCardBg', 'deliverableCardBgOpacity', 'deliverableCardBgBlur',
    'deliverableCardTextColor',
  ]
  for (const [name, preset] of Object.entries(pack.workshopPresets)) {
    for (const key of keys) assert.ok(Object.hasOwn(preset, key), `${name} is missing ${key}`)
  }
  assert.equal(pack.version, 8)
})

await check('embedded AI theme packages match theme/ai-presets directories', async () => {
  const aiPack = readEmbeddedJson('AI_THEME_PACK', '\n    const AI_THEME_ASSET_URLS')
  const aiRoot = join(root, 'theme', 'ai-presets')
  const dirs = (await readdir(aiRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name)
    .sort()
  const expectedKeys = []
  for (const dir of dirs) {
    const manifest = await readJson(join(aiRoot, dir, 'theme.json'))
    expectedKeys.push(`ai:${manifest.id || dir}`)
    for (const source of Object.values(manifest.assets || {})) {
      if (typeof source !== 'string') continue
      const sourcePath = resolve(aiRoot, dir, source)
      assert.ok(sourcePath.startsWith(resolve(aiRoot, dir) + sep), `AI asset escapes its directory: ${dir}/${source}`)
      assert.ok(await isFile(sourcePath), `missing AI source asset: ${dir}/${source}`)
    }
  }
  assert.deepEqual(Object.keys(aiPack.themes).sort(), expectedKeys.sort())
})

console.log(`Plugin checks passed (${checks.length}):`)
for (const label of checks) console.log(`  - ${label}`)
