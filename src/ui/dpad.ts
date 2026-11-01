// The D-pad: a felt patch with a blanket-stitched edge and four satin arrows.
// All five states (idle + each direction pressed) are drawn up front so presses are instant.
import type { Dir } from '../game/maze'
import { C } from '../render/palette'
import { arcPts, castShadow, dark, ink, lite, noShadow, rgba, rng, satin, stitches, type Ctx, type Seg } from '../render/stitch'

const ANGLE = [-Math.PI / 2, Math.PI, Math.PI / 2, 0] // by Dir

export class DPad {
  readonly el: HTMLCanvasElement
  private frames: HTMLCanvasElement[] = []
  private pressed: Dir | null = null
  private size = 0

  constructor(private onDir: (d: Dir) => void) {
    this.el = document.createElement('canvas')
    this.el.className = 'dpad'
    this.el.setAttribute('role', 'group')
    this.el.setAttribute('aria-label', 'Direction pad')
    const ptr = new Set<number>()
    const handle = (e: PointerEvent) => {
      const r = this.el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      if (Math.hypot(x, y) < r.width * 0.1) return
      const d: Dir = Math.abs(x) > Math.abs(y) ? (x < 0 ? 1 : 3) : y < 0 ? 0 : 2
      if (d !== this.pressed) {
        this.pressed = d
        this.paint()
        this.onDir(d)
      }
    }
    this.el.addEventListener('pointerdown', (e) => {
      e.preventDefault()
      ptr.add(e.pointerId)
      this.el.setPointerCapture(e.pointerId)
      this.pressed = null
      handle(e)
    })
    this.el.addEventListener('pointermove', (e) => ptr.has(e.pointerId) && handle(e))
    const up = (e: PointerEvent) => {
      ptr.delete(e.pointerId)
      if (ptr.size === 0 && this.pressed !== null) {
        this.pressed = null
        this.paint()
      }
    }
    this.el.addEventListener('pointerup', up)
    this.el.addEventListener('pointercancel', up)
  }

  /** Repaint with the current palette. */
  redraw() {
    const css = this.size / Math.min(3, window.devicePixelRatio || 1)
    this.size = 0
    if (css) this.fit(Math.round(css))
  }

  fit(cssSize: number) {
    const dpr = Math.min(3, window.devicePixelRatio || 1)
    const px = Math.round(cssSize * dpr)
    if (px === this.size) return
    this.size = px
    this.el.width = this.el.height = px
    this.el.style.width = this.el.style.height = `${cssSize}px`
    this.frames = [null, 0, 1, 2, 3].map((d) => {
      const c = document.createElement('canvas')
      c.width = c.height = px
      draw(c.getContext('2d')!, px, d as Dir | null)
      return c
    })
    this.paint()
  }

  private paint() {
    const ctx = this.el.getContext('2d')!
    ctx.clearRect(0, 0, this.size, this.size)
    const f = this.frames[this.pressed === null ? 0 : this.pressed + 1]
    if (f) ctx.drawImage(f, 0, 0)
  }
}

function draw(ctx: Ctx, S: number, pressed: Dir | null) {
  const cx = S / 2
  const cy = S / 2
  const R = S * 0.44
  const rand = rng(21)

  // felt disc
  ctx.save()
  castShadow(ctx, ink(0.35), R * 0.08, R * 0.02, R * 0.04)
  ctx.fillStyle = rgba(C.felt)
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.fill()
  noShadow(ctx)
  // felt fuzz: lots of tiny soft specks
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.clip()
  for (let i = 0; i < 900; i++) {
    const a = rand() * Math.PI * 2
    const r = Math.sqrt(rand()) * R
    ctx.fillStyle = rgba(rand() > 0.5 ? lite(C.felt, 0.5) : dark(C.felt, 0.25), 0.25)
    ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, S * 0.006, S * 0.006)
  }
  const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R)
  g.addColorStop(0, rgba(C.light, 0.25))
  g.addColorStop(1, rgba(C.shade, 0.12))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  // the pressed quarter dips in
  if (pressed !== null) {
    const a = ANGLE[pressed]
    ctx.fillStyle = rgba(C.shade, 0.1)
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.arc(cx, cy, R, a - Math.PI / 4, a + Math.PI / 4)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()
  ctx.restore()

  // blanket stitch round the edge
  const w = Math.max(1.2, S * 0.012)
  const segs: Seg[] = []
  const n = 44
  const rim = arcPts(cx, cy, R * 0.98, R * 0.98, 0, Math.PI * 2, n)
  for (let i = 0; i < n; i++) {
    const [x, y] = rim[i]
    const [x2, y2] = rim[i + 1]
    const a = (i / n) * Math.PI * 2
    segs.push([x, y, cx + Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86])
    segs.push([x, y, x2, y2])
  }
  stitches(ctx, segs, { color: C.feltEdge, w, rand, twist: false, shadow: 0.6 })

  // four arrows in satin
  for (const d of [0, 1, 2, 3] as Dir[]) {
    const a = ANGLE[d]
    const on = d === pressed
    const dist = R * (on ? 0.55 : 0.57)
    const ax = cx + Math.cos(a) * dist
    const ay = cy + Math.sin(a) * dist
    const s = R * 0.2
    const ux = Math.cos(a)
    const uy = Math.sin(a)
    const shape = (c: Ctx) => {
      c.moveTo(ax + ux * s, ay + uy * s)
      c.lineTo(ax - ux * s * 0.55 - uy * s, ay - uy * s * 0.55 + ux * s)
      c.lineTo(ax - ux * s * 0.15, ay - uy * s * 0.15)
      c.lineTo(ax - ux * s * 0.55 + uy * s, ay - uy * s * 0.55 - ux * s)
      c.closePath()
    }
    const col = on ? C.hero : C.arrow
    ctx.save()
    castShadow(ctx, ink(on ? 0.2 : 0.4), s * 0.12, s * 0.04, s * (on ? 0.04 : 0.1))
    ctx.fillStyle = rgba(dark(col, 0.25))
    ctx.beginPath()
    shape(ctx)
    ctx.fill()
    ctx.restore()
    satin(ctx, shape, [ax - s, ay - s, s * 2, s * 2], { color: col, w: Math.max(1.2, s * 0.16), angle: a + Math.PI / 2, rand, dome: 0.5 })
  }

  // centre knot
  ctx.fillStyle = rgba(C.feltEdge, 0.5)
  ctx.beginPath()
  ctx.arc(cx, cy, R * 0.05, 0, Math.PI * 2)
  ctx.fill()
}
