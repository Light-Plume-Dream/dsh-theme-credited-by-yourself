/** Host half of the Big Fish workshop bundle: registers the AI theme-creation skill. */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const SKILL_PATH = fileURLToPath(new URL('./skills/theme-preset-creation/SKILL.md', import.meta.url))
const SKILL_DESCRIPTION = 'Create a complete DSH Web UI theme preset from the user\'s idea by using Big Fish Deep Sea Workshop as a reusable mother template, researching the subject, sourcing and processing images, and writing a loadable theme package.'
const SKILL_WHEN_TO_USE = 'Use when the user asks to create a new theme preset, design a theme around a character/IP, or invokes /theme-preset-creation.'

/** Parse the YAML frontmatter off a skill file, returning only its Markdown body. */
function skillBody(raw) {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/u, '').trim()
}

export function apply(ctx) {
  let content
  try {
    content = skillBody(readFileSync(SKILL_PATH, 'utf8'))
  } catch (error) {
    console.warn('[dafeiyu-studio] could not read theme-preset-creation skill', error)
    return
  }
  ctx.inject(['skills'], (scope) => {
    scope.effect(() => scope.skills.register({
      name: 'theme-preset-creation',
      description: SKILL_DESCRIPTION,
      whenToUse: SKILL_WHEN_TO_USE,
      source: 'runtime',
      provider: 'dafeiyu-studio',
      content,
    }), 'dafeiyu-studio theme preset creation skill')
  })
}
