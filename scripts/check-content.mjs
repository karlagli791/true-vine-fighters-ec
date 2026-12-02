// Checks that lib/site-content.ts only points at things that exist: every image, clip, poster and
// download in public/ (including each clip’s 480p phone copy), the file name each download saves
// under, every clip or nation a dossier links to, and every section the nav links to. Runs in CI
// before the build; needs Node 23.6+ to import the .ts file directly.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as content from '../lib/site-content.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const problems = []

// 1. Every local asset path anywhere in the content exists in public/.
const assetPattern = /^\/[^#?]*\.(jpe?g|png|webp|avif|svg|mp4|webm|zip|pdf)$/i
function walk(value, trail) {
  if (typeof value === 'string') {
    const path = value.replace(/[?#].*$/, '') // /images/x.jpg?v=2 is still /images/x.jpg
    if (assetPattern.test(path) && !existsSync(join(root, 'public', path))) problems.push(`${trail}: missing public${path}`)
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${trail}[${i}]`))
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) walk(item, `${trail}.${key}`)
  }
}
for (const [name, value] of Object.entries(content)) if (typeof value !== 'function') walk(value, name)

// 2. Every clip has its phone copy.
for (const clip of content.gameplayClips) {
  const phone = content.phoneClipSrc(clip.src)
  if (!existsSync(join(root, 'public', phone))) problems.push(`gameplayClips ${clip.id}: missing phone copy public${phone}`)
}

// 3. Ids are unique, and every dossier link points at a real clip or nation.
function unique(label, ids) {
  const seen = new Set()
  for (const id of ids) {
    if (seen.has(id)) problems.push(`${label}: duplicate id "${id}"`)
    seen.add(id)
  }
  return seen
}
const clipIds = unique('gameplayClips', content.gameplayClips.map((c) => c.id))
const nationIds = unique('worldContent.nations', content.worldContent.nations.map((n) => n.id))
unique('gameplay.hud.spots', content.gameplay.hud.spots.map((s) => s.id))
unique('characters', content.characters.map((c) => c.name))
for (const character of content.characters) {
  if (character.clip && !clipIds.has(character.clip)) problems.push(`${character.name}: clip "${character.clip}" does not exist`)
  if (character.nation && !nationIds.has(character.nation)) problems.push(`${character.name}: nation "${character.nation}" does not exist`)
}

// 4. Each download saves under a plain file name with the same type as the file itself.
for (const item of content.pressKit.downloads) {
  if (!item.filename) continue
  const ext = (name) => name.replace(/[?#].*$/, '').split('.').pop().toLowerCase()
  if (!/^[a-z0-9][a-z0-9.-]*$/.test(item.filename)) problems.push(`pressKit ${item.label}: "${item.filename}" should be lowercase letters, digits, dots and hyphens`)
  else if (ext(item.filename) !== ext(item.href)) problems.push(`pressKit ${item.label}: saves as .${ext(item.filename)} but the file is .${ext(item.href)}`)
}

// 5. Every in-page nav link lands on a section id declared in a component or page.
const sources = ['components', 'app']
  .flatMap((dir) =>
    readdirSync(join(root, dir))
      .filter((file) => file.endsWith('.tsx'))
      .map((file) => readFileSync(join(root, dir, file), 'utf8')),
  )
  .join('\n')
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
for (const item of content.navItems) {
  if (!item.href.startsWith('#')) continue
  const id = item.href.slice(1)
  // A standalone id attribute (not data-foo-id), in JSX or passed as a prop.
  if (!new RegExp(`(?<![\\w-])id=["']${escape(id)}["']`).test(sources)) problems.push(`navItems: no section with id "${id}"`)
}

if (problems.length) {
  console.error(`Content check failed (${problems.length}):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log(`Content check passed: assets, ${clipIds.size} clips with phone copies, ${nationIds.size} nations, ${content.navItems.length} nav links.`)
