// Small local settings + best scores. Storage can be blocked: everything falls back to defaults.
import type { Difficulty } from '../game/levels'

export type ThemePref = 'system' | 'light' | 'dark'

export interface Settings {
  sound: boolean
  haptics: boolean
  /** Tips already shown once. */
  tips: string[]
  theme: ThemePref
  difficulty: Difficulty
  bests: Record<Difficulty, number>
  /** Random id that lets an online room recognise this device when it reconnects. */
  clientId: string
  /** Online rooms: points a caught player loses. */
  penalty: number
}

const KEY = 'fabricman:settings'
const DEFAULTS: Settings = {
  sound: true,
  haptics: true,
  tips: [],
  theme: 'system',
  difficulty: 'relaxed',
  bests: { relaxed: 0, classic: 0 },
  clientId: '',
  penalty: 500,
}

let current: Settings = load()
if (!current.clientId) {
  // randomUUID needs a secure context; plain http on a LAN dev server falls back
  const id = crypto.randomUUID?.() ?? Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 10)).join('')
  saveSettings({ clientId: id })
}

function load(): Settings {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    const s: Settings = { ...DEFAULTS, ...raw, bests: { ...DEFAULTS.bests, ...raw.bests } }
    // first release kept one best, set with the classic tuning
    if (typeof raw.best === 'number' && !raw.bests) s.bests.classic = raw.best
    return s
  } catch {
    return { ...DEFAULTS, bests: { ...DEFAULTS.bests } }
  }
}

export const settings = () => current

export function saveSettings(patch: Partial<Settings>) {
  current = { ...current, ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    // private mode or blocked storage: keep it in memory
  }
}

export const bestFor = (d: Difficulty) => current.bests[d]

export function saveBest(d: Difficulty, score: number) {
  if (score > current.bests[d]) saveSettings({ bests: { ...current.bests, [d]: score } })
}
