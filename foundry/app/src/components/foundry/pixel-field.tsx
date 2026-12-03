import { useEffect, useRef } from "react"

/**
 * The first-run pixel ombré: violet → lavender → blue cells that rise from the bottom edge
 * and dissolve upwards. On load the cells fade in from the bottom, then a few keep a slow,
 * quiet shimmer. Reduced motion shows the finished field without animating.
 */
export function PixelField({ height = 360, cell = 8 }: { height?: number; cell?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dark = () => document.documentElement.classList.contains("dark")
    const stops: [number, [number, number, number]][] = [
      [0, [142, 119, 255]],
      [0.5, [200, 195, 255]],
      [1, [126, 150, 239]],
    ]
    const colourAt = (t: number) => {
      for (let i = 0; i < stops.length - 1; i++) {
        const [a, ca] = stops[i]
        const [b, cb] = stops[i + 1]
        if (t >= a && t <= b) {
          const k = (t - a) / (b - a)
          return ca.map((v, j) => Math.round(v + (cb[j] - v) * k))
        }
      }
      return stops[stops.length - 1][1]
    }

    /*
     * After the field settles it keeps moving: "live" cells close (shrink to nothing) and reopen
     * on their own slow cycle, and "ghost" cells in empty slots briefly open and leave again.
     */
    type Cell = { x: number; y: number; rgb: number[]; alpha: number; delay: number; phase: number; period: number; live: boolean; ghost: boolean }
    let cells: Cell[] = []
    let w = 0
    let raf = 0
    let start = 0

    // Seeded so the field looks the same each visit.
    let seed = 7
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed = 7
      cells = []
      for (let y = 0; y < height; y += cell) {
        const fromTop = 1 - (y + cell) / height // 0 at the bottom, 1 at the top
        const presence = (1 - fromTop) ** 1.6
        for (let x = 0; x < w; x += cell) {
          const ghost = rand() > presence * 0.95
          if (ghost && rand() > 0.12 * presence + 0.02) continue
          const alpha = 0.42 * (1 - fromTop) ** 1.8 * (0.45 + rand() * 0.55)
          if (alpha < 0.025) continue
          cells.push({
            x,
            y,
            rgb: colourAt((x + cell / 2) / Math.max(w, 1)),
            alpha,
            // Rows near the bottom appear first; a little randomness keeps it organic.
            delay: (height - y) * 2.2 + rand() * 420,
            phase: rand() * Math.PI * 2,
            period: 3200 + rand() * 5200,
            live: ghost || rand() < 0.32,
            ghost,
          })
        }
      }
    }

    /** 0 = closed, 1 = open. Live cells spend most of their cycle open; ghosts mostly closed. */
    const openness = (c: Cell, t: number) => {
      const wave = Math.sin((t / c.period) * Math.PI * 2 + c.phase)
      const edge = c.ghost ? 0.55 : -0.35
      const k = Math.min(1, Math.max(0, (wave - edge) / 0.35))
      return k * k * (3 - 2 * k)
    }

    const draw = (now: number) => {
      if (!start) start = now
      const t = now - start
      const boost = dark() ? 1.25 : 1
      ctx.clearRect(0, 0, w, height)
      for (const c of cells) {
        const local = reduce ? 1 : Math.min(1, Math.max(0, (t - c.delay) / 520))
        const eased = 1 - (1 - local) ** 3
        if (reduce && c.ghost) continue
        // Ongoing motion starts once a cell has arrived.
        const open = reduce || !c.live ? 1 : local < 1 ? (c.ghost ? 0 : 1) : openness(c, t - c.delay)
        const a = c.alpha * eased * boost * (0.35 + 0.65 * open)
        const size = (cell - 1) * (c.live ? open : 1)
        if (a <= 0.004 || size < 0.5) continue
        ctx.fillStyle = `rgba(${c.rgb[0]},${c.rgb[1]},${c.rgb[2]},${a.toFixed(3)})`
        // Cells rise a few pixels as they appear, and close towards their centre.
        const inset = (cell - 1 - size) / 2
        ctx.fillRect(c.x + inset, c.y + inset + (1 - eased) * 6, size, size)
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    build()
    raf = requestAnimationFrame(draw)
    const onResize = () => {
      build()
      if (reduce) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(draw)
      }
    }
    window.addEventListener("resize", onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
    }
  }, [height, cell])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden" style={{ height }}>
      <div className="absolute inset-0 bg-linear-to-t from-[rgb(200_195_255/0.22)] via-[rgb(200_195_255/0.06)] to-transparent dark:from-[rgb(124_109_217/0.2)]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
