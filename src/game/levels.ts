// Per-level tuning. Speeds are fractions of BASE_SPEED (tiles per second).
export const BASE_SPEED = 7.6

export interface LevelSpec {
  hero: number
  heroFright: number
  moth: number
  mothTunnel: number
  mothFright: number
  /** Chaser speeds up ("frantic") when this many pellets remain, then again at half. */
  franticAt: number
  frantic1: number
  frantic2: number
  /** Seconds moths stay frightened, and how many seconds of that they blink. */
  fright: number
  blink: number
  /** Scatter / chase wave lengths in seconds, alternating, starting with scatter. Last chase is endless. */
  waves: number[]
  bonus: BonusKind
}

export type BonusKind = 'spool' | 'thimble' | 'pincushion' | 'scissors' | 'tape' | 'goldthimble'

export const BONUS_POINTS: Record<BonusKind, number> = {
  spool: 100,
  thimble: 300,
  pincushion: 500,
  scissors: 700,
  tape: 1000,
  goldthimble: 2000,
}

const BONUS_BY_LEVEL: BonusKind[] = ['spool', 'thimble', 'pincushion', 'pincushion', 'scissors', 'scissors', 'tape', 'tape']
const FRIGHT = [6, 5, 4, 3, 2, 5, 2, 2, 1, 5, 2, 1, 1, 3, 1, 1, 0, 1]

export function level(n: number): LevelSpec {
  const i = n - 1
  const early = n === 1
  const mid = n >= 2 && n <= 4
  const fright = FRIGHT[i] ?? 0
  return {
    hero: early ? 0.8 : mid ? 0.9 : n <= 20 ? 1 : 0.9,
    heroFright: early ? 0.9 : mid ? 0.95 : 1,
    moth: early ? 0.75 : mid ? 0.85 : 0.95,
    mothTunnel: early ? 0.4 : mid ? 0.45 : 0.5,
    mothFright: early ? 0.5 : mid ? 0.55 : 0.6,
    franticAt: early ? 16 : mid ? 24 : Math.min(60, 30 + (n - 5) * 4),
    frantic1: early ? 0.8 : mid ? 0.9 : 1,
    frantic2: early ? 0.85 : mid ? 0.95 : 1.05,
    fright,
    blink: Math.min(fright, fright <= 1 ? 0.8 : 1.8),
    waves: early ? [7, 20, 7, 20, 5, 20, 5] : mid ? [7, 20, 7, 20, 5, 1033, 1 / 60] : [5, 20, 5, 20, 5, 1037, 1 / 60],
    bonus: BONUS_BY_LEVEL[i] ?? 'goldthimble',
  }
}

/** Pellets the hero must eat before each moth leaves the pen (ambusher, flanker, shy). */
export function releaseCounts(n: number): [number, number, number] {
  if (n === 1) return [0, 20, 45]
  if (n === 2) return [0, 0, 36]
  return [0, 0, 0]
}

/** Pellets eaten after losing a life before each moth leaves (shared counter). */
export const RELEASE_AFTER_DEATH: [number, number, number] = [5, 12, 24]

/** Seconds without eating before the next moth is let out anyway. */
export const idleRelease = (n: number) => (n < 5 ? 4 : 3)

export const EXTRA_LIFE_AT = 10_000
export const START_LIVES = 3
