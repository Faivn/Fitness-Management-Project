import { Check, ChevronDown, ChevronRight, Copy, RotateCcw, Search, Sparkle, ThumbsDown, ThumbsUp } from "lucide-react"
import { createContext, type CSSProperties, type PointerEvent, type ReactNode, useContext, useEffect, useLayoutEffect, useRef, useState } from "react"
import { playSound, receiveSound } from "@/lib/sound"
import { cn } from "@/lib/utils"

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)"

/* Animations play once per item. Coming back to a conversation shows it settled. */
const played = new Set<string>()
/** Forget what has played, so a replayed first run animates again. */
export const resetMotion = () => played.clear()

/* ---------- Gliding hover ---------- */

type Box = { top: number; left: number; width: number; height: number; radius: string; shown: boolean; instant: boolean }

/**
 * One highlight that glides between items instead of each item lighting up on its own.
 * Mark items with `data-glide` and give them `relative` so they sit above the highlight.
 */
export function useGlide<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [box, setBox] = useState<Box | null>(null)
  const onPointerOver = (e: PointerEvent<T>) => {
    const root = ref.current
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-glide]")
    if (!root || !el || !root.contains(el)) return
    const r = el.getBoundingClientRect()
    const c = root.getBoundingClientRect()
    setBox((b) => ({
      top: r.top - c.top + root.scrollTop,
      left: r.left - c.left + root.scrollLeft,
      width: r.width,
      height: r.height,
      radius: getComputedStyle(el).borderRadius,
      shown: true,
      // Appear in place; only glide between items.
      instant: !b?.shown,
    }))
  }
  const onPointerLeave = () => setBox((b) => (b ? { ...b, shown: false } : b))
  const style: CSSProperties = box
    ? {
        top: box.top,
        left: box.left,
        width: box.width,
        height: box.height,
        borderRadius: box.radius,
        opacity: box.shown ? 1 : 0,
        transition: box.instant ? "opacity 150ms ease-out" : `top 280ms ${EASE}, left 280ms ${EASE}, width 280ms ${EASE}, height 280ms ${EASE}, opacity 150ms ease-out`,
      }
    : { opacity: 0 }
  const layer = <span aria-hidden className="pointer-events-none absolute bg-black/5 dark:bg-white/7" style={style} />
  return { ref, onPointerOver, onPointerLeave, layer }
}

/* ---------- Thinking trace ---------- */

export type TraceStep = { text: string; detail?: string; kind?: "step" | "search" }

/**
 * What Foundry is doing while it works: steps tick off one by one under a shimmering label,
 * an optional line of reasoning follows, then the trace settles into "Thought for Ns".
 * The settled trace stays expandable.
 */
export function ThinkingTrace({
  id,
  steps,
  reasoning,
  active = "Thinking",
  done,
  onSettled,
  live = true,
}: {
  id: string
  /** Animate now. When false the trace shows already settled. */
  live?: boolean
  steps: TraceStep[]
  reasoning?: string
  active?: string
  done: string
  onSettled?: () => void
}) {
  const replay = live && !played.has(id)
  const total = steps.length + (reasoning ? 1 : 0)
  const [shown, setShown] = useState(replay ? 0 : total)
  const [working, setWorking] = useState(replay)
  const [manual, setManual] = useState<boolean | null>(null)
  const settled = useRef(!replay)

  useEffect(() => {
    if (!working) return
    if (shown < total) {
      const t = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? 500 : 700)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(() => setWorking(false), 650)
    return () => window.clearTimeout(t)
  }, [shown, total, working])

  useEffect(() => {
    if (working || settled.current) return
    settled.current = true
    played.add(id)
    onSettled?.()
  }, [working, id, onSettled])

  const expanded = manual ?? working
  const traceRef = useRef<HTMLDivElement>(null)
  const [rail, setRail] = useState(0)
  useLayoutEffect(() => {
    if (traceRef.current) setRail(traceRef.current.offsetHeight)
  }, [shown, expanded])

  return (
    <div className="flex flex-col">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setManual((m) => !(m ?? working))}
        className="-mx-1.5 flex w-fit items-center gap-1.5 rounded-lg px-1.5 py-1 transition-colors hover:bg-black/4 dark:hover:bg-white/5"
      >
        <Sparkle className={cn("size-3.5 transition-colors", working ? "fill-fg-secondary text-fg-secondary" : "fill-fg-muted text-fg-muted")} aria-hidden />
        <span role="status" aria-live="polite" className="text-[13px] font-medium whitespace-nowrap">
          {working ? (
            <span className="foundry-shimmer">{active}</span>
          ) : (
            <span className="text-fg-muted" style={{ animation: "foundry-fade-in 350ms ease-out both" }}>
              {done}
            </span>
          )}
        </span>
        <ChevronDown className="size-3.5 text-fg-muted transition-transform duration-300" style={{ transform: expanded ? "rotate(180deg)" : undefined }} aria-hidden />
      </button>

      <div className="grid transition-[grid-template-rows,opacity] duration-400" style={{ gridTemplateRows: expanded ? "1fr" : "0fr", opacity: expanded ? 1 : 0, transitionTimingFunction: EASE }}>
        <div className="overflow-hidden">
          <div className="relative mt-0.5 ml-[6px] pl-4">
            <span aria-hidden className="absolute top-0 left-0 w-px bg-line" style={{ height: rail ? rail - 6 : 0, transition: `height 500ms ${EASE}` }} />
            <div ref={traceRef} className="flex flex-col gap-0.5 py-1">
              {steps.slice(0, shown).map((s, i) => {
                const current = working && i === shown - 1 && i < steps.length
                return (
                  <div key={s.text} className="flex min-h-7 items-center gap-2" style={replay ? { animation: `foundry-fade-up 320ms ${EASE} both` } : undefined}>
                    {current ? (
                      <span className="size-3 shrink-0 animate-spin rounded-full border-[1.5px] border-line-strong border-t-fg-secondary" aria-hidden />
                    ) : s.kind === "search" ? (
                      <Search className="size-3.5 shrink-0 text-fg-muted" aria-hidden />
                    ) : (
                      <Check className="size-3.5 shrink-0 text-fg-muted" strokeWidth={2.5} aria-hidden />
                    )}
                    <span className={cn("min-w-0 truncate text-[13px]", current ? "text-fg" : "text-fg-secondary")}>{s.text}</span>
                    {s.detail && <span className="shrink-0 text-xs text-fg-muted">{s.detail}</span>}
                  </div>
                )
              })}
              {reasoning && shown > steps.length && (
                <p className="py-1 text-[13px] leading-relaxed text-fg-muted" style={replay ? { animation: `foundry-fade-up 320ms ${EASE} both` } : undefined}>
                  {reasoning}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Streaming reply ---------- */

export type Segment = { text: string; strong?: boolean }

const WORD_MS = 32

/** Whether replies inside should stream. Replies reopened later show in full. */
export const LiveReply = createContext(true)

/**
 * The agent's reply streams in word by word with a plain, quick fade: present but not showy.
 * Anything after the text (actions, cards) and the reply toolbar appear once it finishes.
 */
export function StreamingReply({ id, text, children, actions = true, live }: { id: string; text: string | Segment[]; children?: ReactNode; actions?: boolean; live?: boolean }) {
  const contextLive = useContext(LiveReply)
  const segments = typeof text === "string" ? [{ text }] : text
  const words = segments.flatMap((s) => s.text.split(" ").filter(Boolean).map((w) => ({ w, strong: s.strong })))
  const replay = (live ?? contextLive) && !played.has(id)
  const [count, setCount] = useState(replay ? 0 : words.length)
  const done = count >= words.length
  const announced = useRef(false)
  useEffect(() => {
    if (replay && !announced.current) {
      announced.current = true
      playSound(receiveSound)
    }
  }, [replay])

  useEffect(() => {
    if (done) {
      played.add(id)
      return
    }
    const t = window.setTimeout(() => setCount((c) => c + 1), WORD_MS)
    return () => window.clearTimeout(t)
  }, [count, done, id])

  const reveal: CSSProperties = replay ? { animation: "foundry-fade-in 300ms ease-out both" } : {}

  return (
    <div className="min-w-0 space-y-3 text-sm leading-relaxed text-fg">
      <p>
        {words.slice(0, count).map(({ w, strong }, i) => (
          <span key={i} className={cn(strong && "font-semibold")} style={replay ? { animation: "foundry-fade-in 240ms ease-out both" } : undefined}>
            {w}{" "}
          </span>
        ))}
      </p>
      {done && children && <div className="space-y-3" style={reveal}>{children}</div>}
      {done && actions && <ReplyActions text={words.map((x) => x.w).join(" ")} style={reveal} />}
    </div>
  )
}

function ReplyActions({ text, style }: { text: string; style?: CSSProperties }) {
  const [copied, setCopied] = useState(false)
  const [vote, setVote] = useState<"up" | "down" | null>(null)
  const btn = "inline-flex size-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-black/4 hover:text-fg-secondary dark:hover:bg-white/5"
  return (
    <div className="-ml-1.5 flex items-center gap-0.5" style={style}>
      <button
        type="button"
        className={btn}
        aria-label={copied ? "Copied" : "Copy reply"}
        onClick={() => {
          void navigator.clipboard?.writeText(text).catch(() => undefined)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1400)
        }}
      >
        {copied ? <Check className="size-3.75" /> : <Copy className="size-3.75" />}
      </button>
      <button type="button" className={btn} aria-label="Try again">
        <RotateCcw className="size-3.75" />
      </button>
      <button type="button" className={cn(btn, vote === "up" && "text-fg")} aria-label="Good reply" aria-pressed={vote === "up"} onClick={() => setVote((v) => (v === "up" ? null : "up"))}>
        <ThumbsUp className="size-3.75" />
      </button>
      <button type="button" className={cn(btn, vote === "down" && "text-fg")} aria-label="Bad reply" aria-pressed={vote === "down"} onClick={() => setVote((v) => (v === "down" ? null : "down"))}>
        <ThumbsDown className="size-3.75" />
      </button>
    </div>
  )
}

/* ---------- Animated breadcrumb ---------- */

export type Crumb = { label: string; to?: () => void }
type Shown = { key: string; label: string; to?: () => void; index: number; leaving?: boolean; entering?: boolean; hidden?: Crumb[] }

/* The last path shown, so a page that mounts fresh can still animate from where the founder came from. */
let lastPath: string[] = []
let lastAt = 0
const MAX = 3
const OUT_MS = 220

/**
 * The path to the current page. New steps slide in, steps left behind slide out, and a long
 * path folds its middle into "…", which opens it back up.
 */
export function AnimatedCrumbs({ items }: { items: Crumb[] }) {
  const [open, setOpen] = useState(false)
  const focusCurrent = useRef(false)
  const currentRef = useRef<HTMLSpanElement>(null)

  const path = items.map((it, i) => `${i}:${it.label}`)
  const fold = !open && items.length > MAX + 1
  const visible: Shown[] = fold
    ? [
        { key: path[0], label: items[0].label, to: items[0].to, index: 0 },
        { key: "fold", label: "…", index: 1, hidden: items.slice(1, -2) },
        ...items.slice(-2).map((it, j) => ({ key: path[items.length - 2 + j], label: it.label, to: it.to, index: items.length - 2 + j })),
      ]
    : items.map((it, i) => ({ key: path[i], label: it.label, to: it.to, index: i }))

  const signature = path.join("|")
  // Only carry on from the previous path when this page replaced it a moment ago.
  const prev = useRef<string[]>(performance.now() - lastAt < 800 ? lastPath : [])
  useEffect(() => () => void (lastAt = performance.now()), [])
  const [motion, setMotion] = useState<{ enter: Set<string>; leave: Shown[] }>({ enter: new Set(), leave: [] })

  // Diff against the path shown before (even on another page) before the browser paints.
  useLayoutEffect(() => {
    const before = prev.current
    if (before.length) {
      const enter = new Set(path.filter((k) => !before.includes(k)))
      const leave = before.filter((k) => !path.includes(k)).map((k) => ({ key: k, label: k.slice(k.indexOf(":") + 1), index: Number(k.split(":")[0]), leaving: true }))
      if (enter.size || leave.length) setMotion({ enter, leave })
    }
    prev.current = path
    lastPath = path
    setOpen(false)
    if (focusCurrent.current) {
      currentRef.current?.focus()
      focusCurrent.current = false
    }
    const t = window.setTimeout(() => setMotion({ enter: new Set(), leave: [] }), 360)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature])

  const leaving = motion.leave
  const rows: Shown[] = [...visible, ...leaving.filter((l) => !visible.some((v) => v.key === l.key))].sort((a, b) => a.index - b.index)
  const last = items.length - 1

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center text-[13px]">
        {rows.map((r) => {
          const isCurrent = !r.leaving && r.index === last && r.key !== "fold"
          const anim: CSSProperties | undefined = r.leaving
            ? { animation: `foundry-crumb-out ${OUT_MS}ms ${EASE} both` }
            : motion.enter.has(r.key)
              ? { animation: `foundry-crumb-in 320ms ${EASE} both` }
              : undefined
          return (
            <li key={r.key} aria-hidden={r.leaving || undefined} className={cn("flex min-w-0 shrink items-center overflow-hidden whitespace-nowrap", r.index === 0 ? "shrink-0" : "", !isCurrent && r.index > 0 && "max-w-[200px]")} style={anim}>
              {r.index > 0 && <ChevronRight className="mx-1.5 size-3.25 shrink-0 text-fg-muted" aria-hidden />}
              {r.key === "fold" ? (
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  aria-label={`Show ${r.hidden?.length ?? 0} more: ${r.hidden?.map((h) => h.label).join(", ")}`}
                  className="rounded-md px-1 text-fg-muted transition-colors hover:bg-black/5 hover:text-fg dark:hover:bg-white/7"
                >
                  …
                </button>
              ) : isCurrent ? (
                <span ref={currentRef} tabIndex={-1} aria-current="page" className="truncate font-medium text-fg outline-none">
                  {r.label}
                </span>
              ) : (
                <button
                  type="button"
                  tabIndex={r.leaving ? -1 : undefined}
                  onClick={() => {
                    focusCurrent.current = true
                    r.to?.()
                  }}
                  className="truncate rounded-md text-fg-muted transition-colors hover:text-fg"
                >
                  {r.label}
                </button>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/* ---------- Text reveal ---------- */

/**
 * Words rise into place one after another, each clearing a soft blur.
 * Pass an array to set the line breaks. Delay and stagger are in seconds.
 */
export function TextReveal({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  stagger = 0.07,
  blur = 8,
  yOffset = "40%",
  duration = 0.7,
}: {
  text: string | string[]
  as?: "h1" | "h2" | "p" | "span"
  className?: string
  delay?: number
  stagger?: number
  blur?: number
  yOffset?: string
  duration?: number
}) {
  const lines = Array.isArray(text) ? text : [text]
  let n = 0
  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden>
          {line.split(" ").map((word, wi) => {
            const i = n++
            return (
              <span key={wi} className="inline-block whitespace-pre">
                <span
                  className="foundry-reveal inline-block"
                  style={
                    {
                      "--reveal-y": yOffset,
                      "--reveal-blur": `${blur}px`,
                      animation: `foundry-reveal ${duration}s ${EASE} ${delay + i * stagger}s both`,
                    } as CSSProperties
                  }
                >
                  {word}
                </span>
                {" "}
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
