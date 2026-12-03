import {
  BadgeCheck,
  Calculator,
  CalendarDays,
  CalendarPlus,
  Circle,
  CircleDashed,
  Clock,
  Flag,
  Folder,
  List,
  Package,
  Rocket,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  User,
  Users,
} from "lucide-react"
import type { ComponentType, ReactNode } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { type Answers, labelFor, PROJECTS, TARGET_LABEL, TODAY_LABEL } from "@/lib/flow"
import { cn } from "@/lib/utils"

type Icon = ComponentType<{ className?: string }>

export function DraftBadge() {
  return (
    <span className="inline-flex h-5.5 items-center gap-1 rounded-full bg-sunken px-2 text-[11px] font-medium text-fg-secondary">
      <CircleDashed className="size-3" aria-hidden />
      Draft
    </span>
  )
}

const SOURCES: Record<string, { label: string; icon: Icon; tone: string }> = {
  "you-said": { label: "You said", icon: User, tone: "text-fg-muted" },
  derived: { label: "Derived", icon: Calculator, tone: "text-fg-muted" },
  suggested: { label: "Suggested", icon: Sparkles, tone: "text-agent" },
  unresolved: { label: "Unresolved", icon: Circle, tone: "text-fg-muted" },
}

export function Provenance({ source }: { source: keyof typeof SOURCES }) {
  const s = SOURCES[source]
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs", s.tone)}>
      <s.icon className="size-3" aria-hidden />
      {s.label}
    </span>
  )
}

function Group({ title, source, children }: { title: string; source: keyof typeof SOURCES; children: ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-2 pb-1.5">
        <h3 className="text-[13px] font-medium text-fg-secondary">{title}</h3>
        <Provenance source={source} />
      </div>
      <ul>{children}</ul>
    </section>
  )
}

function Row({ icon: I, label, value, muted }: { icon: Icon; label: string; value?: string; muted?: boolean }) {
  return (
    <li className={cn("flex gap-3 border-t border-line-subtle py-2.5", value === undefined ? "items-center" : "items-start")}>
      {value === undefined ? (
        <span className={cn("flex items-center gap-1 text-sm", muted ? "text-fg-muted" : "text-fg")}>
          <I className="size-4 shrink-0 text-fg-muted" aria-hidden />
          {label}
        </span>
      ) : (
        <>
          <span className="flex h-5 w-28 shrink-0 items-center gap-1 text-[13px] text-fg-muted">
            <I className="size-4 shrink-0" aria-hidden />
            {label}
          </span>
          <span className="text-sm leading-5 text-fg">{value}</span>
        </>
      )}
    </li>
  )
}

/** S-02 / S-03: what the agent understood, grouped by where it came from. */
export function UnderstandingPanel({ answers }: { answers: Answers }) {
  const known: { icon: Icon; label: string; value: string }[] = [
    { icon: Flag, label: "Goal", value: "Launch a SaaS product" },
    { icon: Clock, label: "Timeframe", value: "90 days" },
    { icon: Users, label: "Team", value: "2 engineers, 1 designer, 1 marketing lead" },
  ]
  const open: { icon: Icon; label: string }[] = []
  const add = (has: boolean, icon: Icon, label: string, value: string, openLabel: string) =>
    has ? known.push({ icon, label, value }) : open.push({ icon, label: openLabel })
  add(!!answers.launch, Rocket, "Launch", labelFor("launch", answers.launch) ?? "", "What “launch” means")
  add(!!answers.state, Package, "Today", labelFor("state", answers.state) ?? "", "Where the product is today")
  add(
    !!answers.success,
    TrendingUp,
    "Success",
    `${answers.target ? `${answers.target} ` : ""}${answers.success ?? ""}`,
    "How success is measured",
  )
  add(!!answers.start, CalendarDays, "Starts", labelFor("start", answers.start) ?? "", "When the 90 days start")
  open.push({ icon: BadgeCheck, label: "Your role in the team" })

  return (
    <>
      <Group title="What I understood" source="you-said">
        {known.map((k) => (
          <Row key={k.label} {...k} />
        ))}
      </Group>
      {open.length > 0 && (
        <Group title="Still open" source="unresolved">
          {open.map((o) => (
            <Row key={o.label} icon={o.icon} label={o.label} muted />
          ))}
        </Group>
      )}
    </>
  )
}

export const GOAL_TITLE = "Launch publicly with paid plans"

/** S-04: the goal draft, kept to the essentials, then the one thing that needs attention. */
export function GoalPanel() {
  return (
    <>
      <div className="space-y-4 rounded-xl bg-sunken p-5 dark:bg-raised">
        <h3 className="flex items-center gap-1 font-heading text-xl leading-tight font-semibold text-fg">
          <Flag className="size-4.5 shrink-0 text-fg-secondary" aria-hidden />
          {GOAL_TITLE}
        </h3>
        <ul>
          <Row icon={User} label="Owner" value="You" />
          <Row icon={List} label="Scope" value="Billing, self-serve onboarding and a launch campaign, moving from private beta to paid." />
          <Row icon={CalendarPlus} label="Created" value={TODAY_LABEL} />
          <Row icon={CalendarDays} label="Deadline" value={TARGET_LABEL} />
        </ul>
      </div>
      <Alert className="border-critical/30 bg-critical-bg text-critical">
        <TriangleAlert className="text-critical" />
        <AlertTitle className="font-semibold text-critical">Billing is the tightest piece</AlertTitle>
        <AlertDescription className="text-fg">Both engineers are needed for billing and sign-up in weeks 1–6.</AlertDescription>
      </Alert>
    </>
  )
}

/** Plan v1 groups projects under milestones: the first gets the product ready to charge, the second takes it to launch. */
const MILESTONES = [
  { title: "Milestone 1", projects: PROJECTS.slice(0, 3) },
  { title: "Milestone 2", projects: PROJECTS.slice(3) },
]

/** S-06: Plan v1, milestone → project → task. */
export function PlanPanel() {
  return (
    <>
      <h3 className="flex items-center gap-1 font-heading text-xl leading-tight font-semibold text-fg">
        <Flag className="size-4.5 shrink-0 text-fg-secondary" aria-hidden />
        {GOAL_TITLE}
      </h3>
      {MILESTONES.map((m) => (
        <section key={m.title} className="space-y-2">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-fg">{m.title}</h4>
            <span className="text-xs text-fg-muted">
              {m.projects.length} projects · {m.projects.reduce((n, p) => n + p.tasks.length + p.more, 0)} tasks
            </span>
          </div>
          <div className="rounded-xl bg-sunken px-4 pt-1 pb-3 dark:bg-raised">
            <Accordion defaultValue={m.title === MILESTONES[0].title ? [PROJECTS[0].name] : []}>
              {m.projects.map((p) => (
                <AccordionItem key={p.name} value={p.name} className="border-line-subtle">
                  <AccordionTrigger className="items-center gap-3 py-3 hover:no-underline">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-base dark:bg-sunken">
                      <Folder className={cn("size-3.5", p.color)} aria-hidden />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-sm font-semibold text-fg">{p.name}</span>
                      <span className="text-xs font-normal text-fg-muted">{p.window}</span>
                    </span>
                    <span className="font-mono text-xs text-fg-muted">{p.tasks.length + p.more}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-9">
                    <ul>
                      {p.tasks.map((t) => (
                        <li key={t.title} className="flex items-center gap-2.5 border-t border-line-subtle py-2">
                          <Circle className="size-4 shrink-0 text-fg-muted" aria-hidden />
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span className="text-[13px] font-medium text-fg">{t.title}</span>
                            <span className="text-xs text-fg-muted">Unassigned · No date</span>
                          </span>
                          <span className="text-xs text-fg-muted">{t.priority}</span>
                        </li>
                      ))}
                      <li className="border-t border-line-subtle pt-2">
                        <button type="button" className="text-[13px] text-link hover:underline">
                          {p.more} more
                        </button>
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      ))}
    </>
  )
}
