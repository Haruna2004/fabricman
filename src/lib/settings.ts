// Small local settings + best score. Storage can be blocked: everything falls back to defaults.
export interface Settings {
  sound: boolean
  haptics: boolean
  dpad: boolean
  best: number
}

const KEY = 'fabricman:settings'
const DEFAULTS: Settings = { sound: true, haptics: true, dpad: true, best: 0 }

let current: Settings = load()

function load(): Settings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return { ...DEFAULTS }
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
