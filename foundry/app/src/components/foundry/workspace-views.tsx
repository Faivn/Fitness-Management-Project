import {
  ArrowLeft,
  CalendarDays,
  Check,
  CircleAlert,
  CircleDot,
  CircleX,
  EyeOff,
  Layers,
  MessageSquare,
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
} from "lucide-react"
import { type ReactNode, useState } from "react"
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
} from "@/lib/workspace"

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
      <span className="truncate">{who.kind === "you" ? "You" : who.name}</span>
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
  todo: "border border-line bg-raised text-fg-secondary",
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

function ViewHeader({ children }: { children: ReactNode }) {
  return <header className="flex h-15 shrink-0 items-center gap-3 border-b border-line-subtle px-8">{children}</header>
}

function Crumbs({ items, onOpen }: { items: { label: string; to?: () => void }[]; onOpen?: Open }) {
  void onOpen
  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[13px]">
      {items.map((it, i) => (
        <span key={it.label} className="flex min-w-0 items-center gap-1.5">
          {i > 0 && <ChevronRight className="size-3.25 shrink-0 text-fg-muted" aria-hidden />}
          {it.to ? (
            <button type="button" onClick={it.to} className="truncate text-fg-muted hover:text-fg hover:underline">
              {it.label}
            </button>
          ) : (
            <span className="truncate font-medium text-fg">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

export interface Trail {
  /** The list the journey started from (Goals, Projects or Tasks). */
  rootLabel: string
  onRoot: () => void
  /** Retrace one step, when this page was opened from another detail page. */
  onBack?: () => void
}

/** Detail header: an optional back arrow, then "Root › Current". No extra lineage crumbs. */
function DetailHeader({ trail, current, code }: { trail: Trail; current: string; code?: string }) {
  return (
    <ViewHeader>
      {trail.onBack && (
        <Button variant="ghost" size="icon-sm" className="-ml-2" onClick={trail.onBack} aria-label="Back">
          <ArrowLeft />
        </Button>
      )}
      <Crumbs items={[{ label: trail.rootLabel, to: trail.onRoot }, { label: current }]} />
      {code && <span className="ml-auto font-mono text-xs text-fg-muted">{code}</span>}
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
    <div role="tablist" aria-label={label} className="flex w-fit gap-0.5 rounded-full bg-sunken p-0.75">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn("flex h-7 items-center gap-1.5 rounded-full px-3 text-[13px] text-fg-muted transition-colors hover:text-fg", value === o.id && "bg-raised font-medium text-fg shadow-xs")}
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

/* ---------- Goals ---------- */

export interface DraftPlan {
  goal: Goal
  projects: string[]
}

function GoalCard({ g, draft, onOpen }: { g: Goal; draft?: boolean; onOpen?: () => void }) {
  const projects = g.projectIds.map((id) => projectOf(id)?.name ?? id)
  return (
    <article
      className={cn(
        "space-y-4 rounded-xl border p-5 transition-colors",
        draft ? "border-[1.5px] border-dashed border-draft-border bg-draft" : "border-line-subtle bg-raised hover:border-line",
        onOpen && "cursor-pointer",
      )}
      onClick={onOpen}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 space-y-0.5">
          <h2 className="text-[15px] font-semibold text-fg">{g.title}</h2>
          <p className="text-[13px] text-fg-muted">{g.outcome}</p>
        </div>
        <HealthPill health={draft ? "draft" : g.health} />
      </div>
      <div className="flex items-end gap-6">
        <div className="w-64 shrink-0">
          <p className="text-xs text-fg-muted">Target</p>
          <p className="font-heading text-2xl font-semibold tracking-[-0.01em] text-fg">{g.metric}</p>
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-fg-muted">Progress</span>
            <span className="font-mono text-fg-secondary">{g.progress === null ? <span className="font-sans text-fg-muted">Tracked after approval</span> : `${g.progress}%`}</span>
          </div>
          {g.progress !== null && <Bar value={g.progress} tone={toneOf(g.health)} />}
        </div>
      </div>
      <div className={cn("flex flex-wrap items-center gap-2 border-t pt-3", draft ? "border-draft-border/50" : "border-line-subtle")}>
        <FolderKanban className="size-3.5 text-fg-muted" aria-hidden />
        {projects.length ? (
          projects.map((n) => (
            <span key={n} className={cn("rounded-full px-2 py-0.5 text-xs text-fg-secondary", draft ? "bg-raised" : "bg-sunken")}>
              {n}
            </span>
          ))
        ) : (
          <span className="text-xs text-fg-secondary">{g.projectCountOnly ? `${g.projectCountOnly} projects` : "No projects yet"}</span>
        )}
        <span className="ml-auto flex items-center gap-1.5 text-xs text-fg-muted">
          <CalendarDays className="size-3.5" aria-hidden />
          {g.deadline}
        </span>
      </div>
    </article>
  )
}

const BOARD_COLUMNS: { health: Health; label: string; icon: typeof Circle; pill: string; well: string }[] = [
  { health: "draft", label: "Draft", icon: CircleDashed, pill: "border-[1.5px] border-dashed border-draft-border bg-draft text-draft-fg", well: "bg-action-subtle/40" },
  { health: "on-track", label: "On track", icon: CircleDot, pill: "bg-success-bg text-success", well: "bg-success-bg/60" },
  { health: "at-risk", label: "At risk", icon: CircleAlert, pill: "bg-warning-bg text-warning", well: "bg-warning-bg/60" },
  { health: "behind", label: "Behind", icon: CircleX, pill: "bg-critical-bg text-critical", well: "bg-critical-bg/60" },
  { health: "done", label: "Achieved", icon: CircleCheck, pill: "bg-action-subtle text-action-subtle-fg", well: "bg-action-subtle/40" },
]

/** Kanban card: outcome first, then progress, deadline, projects and owner. */
function BoardCard({ g, draft, onOpen }: { g: Goal; draft?: boolean; onOpen?: () => void }) {
  const projects = g.projectIds.length || g.projectCountOnly || 0
  return (
    <article
      onClick={onOpen}
      className={cn(
        "space-y-2.5 rounded-[14px] border p-3.5 text-left",
        draft ? "border-[1.5px] border-dashed border-draft-border bg-draft" : "cursor-pointer border-line-subtle bg-raised shadow-xs transition-colors hover:border-line",
      )}
    >
      <div className="flex items-start gap-2">
        <p className="flex-1 text-xs leading-snug text-fg-muted">{g.title}</p>
        <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sunken" title={g.owner.kind === "you" ? "Owner: you" : "Owner"}>
          <UserRound className="size-2.75 text-fg-secondary" aria-hidden />
        </span>
      </div>
      <p className="font-heading text-xl leading-tight font-semibold tracking-[-0.01em] text-fg">{g.metric}</p>
      {g.progress === null || draft ? (
        <p className="text-xs text-draft-fg">Tracked after approval</p>
      ) : (
        <div className="flex items-center gap-2">
          <Bar value={g.progress} tone={toneOf(g.health)} />
          <span className="font-mono text-[11px] text-fg-secondary">{g.progress}%</span>
        </div>
      )}
      <div className={cn("flex items-center gap-2.5 border-t pt-2 text-[11px] text-fg-muted", draft ? "border-draft-border/50" : "border-line-subtle")}>
        <span className="flex items-center gap-1">
          <CalendarDays className="size-3" aria-hidden />
          {g.deadline.split(" · ")[0]}
        </span>
        <span className="flex items-center gap-1">
          <FolderKanban className="size-3" aria-hidden />
          {draft ? `${projects} drafts` : `${projects} projects`}
        </span>
      </div>
      {draft && (
        <span className="inline-flex h-5.5 items-center gap-1 rounded-full bg-raised px-2 text-[11px] text-draft-fg">
          <MessageSquare className="size-2.75" aria-hidden />
          From Launch plan
        </span>
      )}
    </article>
  )
}

export function GoalsView({ draft, approved, onOpen, onNew }: { draft?: DraftPlan; approved?: Goal; onOpen: Open; onNew: () => void }) {
  const [mode, setMode] = useState<"board" | "list">("board")
  const [showEmpty, setShowEmpty] = useState(false)
  const live = [...(approved ? [approved] : []), ...GOALS]
  const all: { g: Goal; draft?: boolean }[] = [...(draft ? [{ g: draft.goal, draft: true }] : []), ...live.map((g) => ({ g }))]
  const inColumn = (h: Health) => all.filter((x) => (x.draft ? "draft" : x.g.health) === h)
  const open = BOARD_COLUMNS.filter((c) => showEmpty || inColumn(c.health).length > 0)
  const hidden = BOARD_COLUMNS.filter((c) => inColumn(c.health).length === 0)

  return (
    <>
      <ViewHeader>
        <Title count={all.length}>Goals</Title>
        <Segmented
          label="Goal view"
          value={mode}
          onChange={setMode}
          options={[
            { id: "board", label: "Board" },
            { id: "list", label: "List" },
          ]}
        />
        <span className="flex-1" />
        <span className="hidden items-center gap-1.5 rounded-full border border-line-subtle px-2.5 py-1 text-xs text-fg-secondary lg:flex">
          <Layers className="size-3.5" aria-hidden />
          Group: Status
        </span>
        <Button variant="outline" onClick={onNew}>
          <Plus /> New goal
        </Button>
      </ViewHeader>

      {mode === "list" ? (
        <Body>
          {live.map((g) => (
            <GoalCard key={g.id} g={g} onOpen={g.id === "new" ? undefined : () => onOpen({ kind: "goal", id: g.id })} />
          ))}
          {draft && <GoalCard g={{ ...draft.goal, projectIds: [], projectCountOnly: undefined }} draft />}
        </Body>
      ) : (
        <div className="flex flex-1 gap-3 overflow-x-auto px-6 pt-4.5 pb-6">
          {open.map((c) => {
            const items = inColumn(c.health)
            const Icon = c.icon
            return (
              <section key={c.health} aria-label={c.label} className={cn("flex w-55 shrink-0 flex-col gap-2 self-start rounded-[14px] p-2", items.length ? c.well : "bg-sunken")}>
                <header className="flex h-8 items-center gap-2 px-1">
                  <span className={cn("inline-flex h-6 items-center gap-1.5 rounded-full pr-2.25 pl-1.75 text-xs font-semibold", c.pill)}>
                    <Icon className="size-3.25" aria-hidden />
                    {c.label}
                  </span>
                  <span className="font-mono text-[11px] text-fg-muted">{items.length}</span>
                </header>
                {items.map(({ g, draft: d }) => (
                  <BoardCard key={g.id} g={d ? { ...g, projectIds: draft?.projects ?? [] } : g} draft={d} onOpen={d || g.id === "new" ? undefined : () => onOpen({ kind: "goal", id: g.id })} />
                ))}
                <button type="button" onClick={onNew} className="flex h-8 items-center gap-1.5 rounded-lg px-1.5 text-xs text-fg-muted hover:bg-black/4 hover:text-fg dark:hover:bg-white/5">
                  <Plus className="size-3.5" aria-hidden />
                  Describe a goal
                </button>
              </section>
            )
          })}
          {!showEmpty && hidden.length > 0 && (
            <button
              type="button"
              onClick={() => setShowEmpty(true)}
              title={`Show empty columns: ${hidden.map((h) => h.label).join(", ")}`}
              aria-label={`Show ${hidden.length} empty columns`}
              className="flex w-11 shrink-0 flex-col items-center gap-1.5 self-start rounded-[14px] bg-sunken py-2.5 text-fg-muted hover:text-fg"
            >
              <EyeOff className="size-3.5" aria-hidden />
              <span className="h-px w-5 bg-line" />
              {hidden.map((h) => {
                const I = h.icon
                return (
                  <span key={h.health} className="flex flex-col items-center gap-0.5 py-1">
                    <I className={cn("size-3.75", h.pill.split(" ").find((x) => x.startsWith("text-")))} aria-hidden />
                    <span className="font-mono text-[11px]">0</span>
                  </span>
                )
              })}
            </button>
          )}
          {showEmpty && hidden.length > 0 && (
            <button type="button" onClick={() => setShowEmpty(false)} className="h-8 shrink-0 self-start rounded-full px-3 text-xs text-fg-muted hover:text-fg">
              Hide empty
            </button>
          )}
        </div>
      )}
    </>
  )
}

function TaskLine({ t, onOpen, indent }: { t: Task; onOpen: Open; indent?: boolean }) {
  const done = t.status === "Done"
  const checks = t.checklist ? `${t.checklist.filter((c) => c.done).length}/${t.checklist.length}` : null
  return (
    <button
      type="button"
      onClick={() => onOpen({ kind: "task", id: t.id })}
      className={cn("flex w-full items-center gap-3 border-b border-line-subtle bg-base py-2.5 pr-4 text-left hover:bg-sunken/70", indent ? "pl-18" : "pl-4")}
    >
      {done ? <CircleCheck className="size-4 shrink-0 text-success-solid" aria-hidden /> : <Circle className="size-4 shrink-0 text-fg-muted" aria-hidden />}
      <span className={cn("min-w-0 flex-1 truncate text-[13px] text-fg", done && "text-fg-muted line-through")}>{t.title}</span>
      {checks && <span className="font-mono text-[11px] text-fg-muted">{checks}</span>}
      <Assignee who={t.assignee} />
      <span className={cn("w-20 text-right text-xs", t.bucket === "Overdue" ? "font-medium text-critical" : "text-fg-muted")}>{t.due}</span>
    </button>
  )
}

export function GoalDetailView({ id, onOpen, trail }: { id: string; onOpen: Open; trail: Trail }) {
  const g = goalOf(id) ?? GOALS[0]
  const projects = g.projectIds.map((p) => projectOf(p)!).filter(Boolean)
  const [open, setOpen] = useState<string | null>(projects[0]?.id ?? null)
  return (
    <>
      <DetailHeader trail={trail} current={g.title} />
      <Body>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <HealthPill health={g.health} />
            <span className="text-xs text-fg-muted">Approved · v1 · saved 1 Dec</span>
          </div>
          <p className="text-sm text-fg-secondary">{g.title}</p>
          <p className="font-heading text-4xl font-semibold tracking-[-0.02em] text-fg">{g.metric}</p>
          <p className="text-sm text-fg-muted">{g.outcome}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ["Success metric", <span key="m">{g.successMetric}</span>],
            ["Deadline", <span key="d">{g.deadline}</span>],
            ["Owner", <Assignee key="o" who={g.owner} />],
            [
              "Progress",
              <span key="p" className="flex items-center gap-2">
                <Bar value={g.progress ?? 0} tone={toneOf(g.health)} className="w-24" />
                <span className="font-mono text-xs text-fg-secondary">{g.progress}%</span>
              </span>,
            ],
          ].map(([l, v]) => (
            <div key={l as string} className="space-y-1.5 rounded-xl border border-line-subtle bg-raised p-3.5">
              <p className="text-xs text-fg-muted">{l}</p>
              <div className="text-[13px] font-medium text-fg">{v}</div>
            </div>
          ))}
        </div>
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-fg">Projects and tasks</h2>
            <span className="text-xs text-fg-muted">
              {projects.length} projects · {projects.reduce((n, p) => n + progressOf(p).done, 0)} of {projects.reduce((n, p) => n + progressOf(p).total, 0)} tasks done
            </span>
          </div>
          {projects.length === 0 ? (
            <p className="text-sm text-fg-muted">This goal's projects aren't in this prototype's data yet.</p>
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
        <Button variant="outline">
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
        <button key={t.id} type="button" onClick={() => onOpen({ kind: "task", id: t.id })} className={cn(TASK_COLS, "w-full border-b border-line-subtle px-4 py-2.5 text-left last:border-b-0 hover:bg-sunken/60")}>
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
            <Assignee who={t.assignee} />
          </span>
          <span className={cn("text-[13px]", t.bucket === "Overdue" ? "font-medium text-critical" : "text-fg-secondary")}>{t.bucket === "Overdue" ? "2 days late" : t.due}</span>
          <span className="font-mono text-xs text-fg-muted">{checks}</span>
        </button>
      )
    })
  return (
    <div className="overflow-hidden rounded-xl border border-line-subtle bg-raised">
      <div className={cn(TASK_COLS, "h-9 border-b border-line-subtle px-4 text-xs text-fg-muted")}>
        <span>Task</span>
        <span>Status</span>
        <span>Priority</span>
        <span>Assignee</span>
        <span>Due</span>
        <span>Checklist</span>
      </div>
      {groups
        ? groups.map((b) => {
            const list = tasks.filter((t) => t.bucket === b)
            if (!list.length) return null
            return (
              <div key={b}>
                <div className="flex h-8 items-center gap-2 border-b border-line-subtle bg-sunken px-4">
                  <span className={cn("text-xs font-semibold", b === "Overdue" ? "text-critical" : "text-fg-secondary")}>{b}</span>
                  <span className="font-mono text-[11px] text-fg-muted">{list.length}</span>
                </div>
                {rows(list)}
              </div>
            )
          })
        : rows(tasks)}
    </div>
  )
}

export function ProjectDetailView({ id, onOpen, trail }: { id: string; onOpen: Open; trail: Trail }) {
  const p = projectOf(id) ?? PROJECTS[0]
  const g = goalOf(p.goalId)!
  const prog = progressOf(p)
  const tasks = p.taskIds.map((t) => taskOf(t)).filter((t): t is Task => !!t)
  return (
    <>
      <DetailHeader trail={trail} current={p.name} code={p.code} />
      <Body>
        <div className="space-y-2">
          <div className="flex gap-1.5">
            <Pill tone={p.status === "In progress" ? "progress" : p.status === "Done" ? "done" : "todo"}>{p.status}</Pill>
            <Pill>{p.priority} priority</Pill>
          </div>
          <h2 className="font-heading text-3xl font-semibold tracking-[-0.015em] text-fg">{p.name}</h2>
          <p className="text-sm text-fg-muted">{p.outcome}</p>
        </div>
        <button type="button" onClick={() => onOpen({ kind: "goal", id: g.id })} className="flex w-full items-center gap-2.5 rounded-xl bg-sunken px-3.5 py-3 text-left text-[13px] hover:bg-sunken/70">
          <Target className="size-4 text-fg-secondary" aria-hidden />
          <span className="text-fg-muted">Contributes to</span>
          <span className="font-medium text-fg">{g.title}</span>
          <span className="text-fg-muted">
            · {g.metric} · {g.deadline.split(" · ")[0]}
          </span>
        </button>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="space-y-1.5 rounded-xl border border-line-subtle bg-raised p-3.5">
            <p className="text-xs text-fg-muted">Owner</p>
            <Assignee who={p.owner} />
          </div>
          <div className="space-y-1.5 rounded-xl border border-line-subtle bg-raised p-3.5">
            <p className="text-xs text-fg-muted">Contributors</p>
            <div className="flex flex-wrap gap-1">{p.contributors.length ? p.contributors.map((c, i) => <Assignee key={i} who={c} />) : <span className="text-[13px] text-fg-muted">None yet</span>}</div>
          </div>
          <div className="space-y-1.5 rounded-xl border border-line-subtle bg-raised p-3.5">
            <p className="text-xs text-fg-muted">Deadline</p>
            <p className="text-[13px] font-medium text-fg">
              {p.deadline}
              {p.window ? ` · window ${p.window}` : ""}
            </p>
          </div>
          <div className="space-y-1.5 rounded-xl border border-line-subtle bg-raised p-3.5">
            <p className="text-xs text-fg-muted">Tasks</p>
            <span className="flex items-center gap-2">
              <Bar value={pct(p)} tone={toneOf(p.health)} className="w-20" />
              <span className="font-mono text-xs text-fg-secondary">
                {prog.done} of {prog.total}
              </span>
            </span>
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
        <Button variant="outline">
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
  const [checks, setChecks] = useState((t.checklist ?? []).map((c) => c.done))
  const late = t.bucket === "Overdue"
  const prop = (label: string, value: ReactNode) => (
    <div className="flex min-h-11.5 items-center gap-3 border-b border-line-subtle px-4 last:border-b-0">
      <span className="w-30 shrink-0 text-[13px] text-fg-muted">{label}</span>
      <span className="flex min-w-0 items-center gap-2 text-[13px] text-fg">{value}</span>
    </div>
  )
  const Section = ({ title, meta, children }: { title: string; meta?: string; children: ReactNode }) => (
    <section className="space-y-3 border-t border-line-subtle pt-6">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-fg">
        {title}
        {meta && <span className="font-mono text-xs font-normal text-fg-muted">{meta}</span>}
      </h3>
      {children}
    </section>
  )
  return (
    <>
      <DetailHeader trail={trail} current={t.title} code={t.code} />
      <Body>
        <div className="space-y-2.5">
          <h2 className="font-heading text-[28px] font-semibold tracking-[-0.015em] text-fg">{t.title}</h2>
          <div className="flex gap-1.5">
            {late && <Pill tone="overdue">Overdue</Pill>}
            <StatusPill status={t.status} />
            <Pill>{t.priority} priority</Pill>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-line-subtle bg-raised">
          {prop(
            "Assignee",
            <>
              <Assignee who={t.assignee} />
              {t.assignee.kind === "unassigned" && (
                <button type="button" className="text-link hover:underline">
                  Assign
                </button>
              )}
            </>,
          )}
          {prop("Status", <StatusPill status={t.status} />)}
          {prop("Due", <span className={cn(late && "font-medium text-critical")}>{t.due}</span>)}
          {prop("Priority", t.priority)}
          {prop(
            "Project",
            <button type="button" onClick={() => onOpen({ kind: "project", id: p.id })} className="flex items-center gap-1.5 hover:underline">
              <Folder className={cn("size-3.5", p.tint)} aria-hidden />
              {p.name}
            </button>,
          )}
        </div>
        {t.description && (
          <Section title="Description">
            <p className="text-sm leading-relaxed text-fg-secondary">{t.description}</p>
          </Section>
        )}
        {t.checklist && (
          <Section title="Checklist" meta={`${checks.filter(Boolean).length}/${checks.length}`}>
            <ul className="overflow-hidden rounded-xl border border-line-subtle">
              {t.checklist.map((c, i) => (
                <li key={c.text} className="border-b border-line-subtle last:border-b-0">
                  <label className="grid min-h-11 cursor-pointer grid-cols-[18px_minmax(0,1fr)] items-center gap-3 px-4 text-sm hover:bg-sunken/60">
                    <input type="checkbox" className="peer sr-only" checked={checks[i]} onChange={() => setChecks((v) => v.map((x, j) => (j === i ? !x : x)))} />
                    <span
                      className={cn(
                        "inline-flex size-4.5 items-center justify-center rounded-[5px] border border-line-strong peer-focus-visible:ring-2 peer-focus-visible:ring-ring",
                        checks[i] && "border-status-done bg-status-done",
                      )}
                    >
                      {checks[i] && <Check className="size-3 text-white" strokeWidth={3} />}
                    </span>
                    <span className={cn("text-fg", checks[i] && "text-fg-muted line-through")}>{c.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </Section>
        )}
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
