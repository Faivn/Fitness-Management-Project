import {
  Flag,
  SquareCheck,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  CircleCheck,
  CircleDashed,
  Folder,
  FolderKanban,
  Plus,
  Target,
  UserRound,
  UserRoundPlus,
  X,
} from "lucide-react"
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  type Bucket,
  type Detail,
  type Goal,
  GOALS,
  goalOf,
  type Health,
  PROJECT_PROGRESS,
  type Project,
  PROJECTS,
  projectOf,
  type Task,
  TASKS,
  taskOf,
  type Who,
  ASSIGNABLE,
  sameWho,
  whoLabel,
  assigneesOf,
  shortName,
} from "@/lib/workspace"
import { AnimatedCrumbs } from "./motion"
import { doneSound, playSound } from "@/lib/sound"

type Open = (d: Detail) => void

/* ---------- Atoms ---------- */

const PERSON_TONES = ["bg-chart-3", "bg-chart-2", "bg-chart-4", "bg-chart-5", "bg-chart-1"]
/** A stable colour per person, so different people are easy to tell apart. The owner ("You") is always violet. */
export function personTone(who: Who) {
  if (who.kind === "you") return "bg-action"
  if (who.kind === "unassigned") return ""
  let h = 0
  for (const ch of who.name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return PERSON_TONES[h % PERSON_TONES.length]
}

/** Owner or assignee: a coloured person icon and a name. Profile avatars stay in the account area. */
export function Assignee({ who }: { who: Who }) {
  if (who.kind === "unassigned")
    return (
      <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-dashed border-line pr-2.5 pl-1 text-xs font-medium text-fg-muted">
        <span className="inline-flex size-4.5 items-center justify-center">
          <UserRoundPlus className="size-3" aria-hidden />
        </span>
        Unassigned
      </span>
    )
  return (
    <span className="inline-flex h-6 max-w-full items-center gap-1.5 rounded-full bg-sunken pr-2.5 pl-0.75 text-xs font-medium text-fg-secondary">
      <span className={cn("inline-flex size-4.75 shrink-0 items-center justify-center rounded-full", personTone(who))}>
        <UserRound className="size-3 text-white" aria-hidden />
      </span>
      <span className="truncate">{shortName(who)}</span>
    </span>
  )
}

/** Shared task: the lead's avatar plus a count of everyone else. No names, to stay compact. */
function AvatarPlus({ people }: { people: Who[] }) {
  return (
    <span className="flex items-center -space-x-1">
      <span className={cn("inline-flex size-5.5 shrink-0 items-center justify-center rounded-full ring-2 ring-base", personTone(people[0]))}>
        <UserRound className="size-3 text-white" aria-hidden />
      </span>
      <span className="inline-flex h-5.5 min-w-5.5 shrink-0 items-center justify-center rounded-full bg-sunken px-1 font-mono text-[10px] font-semibold text-fg-secondary ring-2 ring-base dark:bg-overlay">+{people.length - 1}</span>
    </span>
  )
}

/** One person: avatar and first name. Several: avatar and +N; clicking it lists everyone. */
export function People({ who }: { who: Who[] }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useDismiss(open, close)
  if (who.length <= 1) return <Assignee who={who[0] ?? { kind: "unassigned" }} />
  return (
    <span ref={ref} className="relative inline-flex">
      <span
        role="button"
        tabIndex={0}
        aria-label={`${who.length} assignees: ${who.map(whoLabel).join(", ")}`}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation()
          e.preventDefault()
          setOpen((o) => !o)
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.stopPropagation()
            e.preventDefault()
            setOpen((o) => !o)
          }
        }}
        className="inline-flex cursor-pointer rounded-full"
      >
        <AvatarPlus people={who} />
      </span>
      {open && (
        <span role="dialog" aria-label="Assignees" onClick={(e) => e.stopPropagation()} className="absolute top-full left-0 z-50 mt-1.5 flex w-48 cursor-default flex-col gap-0.5 rounded-xl border border-line-subtle bg-overlay p-1.5 shadow-lg">
          <span className="px-1.5 pt-0.5 pb-1 text-[11px] text-fg-muted">{who.length} assignees</span>
          {who.map((w) => (
            <span key={whoLabel(w)} className="flex h-8 items-center gap-2 px-1.5 text-[13px] text-fg">
              <PersonDot who={w} size="sm" />
              {whoLabel(w)}
            </span>
          ))}
        </span>
      )}
    </span>
  )
}

const PILL: Record<string, string> = {
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  critical: "bg-critical-bg text-critical",
  neutral: "bg-sunken text-fg-secondary",
  draft: "border-[1.5px] border-dashed border-draft-border bg-draft text-draft-fg",
  done: "bg-status-done text-white",
  progress: "bg-status-progress text-[#0b0e14]",
  todo: "bg-sunken text-fg-secondary dark:bg-raised",
  overdue: "bg-critical-solid text-white",
}

/** Task status as a solid, high-contrast pill (GitHub-style): done green, in progress amber, to do neutral. */
export function StatusPill({ status }: { status: Task["status"] }) {
  return <Pill tone={status === "Done" ? "done" : status === "In progress" ? "progress" : "todo"}>{status}</Pill>
}

export function Pill({ tone = "neutral", children }: { tone?: keyof typeof PILL; children: ReactNode }) {
  return <span className={cn("inline-flex h-5.5 shrink-0 items-center rounded-full px-2.25 text-[11px] font-medium whitespace-nowrap", PILL[tone])}>{children}</span>
}

const HEALTH: Record<Health, [string, keyof typeof PILL]> = {
  "on-track": ["On track", "success"],
  "at-risk": ["At risk", "warning"],
  behind: ["Behind", "critical"],
  done: ["Done", "success"],
  draft: ["Draft", "draft"],
}
/** Header status: a soft tint with a dot, sized to match the header controls. */
export function HealthBadge({ health }: { health: Health }) {
  const solid: Record<Health, string> = {
    "on-track": "bg-success-bg text-success",
    "at-risk": "bg-warning-bg text-warning",
    behind: "bg-critical-bg text-critical",
    done: "bg-success-bg text-success",
    draft: PILL.draft,
  }
  return (
    <span className={cn("inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-semibold whitespace-nowrap", solid[health])}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {HEALTH[health][0]}
    </span>
  )
}

export const HealthPill = ({ health }: { health: Health }) => <Pill tone={HEALTH[health][1]}>{HEALTH[health][0]}</Pill>

export function Bar({ value, tone = "action", className }: { value: number; tone?: "action" | "success" | "warning" | "critical"; className?: string }) {
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-sunken", className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div
        className={cn(
          "h-full rounded-full",
          { action: "bg-action", success: "bg-success-solid", warning: "bg-warning", critical: "bg-critical" }[tone],
        )}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
const toneOf = (h: Health) => (h === "behind" ? "critical" : h === "at-risk" ? "warning" : h === "done" ? "success" : "action")

function ViewHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <header className={cn("flex h-15 shrink-0 items-center gap-3 border-b border-line-subtle pr-32 pl-8 lg:pr-8", className)}>{children}</header>
}

function Crumbs({ items }: { items: { label: string; to?: () => void }[] }) {
  return <AnimatedCrumbs items={items} />
}

export interface Trail {
  /** The list the journey started from (Goals, Projects or Tasks). */
  rootLabel: string
  onRoot: () => void
  /** Pages visited between the list and this page, oldest first. */
  steps?: { label: string; onClick: () => void }[]
}

/** Detail header: the path taken to this page. Each earlier page is a link, so no back arrow is needed. */
function DetailHeader({ trail, current, code, icon, right }: { trail: Trail; current: string; code?: string; icon?: ReactNode; right?: ReactNode }) {
  return (
    <ViewHeader>
      {icon}
      <Crumbs items={[{ label: trail.rootLabel, to: trail.onRoot }, ...(trail.steps ?? []).map((s) => ({ label: s.label, to: s.onClick })), { label: current }]} />
      {code && <span className="ml-auto font-mono text-xs text-fg-muted">{code}</span>}
      {right && <span className="ml-auto shrink-0">{right}</span>}
    </ViewHeader>
  )
}

function Title({ children, count }: { children: ReactNode; count?: number }) {
  return (
    <h1 className="flex items-center gap-2 text-[15px] font-semibold text-fg">
      {children}
      {count !== undefined && <span className="font-mono text-xs font-normal text-fg-muted">{count}</span>}
    </h1>
  )
}

function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string; count?: number; tone?: "critical" }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex w-fit gap-1 rounded-full bg-sunken p-1 dark:bg-raised">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn("flex h-8 items-center gap-2 rounded-full px-4 text-[13px] text-fg-muted transition-colors hover:text-fg", value === o.id && "bg-raised font-medium text-fg shadow-xs dark:bg-overlay")}
        >
          {o.label}
          {o.count !== undefined &&
            (o.tone === "critical" && o.count > 0 ? (
              <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-critical-solid px-1 font-mono text-[11px] font-medium text-white">{o.count}</span>
            ) : (
              <span className="font-mono text-[11px] font-normal text-fg-muted">{o.count}</span>
            ))}
        </button>
      ))}
    </div>
  )
}

const Body = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("flex-1 overflow-y-auto px-8 pt-6 pb-10", className)}>
    <div className="mx-auto max-w-[920px] space-y-6">{children}</div>
  </div>
)

function Tile({ tint }: { tint: string }) {
  return (
    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-sunken">
      <Folder className={cn("size-3.75", tint)} aria-hidden />
    </span>
  )
}

const progressOf = (p: Project) => PROJECT_PROGRESS[p.id] ?? { done: 0, total: p.taskIds.length }
const pct = (p: Project) => {
  const { done, total } = progressOf(p)
  return total ? Math.round((done / total) * 100) : 0
}

/** A simple page in the main area: a header plus content (Team, Settings). */
export function PageView({ title, count, children }: { title: string; count?: number; children: ReactNode }) {
  return (
    <>
      <ViewHeader>
        <Title count={count}>{title}</Title>
      </ViewHeader>
      <Body className="[&>div]:max-w-[640px] [&>div]:space-y-7">{children}</Body>
    </>
  )
}

/* ---------- Pickers ---------- */

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const on = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) close()
    }
    document.addEventListener("mousedown", on)
    document.addEventListener("keydown", on)
    return () => {
      document.removeEventListener("mousedown", on)
      document.removeEventListener("keydown", on)
    }
  }, [open, close])
  return ref
}

/** A trigger with a small menu under it. */
function Dropdown({ label, trigger, triggerClass, chevronClass, children, align = "left" }: { label: string; trigger: ReactNode; triggerClass?: string; chevronClass?: string; children: (close: () => void) => ReactNode; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useDismiss(open, close)
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={cn("inline-flex items-center gap-1.5 transition-colors", triggerClass)}>
        {trigger}
        <ChevronDown className={cn("size-3.5 opacity-70", chevronClass)} aria-hidden />
      </button>
      {open && (
        <div role="menu" className={cn("absolute top-full z-50 mt-1.5 min-w-52 space-y-0.5 rounded-xl border border-line-subtle bg-overlay p-1 shadow-lg", align === "right" ? "right-0" : "left-0")}>
          {children(close)}
        </div>
      )}
    </div>
  )
}

function MenuItem({ selected, onSelect, children }: { selected?: boolean; onSelect: () => void; children: ReactNode }) {
  return (
    <button type="button" role="menuitemradio" aria-checked={!!selected} onClick={onSelect} className="flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-[13px] text-fg hover:bg-sunken">
      <span className="flex min-w-0 flex-1 items-center gap-2.5">{children}</span>
      {selected && <Check className="size-3.5 text-action" aria-hidden />}
    </button>
  )
}

function PersonDot({ who, size = "md" }: { who: Who; size?: "sm" | "md" }) {
  const s = size === "sm" ? "size-4.75" : "size-6"
  if (who.kind === "unassigned")
    return (
      <span className={cn("inline-flex shrink-0 items-center justify-center rounded-full border border-dashed border-line", s)}>
        <UserRoundPlus className="size-3 text-fg-muted" aria-hidden />
      </span>
    )
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center rounded-full", personTone(who), s)}>
      <UserRound className={cn("text-white", size === "sm" ? "size-3" : "size-3.5")} aria-hidden />
    </span>
  )
}

/** Avatar and name, with no label or card around it. */
export function Person({ who }: { who: Who }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-medium text-fg">
      <PersonDot who={who} />
      {shortName(who)}
    </span>
  )
}

/** Owner or assignee chip; the menu reassigns it to anyone on the team. */
export function OwnerPicker({ value, onChange }: { value: Who; onChange: (w: Who) => void }) {
  return (
    <Dropdown
      label={`Assigned to ${whoLabel(value)}. Change`}
      triggerClass={cn("h-7 rounded-full pr-2.5 pl-1 text-xs font-medium", value.kind === "unassigned" ? "border border-dashed border-line text-fg-muted hover:text-fg" : "bg-sunken text-fg-secondary hover:text-fg")}
      trigger={
        <>
          <PersonDot who={value} size="sm" />
          {shortName(value)}
        </>
      }
    >
      {(close) =>
        ASSIGNABLE.map((w) => (
          <MenuItem
            key={whoLabel(w)}
            selected={sameWho(w, value)}
            onSelect={() => {
              onChange(w)
              close()
            }}
          >
            <PersonDot who={w} size="sm" />
            {whoLabel(w)}
          </MenuItem>
        ))
      }
    </Dropdown>
  )
}

/** Task assignees: tick as many people as are working on it. */
export function AssigneesPicker({ value, onChange }: { value: Who[]; onChange: (w: Who[]) => void }) {
  const people = value.filter((w) => w.kind !== "unassigned")
  const toggle = (w: Who) => {
    if (w.kind === "unassigned") return onChange([])
    onChange(people.some((p) => sameWho(p, w)) ? people.filter((p) => !sameWho(p, w)) : [...people, w])
  }
  return (
    <Dropdown
      label={`Assigned to ${people.length ? people.map(whoLabel).join(", ") : "nobody"}. Change`}
      triggerClass={cn("h-7 rounded-full pr-2.5 pl-1 text-xs font-medium", people.length ? "bg-sunken text-fg-secondary hover:text-fg" : "border border-dashed border-line text-fg-muted hover:text-fg")}
      trigger={
        people.length > 1 ? (
          <AvatarPlus people={people} />
        ) : (
          <>
            <PersonDot who={people[0] ?? { kind: "unassigned" }} size="sm" />
            {people[0] ? shortName(people[0]) : "Unassigned"}
          </>
        )
      }
    >
      {() => (
        <>
          <p className="px-2.5 pt-1.5 pb-1 text-[11px] text-fg-muted">Select everyone working on this</p>
          {ASSIGNABLE.map((w) => (
            <MenuItem key={whoLabel(w)} selected={w.kind === "unassigned" ? people.length === 0 : people.some((p) => sameWho(p, w))} onSelect={() => toggle(w)}>
              <PersonDot who={w} size="sm" />
              {whoLabel(w)}
            </MenuItem>
          ))}
        </>
      )}
    </Dropdown>
  )
}

const statusTone = (s: string): keyof typeof PILL => (s === "Done" ? "done" : s === "In progress" ? "progress" : "todo")

export function StatusPicker<T extends string>({ value, options, onChange }: { value: T; options: readonly T[]; onChange: (s: T) => void }) {
  return (
    <Dropdown
      label={`Status ${value}. Change`}
      triggerClass={cn("h-7 rounded-full px-2.5 text-xs font-medium", statusTone(value) === "todo" ? "bg-sunken text-fg-secondary hover:text-fg" : PILL[statusTone(value)])}
      trigger={
        <>
          <span className={cn("size-2 rounded-full", statusTone(value) === "todo" ? "border-[1.5px] border-current" : "bg-current")} aria-hidden />
          {value}
        </>
      }
    >
      {(close) =>
        options.map((o) => (
          <MenuItem
            key={o}
            selected={o === value}
            onSelect={() => {
              if (o === "Done" && value !== "Done") playSound(doneSound)
              onChange(o)
              close()
            }}
          >
            <span className={cn("size-2.5 rounded-full", { done: "bg-status-done", progress: "bg-status-progress", todo: "border border-line-strong" }[statusTone(o) as "done"])} aria-hidden />
            {o}
          </MenuItem>
        ))
      }
    </Dropdown>
  )
}

const PRIORITY_DOT: Record<string, string> = { High: "text-critical", Medium: "text-warning", Low: "text-fg-muted" }
const PRIORITIES = ["High", "Medium", "Low"] as const
/** Priority, styled and behaving like the owner and status chips beside it. */
function PriorityChip({ priority, onChange }: { priority: string; onChange?: (p: (typeof PRIORITIES)[number]) => void }) {
  const [value, setValue] = useState(priority)
  return (
    <Dropdown
      label={`${value} priority. Change`}
      triggerClass="h-7 rounded-full bg-sunken pr-2.5 pl-2.5 text-xs font-medium text-fg-secondary hover:text-fg"
      trigger={
        <>
          <Flag className={cn("size-3.25", PRIORITY_DOT[value])} aria-hidden />
          {value} priority
        </>
      }
    >
      {(close) =>
        PRIORITIES.map((o) => (
          <MenuItem
            key={o}
            selected={o === value}
            onSelect={() => {
              setValue(o)
              onChange?.(o)
              close()
            }}
          >
            <Flag className={cn("size-3.5", PRIORITY_DOT[o])} aria-hidden />
            {o}
          </MenuItem>
        ))
      }
    </Dropdown>
  )
}

/** Circular progress with the percentage, or an icon, in the middle. */
export function ProgressRing({ value, size = 44, stroke = 4, tone = "action", children }: { value: number; size?: number; stroke?: number; tone?: ReturnType<typeof toneOf>; children?: ReactNode }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const colour = { action: "stroke-action", success: "stroke-success-solid", warning: "stroke-warning", critical: "stroke-critical" }[tone]
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-line-subtle" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round" className={cn(colour, "transition-[stroke-dashoffset] duration-700")} strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">{children ?? <span className="font-mono text-[11px] font-medium text-fg">{value}%</span>}</span>
    </span>
  )
}

/** Borderless surface: the fill alone separates it from the page. */
const CARD = "rounded-2xl bg-sunken dark:bg-raised"

/* ---------- Goals ---------- */

export interface DraftPlan {
  goal: Goal
  projects: string[]
}

/** Revolut-style goal card: a progress ring around the goal icon, the outcome, then the essentials. */
function GoalTile({ g, draft, projects, onOpen }: { g: Goal; draft?: boolean; projects: number; onOpen?: () => void }) {
  const tracked = !draft && g.progress !== null
  return (
    <article
      onClick={onOpen}
      className={cn(
        "flex flex-col gap-5 p-5 text-left transition-colors",
        draft ? "rounded-2xl border-[1.5px] border-dashed border-draft-border bg-draft" : cn(CARD, "hover:bg-black/5 dark:hover:bg-white/6"),
        onOpen && "cursor-pointer",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        {tracked ? (
          <ProgressRing value={g.progress ?? 0} size={48} tone={toneOf(g.health)}>
            <Target className="size-4.5 text-fg" aria-hidden />
          </ProgressRing>
        ) : (
          <span className="inline-flex size-12 items-center justify-center rounded-full border-[1.5px] border-dashed border-draft-border bg-raised">
            <Target className="size-4.5 text-draft-fg" aria-hidden />
          </span>
        )}
        <HealthPill health={draft ? "draft" : g.health} />
      </div>
      <div className="space-y-1">
        <p className="text-[13px] text-fg-muted">{g.title}</p>
        <p className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-fg">{g.metric}</p>
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-muted">
        {tracked ? <span className="font-mono text-fg-secondary">{g.progress}%</span> : <span className="text-draft-fg">Tracked after approval</span>}
        <span className="flex items-center gap-1">
          <FolderKanban className="size-3.5" aria-hidden />
          {projects} {draft ? "drafts" : "projects"}
        </span>
        <span className="flex items-center gap-1">
          <CalendarDays className="size-3.5" aria-hidden />
          {g.deadline.split(" · ")[0]}
        </span>
      </div>
    </article>
  )
}

export function GoalsView({ draft, approved, onOpen, onNew }: { draft?: DraftPlan; approved?: Goal; onOpen: Open; onNew: () => void }) {
  const live = [...(approved ? [approved] : []), ...GOALS]
  return (
    <>
      <ViewHeader>
        <Title count={live.length + (draft ? 1 : 0)}>Goals</Title>
        <span className="flex-1" />
        <Button onClick={onNew}>
          <Plus /> New goal
        </Button>
      </ViewHeader>
      <Body>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {draft && <GoalTile g={draft.goal} draft projects={draft.projects.length} />}
          {live.map((g) => (
            <GoalTile key={g.id} g={g} projects={g.projectIds.length || g.projectCountOnly || 0} onOpen={g.id === "new" ? undefined : () => onOpen({ kind: "goal", id: g.id })} />
          ))}
        </div>
      </Body>
    </>
  )
}

function TaskLine({ t, onOpen, indent }: { t: Task; onOpen: Open; indent?: boolean }) {
  const done = t.status === "Done"
  const checks = t.checklist?.length ? `${t.checklist.filter((c) => c.done).length}/${t.checklist.length}` : null
  return (
    <button
      type="button"
      onClick={() => onOpen({ kind: "task", id: t.id })}
      className={cn("flex w-full items-center gap-3 border-b border-line-subtle bg-base py-2.5 pr-4 text-left hover:bg-sunken/70", indent ? "pl-18" : "pl-4")}
    >
      {done ? <CircleCheck className="size-4 shrink-0 text-success-solid" aria-hidden /> : <Circle className="size-4 shrink-0 text-fg-muted" aria-hidden />}
      <span className={cn("min-w-0 flex-1 truncate text-[13px] text-fg", done && "text-fg-muted line-through")}>{t.title}</span>
      {checks && <span className="font-mono text-[11px] text-fg-muted">{checks}</span>}
      <People who={assigneesOf(t)} />
      <span className={cn("w-20 text-right text-xs", t.bucket === "Overdue" ? "font-medium text-critical" : "text-fg-muted")}>{t.due}</span>
    </button>
  )
}

export function GoalDetailView({ id, onOpen, trail }: { id: string; onOpen: Open; trail: Trail }) {
  const g = goalOf(id) ?? GOALS[0]
  const milestones = g.milestones?.length ? g.milestones : [{ id: "all", title: "Milestone 1", projectIds: g.projectIds }]
  const [mid, setMid] = useState(milestones[0].id)
  const milestone = milestones.find((m) => m.id === mid) ?? milestones[0]
  const projects = milestone.projectIds.map((p) => projectOf(p)!).filter(Boolean)
  const [open, setOpen] = useState<string | null>(projects[0]?.id ?? null)
  const done = projects.reduce((n, p) => n + progressOf(p).done, 0)
  const total = projects.reduce((n, p) => n + progressOf(p).total, 0)
  return (
    <>
      <DetailHeader trail={trail} current={g.title} icon={<Target className="size-4 text-fg-secondary" aria-hidden />} right={<HealthBadge health={g.health} />} />
      <Body>
        <div className="space-y-4">
          <p className="text-xs text-fg-muted">Approved · v1 · saved 1 Dec 2026</p>
          <div className="flex">
              <Dropdown
                label={`${milestone.title}. Switch milestone`}
                triggerClass="-ml-2 gap-2 rounded-xl px-2 py-1 text-fg hover:bg-sunken dark:hover:bg-raised"
                chevronClass="size-6 opacity-60"
                trigger={<span className="font-heading text-3xl font-semibold tracking-[-0.02em] md:text-4xl">{milestone.title}</span>}
              >
                {(close) =>
                  milestones.map((m) => (
                    <MenuItem
                      key={m.id}
                      selected={m.id === milestone.id}
                      onSelect={() => {
                        setMid(m.id)
                        setOpen(m.projectIds[0] ?? null)
                        close()
                      }}
                    >
                      <span className="flex-1">{m.title}</span>
                      <span className="text-xs text-fg-muted">{m.projectIds.length} projects</span>
                    </MenuItem>
                  ))
                }
              </Dropdown>
          </div>
          <p className="max-w-[60ch] text-sm text-fg-muted">{g.outcome}</p>
          <div className="flex items-center gap-2 pt-1">
            <span className="inline-flex h-9 items-center gap-2 rounded-full bg-sunken pr-3.5 pl-1.5 dark:bg-raised">
              <Person who={g.owner} />
            </span>
            <span className="inline-flex h-9 items-center gap-2 rounded-full bg-sunken pr-3.5 pl-1.5 dark:bg-raised" aria-label={`${g.progress ?? 0}% complete`}>
              <ProgressRing value={g.progress ?? 0} size={24} stroke={3} tone={toneOf(g.health)}>
                <span />
              </ProgressRing>
              <span className="font-mono text-[13px] font-medium text-fg">{g.progress ?? 0}%</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Success metric", g.successMetric, Target],
            ["Deadline", g.deadline, CalendarDays],
          ].map(([l, v, I]) => {
            const Icon = I as typeof Target
            return (
              <div key={l as string} className={cn(CARD, "flex items-start gap-3 p-4")}>
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-base dark:bg-sunken">
                  <Icon className="size-3.75 text-fg-secondary" aria-hidden />
                </span>
                <span className="min-w-0 space-y-0.5">
                  <span className="block text-xs text-fg-muted">{l as string}</span>
                  <span className="block text-[13px] font-medium text-fg">{v as string}</span>
                </span>
              </div>
            )
          })}
        </div>
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-fg">Projects and tasks</h2>
            <span className="ml-auto flex items-center gap-3 text-xs text-fg-muted">
              <span className="flex items-center gap-1.5">
                <FolderKanban className="size-3.5" aria-hidden />
                {projects.length} {projects.length === 1 ? "project" : "projects"}
              </span>
              <span className="flex items-center gap-1.5" aria-label={`${done} of ${total} tasks done`}>
                <SquareCheck className="size-3.5" aria-hidden />
                <span className="font-mono">
                  {done}/{total}
                </span>
              </span>
            </span>
          </div>
          {projects.length === 0 ? (
            <div className={cn(CARD, "flex items-center gap-3 px-4 py-5 text-[13px] text-fg-muted")}>
              <FolderKanban className="size-4" aria-hidden />
              No projects in {milestone.title} yet. Ask Foundry to plan this milestone.
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-line-subtle bg-raised">
              {projects.map((p) => {
                const isOpen = open === p.id
                const prog = progressOf(p)
                return (
                  <div key={p.id}>
                    <div className="flex items-center gap-3 border-b border-line-subtle px-4 py-3">
                      <button type="button" onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} ${p.name}`} className="text-fg-muted hover:text-fg">
                        {isOpen ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
                      </button>
                      <Tile tint={p.tint} />
                      <button type="button" onClick={() => onOpen({ kind: "project", id: p.id })} className="min-w-0 flex-1 text-left">
                        <span className="block truncate text-sm font-medium text-fg hover:underline">{p.name}</span>
                        <span className="text-xs text-fg-muted">Due {p.deadline}</span>
                      </button>
                      <Assignee who={p.owner} />
                      <span className="w-9 font-mono text-xs text-fg-muted">
                        {prog.done}/{prog.total}
                      </span>
                      <Bar value={pct(p)} tone={toneOf(p.health)} className="w-20" />
                      <span className="w-9 text-right font-mono text-xs text-fg-secondary">{pct(p)}%</span>
                    </div>
                    {isOpen && p.taskIds.map((tid) => taskOf(tid)).filter((t): t is Task => !!t).map((t) => <TaskLine key={t.id} t={t} onOpen={onOpen} indent />)}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </Body>
    </>
  )
}

/* ---------- Projects ---------- */

const PROJECT_COLS = "grid grid-cols-[minmax(0,1fr)_88px_124px_72px_44px_104px] items-center gap-3"

export function ProjectsView({ draft, onOpen }: { draft?: DraftPlan; onOpen: Open }) {
  const byGoal = GOALS.filter((g) => PROJECTS.some((p) => p.goalId === g.id))
  return (
    <>
      <ViewHeader>
        <Title count={PROJECTS.length}>Projects</Title>
        <span className="flex-1" />
        <Button>
          <Plus /> New project
        </Button>
      </ViewHeader>
      <Body>
        {byGoal.map((g) => (
          <section key={g.id} className="space-y-2">
            <button type="button" onClick={() => onOpen({ kind: "goal", id: g.id })} className="flex items-center gap-2 text-left">
              <Target className="size-3.75 text-fg-secondary" aria-hidden />
              <span className="text-[13px] font-semibold text-fg hover:underline">{g.title}</span>
              <span className="text-[13px] text-fg-muted">· {g.metric}</span>
              <HealthPill health={g.health} />
            </button>
            <div className="overflow-hidden rounded-xl border border-line-subtle bg-raised">
              <div className={cn(PROJECT_COLS, "h-9 border-b border-line-subtle px-4 text-xs text-fg-muted")}>
                <span>Project</span>
                <span>Status</span>
                <span>Owner</span>
                <span>Deadline</span>
                <span>Tasks</span>
                <span>Progress</span>
              </div>
              {PROJECTS.filter((p) => p.goalId === g.id).map((p) => {
                const prog = progressOf(p)
                return (
                  <button key={p.id} type="button" onClick={() => onOpen({ kind: "project", id: p.id })} className={cn(PROJECT_COLS, "w-full border-b border-line-subtle px-4 py-3 text-left last:border-b-0 hover:bg-sunken/60")}>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Tile tint={p.tint} />
                      <span className="truncate text-[13px] font-medium text-fg">{p.name}</span>
                    </span>
                    <span>
                      <HealthPill health={p.health} />
                    </span>
                    <span className="min-w-0">
                      <Assignee who={p.owner} />
                    </span>
                    <span className={cn("text-[13px]", p.health === "behind" ? "text-critical" : "text-fg-secondary")}>{p.deadline}</span>
                    <span className="font-mono text-xs text-fg-muted">
                      {prog.done}/{prog.total}
                    </span>
                    <span className="flex items-center gap-2">
                      <Bar value={pct(p)} tone={toneOf(p.health)} className="w-14" />
                      <span className="font-mono text-xs text-fg-secondary">{pct(p)}%</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}

        {draft && (
          <section className="space-y-2">
            <div className="flex items-center gap-2">
              <Target className="size-3.75 text-draft-fg" aria-hidden />
              <span className="text-[13px] font-semibold text-fg">{draft.goal.title}</span>
              <span className="text-[13px] text-fg-muted">· {draft.goal.metric}</span>
              <Pill tone="draft">Draft</Pill>
            </div>
            <div className="overflow-hidden rounded-xl border-[1.5px] border-dashed border-draft-border bg-draft">
              {draft.projects.map((n) => (
                <div key={n} className={cn(PROJECT_COLS, "border-b border-draft-border/40 px-4 py-3 last:border-b-0")}>
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex size-7 items-center justify-center rounded-md bg-raised">
                      <Folder className="size-3.75 text-draft-fg" aria-hidden />
                    </span>
                    <span className="truncate text-[13px] font-medium text-fg">{n}</span>
                  </span>
                  <span>
                    <Pill tone="draft">Draft</Pill>
                  </span>
                  <span>
                    <Assignee who={{ kind: "unassigned" }} />
                  </span>
                  <span className="text-[13px] text-fg-muted">No date</span>
                  <span className="font-mono text-xs text-fg-muted">—</span>
                  <span className="text-xs text-fg-muted">Not tracked</span>
                </div>
              ))}
            </div>
            <p className="flex items-center gap-1.5 text-xs text-fg-muted">
              <CircleDashed className="size-3.5 text-draft-fg" aria-hidden />
              Draft projects come from the Launch plan conversation. They join your workspace when the plan is approved.
            </p>
          </section>
        )}
      </Body>
    </>
  )
}

const TASK_COLS = "grid grid-cols-[minmax(0,1fr)_92px_64px_124px_84px_56px] items-center gap-3"

function TaskTable({ tasks, onOpen, groups, showProject = true }: { tasks: Task[]; onOpen: Open; groups?: Bucket[]; showProject?: boolean }) {
  const rows = (list: Task[]) =>
    list.map((t) => {
      const done = t.status === "Done"
      const checks = t.checklist ? `${t.checklist.filter((c) => c.done).length}/${t.checklist.length}` : "—"
      return (
        <button key={t.id} type="button" onClick={() => onOpen({ kind: "task", id: t.id })} className={cn(TASK_COLS, "w-full px-3 py-3.5 text-left transition-colors hover:bg-sunken/70 dark:hover:bg-raised")}>
          <span className="flex min-w-0 items-center gap-2.5">
            {done ? <CircleCheck className="size-4 shrink-0 text-success-solid" aria-hidden /> : <Circle className="size-4 shrink-0 text-fg-muted" aria-hidden />}
            <span className="flex min-w-0 flex-col">
              <span className={cn("truncate text-[13px] font-medium text-fg", done && "text-fg-muted line-through")}>{t.title}</span>
              {showProject && (
                <span className="flex items-center gap-1 truncate text-xs text-fg-muted">
                  <Folder className="size-3" aria-hidden />
                  {projectOf(t.projectId)?.name}
                </span>
              )}
            </span>
          </span>
          <span>
            <StatusPill status={t.status} />
          </span>
          <span className="text-[13px] text-fg-secondary">{t.priority}</span>
          <span className="min-w-0">
            <People who={assigneesOf(t)} />
          </span>
          <span className={cn("text-[13px]", t.bucket === "Overdue" ? "font-medium text-critical" : "text-fg-secondary")}>{t.bucket === "Overdue" ? "2 days late" : t.due}</span>
          <span className="font-mono text-xs text-fg-muted">{checks}</span>
        </button>
      )
    })
  return (
    <div>
      <div className={cn(TASK_COLS, "h-9 border-b border-line-subtle px-3 text-xs text-fg-muted")}>
        <span>Task</span>
        <span>Status</span>
        <span>Priority</span>
        <span>Assignee</span>
        <span>Due</span>
        <span>Checklist</span>
      </div>
      {groups ? (
        groups.map((b) => {
          const list = tasks.filter((t) => t.bucket === b)
          if (!list.length) return null
          return (
            <section key={b} className="pt-6 not-first-of-type:mt-4 not-first-of-type:border-t not-first-of-type:border-line-subtle">
              <h3 className="flex items-center gap-2 px-3 pb-1.5">
                <span className={cn("text-[13px] font-semibold", b === "Overdue" ? "text-critical" : "text-fg")}>{b}</span>
                <span className="font-mono text-xs text-fg-muted">{list.length}</span>
              </h3>
              <div>{rows(list)}</div>
            </section>
          )
        })
      ) : (
        <div className="divide-y divide-line-subtle pt-2">{rows(tasks)}</div>
      )}
    </div>
  )
}

/** Everyone helping on a project besides its owner: add several at once, remove any. */
function ContributorsCard({ owner, value, onChange }: { owner: Who; value: Who[]; onChange: (w: Who[]) => void }) {
  const options = ASSIGNABLE.filter((w) => w.kind !== "unassigned" && !sameWho(w, owner))
  const has = (w: Who) => value.some((v) => sameWho(v, w))
  return (
    <div className={cn(CARD, "space-y-2.5 p-4")}>
      <div className="flex h-6 items-center gap-1.5">
        <p className="text-xs text-fg-muted">Contributors</p>
        {value.length > 0 && <span className="font-mono text-[11px] text-fg-muted">{value.length}</span>}
        <span className="ml-auto">
          <Dropdown align="right" label="Add contributors" triggerClass="h-6 rounded-full px-1.5 text-xs text-fg-muted hover:bg-black/5 hover:text-fg dark:hover:bg-white/7" chevronClass="hidden" trigger={<Plus className="size-3.5" aria-hidden />}>
            {() => (
              <>
                <p className="px-2.5 pt-1.5 pb-1 text-[11px] text-fg-muted">Select everyone helping on this</p>
                {options.map((w) => (
                  <MenuItem key={whoLabel(w)} selected={has(w)} onSelect={() => onChange(has(w) ? value.filter((v) => !sameWho(v, w)) : [...value, w])}>
                    <PersonDot who={w} size="sm" />
                    {whoLabel(w)}
                  </MenuItem>
                ))}
              </>
            )}
          </Dropdown>
        </span>
      </div>
      {value.length ? (
        <div className="flex flex-wrap gap-1.5">
          {value.map((w) => (
            <span key={whoLabel(w)} className="group inline-flex h-7 items-center gap-1.5 rounded-full bg-base pr-1 pl-1 text-xs font-medium text-fg-secondary dark:bg-sunken">
              <PersonDot who={w} size="sm" />
              {shortName(w)}
              <button
                type="button"
                aria-label={`Remove ${whoLabel(w)}`}
                onClick={() => onChange(value.filter((v) => !sameWho(v, w)))}
                className="inline-flex size-5 items-center justify-center rounded-full text-fg-muted opacity-60 transition-opacity group-hover:opacity-100 hover:bg-black/5 hover:text-fg focus-visible:opacity-100 dark:hover:bg-white/7"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p className="flex min-h-7 items-center text-[13px] text-fg-muted">No contributors yet</p>
      )}
    </div>
  )
}

const PROJECT_STATUSES = ["Not started", "In progress", "Done"] as const
const TASK_STATUSES = ["To do", "In progress", "Done"] as const

export function ProjectDetailView({ id, onOpen, trail }: { id: string; onOpen: Open; trail: Trail }) {
  const p = projectOf(id) ?? PROJECTS[0]
  const [owner, setOwner] = useState<Who>(p.owner)
  const [status, setStatus] = useState(p.status)
  const [contributors, setContributors] = useState<Who[]>(p.contributors)
  const tasks = p.taskIds.map((t) => taskOf(t)).filter((t): t is Task => !!t)
  return (
    <>
      <DetailHeader trail={trail} current={p.name} code={p.code} />
      <Body>
        <div className="space-y-3">
          <h2 className="font-heading text-3xl font-semibold tracking-[-0.015em] text-fg">{p.name}</h2>
          <p className="text-sm text-fg-muted">{p.outcome}</p>
          <div className="flex flex-wrap items-center gap-2">
            <OwnerPicker
              value={owner}
              onChange={(w) => {
                p.owner = w
                setOwner(w)
              }}
            />
            <StatusPicker
              value={status as (typeof PROJECT_STATUSES)[number]}
              options={PROJECT_STATUSES}
              onChange={(s) => {
                p.status = s
                setStatus(s)
              }}
            />
            <PriorityChip priority={p.priority} onChange={(v) => (p.priority = v)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <ContributorsCard
            owner={owner}
            value={contributors}
            onChange={(ws) => {
              p.contributors = ws
              setContributors(ws)
            }}
          />
          <div className={cn(CARD, "space-y-2.5 p-4")}>
            <p className="flex h-6 items-center text-xs text-fg-muted">Deadline</p>
            <p className="flex min-h-7 items-center gap-1.5 text-[13px] font-medium text-fg">
              <CalendarDays className="size-3.75 text-fg-muted" aria-hidden />
              {p.deadline}
              {p.window && <span className="font-normal text-fg-muted">· window {p.window}</span>}
            </p>
          </div>
        </div>
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-fg">Tasks</h3>
            <span className="text-xs text-fg-muted">
              {tasks.filter((t) => t.status === "Done").length} of {tasks.length} done
            </span>
            <Button variant="ghost" size="sm" className="ml-auto">
              <Plus /> Add task
            </Button>
          </div>
          <TaskTable tasks={tasks} onOpen={onOpen} showProject={false} />
        </section>
      </Body>
    </>
  )
}

/* ---------- Tasks ---------- */

type TaskView = "overdue" | "today" | "upcoming" | "all"

export function TasksView({ onOpen }: { onOpen: Open }) {
  const [view, setView] = useState<TaskView>("all")
  const count = (b: Bucket) => TASKS.filter((t) => t.bucket === b).length
  const filtered = view === "all" ? TASKS : TASKS.filter((t) => t.bucket.toLowerCase() === view)
  return (
    <>
      <ViewHeader>
        <Title count={TASKS.length}>Tasks</Title>
        <span className="flex-1" />
        <Button>
          <Plus /> New task
        </Button>
      </ViewHeader>
      <Body>
        <Segmented
          label="Task views"
          value={view}
          onChange={setView}
          options={[
            { id: "overdue", label: "Overdue", count: count("Overdue"), tone: "critical" },
            { id: "today", label: "Today", count: count("Today") },
            { id: "upcoming", label: "Upcoming", count: count("Upcoming") },
            { id: "all", label: "All tasks", count: TASKS.length },
          ]}
        />
        <TaskTable tasks={filtered} onOpen={onOpen} groups={view === "all" ? ["Overdue", "Today", "Upcoming", "Done"] : undefined} />
      </Body>
    </>
  )
}

export function TaskDetailView({ id, onOpen, trail }: { id: string; onOpen: Open; trail: Trail }) {
  const t = taskOf(id) ?? TASKS[0]
  const p = projectOf(t.projectId)!
  const [assignees, setAssignees] = useState<Who[]>(() => assigneesOf(t).filter((w) => w.kind !== "unassigned"))
  const [status, setStatus] = useState(t.status)
  const [items, setItems] = useState(() => (t.checklist ?? []).map((c) => ({ ...c })))
  const [adding, setAdding] = useState(false)
  const [draftItem, setDraftItem] = useState("")
  const late = t.bucket === "Overdue" && status !== "Done"
  const saveItems = (next: typeof items) => {
    t.checklist = next
    setItems(next)
  }
  /** Commas split the input into separate items, so several can be added at once. */
  const addItems = () => {
    const parts = draftItem
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
    if (parts.length) saveItems([...items, ...parts.map((text) => ({ text, done: false }))])
    setDraftItem("")
  }
  const prop = (label: string, value: ReactNode) => (
    <div className="flex min-h-11.5 items-center gap-3 border-b border-line-subtle px-4 last:border-b-0">
      <span className="w-30 shrink-0 text-[13px] text-fg-muted">{label}</span>
      <span className="flex min-w-0 items-center gap-2 text-[13px] text-fg">{value}</span>
    </div>
  )
  const Section = ({ title, meta, action, children }: { title: string; meta?: string; action?: ReactNode; children: ReactNode }) => (
    <section className="space-y-3 border-t border-line-subtle pt-6">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-fg">
        {title}
        {meta && <span className="font-mono text-xs font-normal text-fg-muted">{meta}</span>}
        {action && <span className="ml-auto">{action}</span>}
      </h3>
      {children}
    </section>
  )
  return (
    <>
      <DetailHeader trail={trail} current={t.title} code={t.code} />
      <Body>
        <div className="space-y-3">
          <h2 className="font-heading text-[28px] font-semibold tracking-[-0.015em] text-fg">{t.title}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <AssigneesPicker
              value={assignees}
              onChange={(ws) => {
                t.assignee = ws[0] ?? { kind: "unassigned" }
                t.also = ws.slice(1)
                setAssignees(ws)
              }}
            />
            <StatusPicker
              value={status}
              options={TASK_STATUSES}
              onChange={(s) => {
                t.status = s
                setStatus(s)
              }}
            />
            <PriorityChip priority={t.priority} onChange={(v) => (t.priority = v)} />
            {late && <span className={cn("inline-flex h-7 items-center rounded-full px-2.75 text-xs font-medium", PILL.overdue)}>Overdue</span>}
          </div>
        </div>
        <div className="overflow-hidden rounded-xl bg-sunken dark:bg-raised">
          {prop(
            "Project",
            <button type="button" onClick={() => onOpen({ kind: "project", id: p.id })} className="flex items-center gap-1.5 hover:underline">
              <Folder className={cn("size-3.5", p.tint)} aria-hidden />
              {p.name}
            </button>,
          )}
          {prop("Due", <span className={cn(late && "font-medium text-critical")}>{t.due}</span>)}
        </div>
        {t.description && (
          <Section title="Description">
            <p className="text-sm leading-relaxed text-fg-secondary">{t.description}</p>
          </Section>
        )}
        <Section
          title="Checklist"
          meta={items.length ? `${items.filter((c) => c.done).length}/${items.length}` : undefined}
          action={
            <Button variant="ghost" size="icon-sm" aria-label="Add checklist items" onClick={() => setAdding(true)}>
              <Plus />
            </Button>
          }
        >
          {items.length > 0 || adding ? (
            <ul className="overflow-hidden rounded-xl border border-line-subtle">
              {items.map((c, i) => (
                <li key={`${c.text}-${i}`} className="border-b border-line-subtle last:border-b-0">
                  <label className="grid min-h-11 cursor-pointer grid-cols-[18px_minmax(0,1fr)] items-center gap-3 px-4 text-sm hover:bg-sunken/60">
                    <input type="checkbox" className="peer sr-only" checked={c.done} onChange={() => {
                        if (!c.done) playSound(doneSound)
                        saveItems(items.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))
                      }} />
                    <span className={cn("inline-flex size-4.5 items-center justify-center rounded-[5px] border border-line-strong peer-focus-visible:ring-2 peer-focus-visible:ring-ring", c.done && "border-status-done bg-status-done")}>
                      {c.done && <Check className="size-3 text-white" strokeWidth={3} />}
                    </span>
                    <span className={cn("text-fg", c.done && "text-fg-muted line-through")}>{c.text}</span>
                  </label>
                </li>
              ))}
              {adding && (
                <li className="grid min-h-11 grid-cols-[18px_minmax(0,1fr)] items-center gap-3 px-4">
                  <Plus className="size-4 text-fg-muted" aria-hidden />
                  <input
                    autoFocus
                    value={draftItem}
                    onChange={(e) => setDraftItem(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addItems()
                      } else if (e.key === "Escape") {
                        setDraftItem("")
                        setAdding(false)
                      }
                    }}
                    onBlur={() => {
                      addItems()
                      setAdding(false)
                    }}
                    placeholder="Add items, separated by commas"
                    aria-label="New checklist items, separated by commas"
                    className="h-11 w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-muted"
                  />
                </li>
              )}
            </ul>
          ) : (
            <p className="text-[13px] text-fg-muted">No checklist yet.</p>
          )}
        </Section>
        {t.activity && (
          <Section title="Activity">
            <ul>
              {t.activity.map((a) => (
                <li key={a.text} className="flex items-center gap-4 border-b border-line-subtle py-3.5 text-[13px] last:border-b-0">
                  <span className="w-14 shrink-0 font-mono text-xs text-fg-muted">{a.when}</span>
                  {a.draft && <CircleDashed className="size-3.5 shrink-0 text-draft-fg" aria-hidden />}
                  <span className="text-fg-secondary">
                    {a.text}
                    {a.draft && " · in draft"}
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </Body>
    </>
  )
}
