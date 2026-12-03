import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"

const PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--action-subtle-bg)",
  "var(--agent-subtle)",
]

/** Small seeded PRNG so a seed always draws the same avatar. */
function rng(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => {
    h += 0x6d2b79f5
    let t = h
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const SEED_KEY = "foundry-avatar-seed"
const newSeed = () => Math.random().toString(36).slice(2, 10)

/** A fresh random seed per browser session; stays fixed within the session (DESIGN_SYSTEM.md §10.2). */
export function useSessionSeed() {
  const [seed, setSeed] = useState(() => {
    try {
      const saved = sessionStorage.getItem(SEED_KEY)
      if (saved) return saved
      const s = newSeed()
      sessionStorage.setItem(SEED_KEY, s)
      return s
    } catch {
      return newSeed()
    }
  })
  const reroll = () => {
    const s = newSeed()
    try {
      sessionStorage.setItem(SEED_KEY, s)
    } catch {
      /* storage unavailable: keep the new seed in memory only */
    }
    setSeed(s)
  }
  return { seed, reroll }
}

export function GenerativeAvatar({
  seed,
  size = 28,
  className,
  onClick,
  label = "Your avatar",
}: {
  seed: string
  size?: number
  className?: string
  onClick?: () => void
  label?: string
}) {
  const art = useMemo(() => {
    const r = rng(seed)
    const pick = () => PALETTE[Math.floor(r() * PALETTE.length)]
    const blobs = Array.from({ length: 4 }, () => ({
      x: Math.round(r() * 100),
      y: Math.round(r() * 100),
      c: pick(),
      s: 55 + Math.round(r() * 35),
    }))
    const orb = { x: 10 + r() * 45, y: 10 + r() * 45, c: pick(), dx: `${(r() - 0.5) * 30}%`, dy: `${(r() - 0.5) * 30}%` }
    return { base: pick(), blobs, orb }
  }, [seed])

  const background = art.blobs
    .map((b) => `radial-gradient(circle at ${b.x}% ${b.y}%, ${b.c} 0%, transparent ${b.s}%)`)
    .concat(art.base)
    .join(", ")

  const Comp = onClick ? "button" : "span"
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={onClick ? `${label}. Click for a new one` : undefined}
      aria-hidden={onClick ? undefined : true}
      title={onClick ? "New avatar" : undefined}
      className={cn("relative inline-block shrink-0 overflow-hidden rounded-full", onClick && "cursor-pointer", className)}
      style={{ width: size, height: size, background }}
    >
      <span
        className="absolute rounded-full opacity-70 blur-[3px]"
        style={
          {
            width: "50%",
            height: "50%",
            left: `${art.orb.x}%`,
            top: `${art.orb.y}%`,
            background: art.orb.c,
            animation: "foundry-drift 9s ease-in-out infinite",
            "--dx": art.orb.dx,
            "--dy": art.orb.dy,
          } as React.CSSProperties
        }
      />
    </Comp>
  )
}
