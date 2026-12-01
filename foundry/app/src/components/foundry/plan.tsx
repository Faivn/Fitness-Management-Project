import {
  BadgeCheck,
  Calculator,
  CalendarDays,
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
import { type Answers, labelFor, PROJECTS, TARGET_LABEL } from "@/lib/flow"
import { cn } from "@/lib/utils"

type Icon = ComponentType<{ className?: string }>

export function DraftBadge() {
  return (
    <span className="inline-flex h-5.5 items-center gap-1 rounded-full border-[1.5px] border-dashed border-draft-border bg-draft px-2 text-[11px] font-medium text-draft-fg">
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
    <li className="flex items-center gap-3 border-t border-line-subtle py-2.5">
      <I className="size-4 shrink-0 text-fg-muted" aria-hidden />
      {value === undefined ? (
        <span className={cn("text-sm", muted ? "text-fg-muted" : "text-fg")}>{label}</span>
      ) : (
        <>
          <span className="w-24 shrink-0 text-[13px] text-fg-muted">{label}</span>
          <span className="text-sm leading-snug text-fg">{value}</span>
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

/** S-04: outcome-first goal draft. */
export function GoalPanel({ answers }: { answers: Answers }) {
  const metric = answers.success ?? "paying customers"
  return (
    <>
      <div className="space-y-5 rounded-xl border-[1.5px] border-dashed border-draft-border bg-draft p-5">
        <div className="space-y-1">
          <p className="flex items-end gap-2 font-heading font-semibold text-fg">
            {answers.target ? (
              <span className="tabular text-[40px] leading-none tracking-[-0.02em]">{answers.target}</span>
            ) : (
              <span className="text-[28px] leading-none text-fg-muted">Target needed</span>
            )}
            <span className="pb-0.5 text-xl leading-none">{metric}</span>
          </p>
          <p className="flex items-center gap-2 text-sm text-fg-secondary">
            by {TARGET_LABEL}
            <span className="font-mono text-xs text-fg-muted">today + 90 days</span>
          </p>
        </div>
        <ul>
          <Row icon={Flag} label="Goal" value="Launch publicly with paid plans" />
          <Row icon={User} label="Owner" value="You" />
          <Row icon={List} label="Scope" value="Billing, self-serve onboarding and a launch campaign, moving from private beta to paid." />
        </ul>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-fg-muted">
          <Provenance source="you-said" /> Metric and date
          <span className="mx-1" />
          <Provenance source="suggested" /> Wording and scope
        </p>
      </div>
      <Alert className="border-warning-border bg-warning-bg">
        <TriangleAlert className="text-warning" />
        <AlertTitle className="text-warning">Billing is the tightest piece</AlertTitle>
        <AlertDescription className="text-fg-secondary">Both engineers are needed for billing and sign-up in weeks 1–6.</AlertDescription>
      </Alert>
    </>
  )
}

/** S-06: Plan v1 as a plain grouped list inside one draft area. */
export function PlanPanel({ answers }: { answers: Answers }) {
  return (
    <>
      <p className="flex items-end gap-2">
        <span className="font-heading text-[22px] font-semibold text-fg">
          {answers.target ? `${answers.target} ` : ""}
          {answers.success ?? "paying customers"}
        </span>
        <span className="pb-1 text-[13px] text-fg-muted">by {TARGET_LABEL}</span>
      </p>
      <div className="rounded-xl border-[1.5px] border-dashed border-draft-border bg-draft px-4 pt-1 pb-3">
        <Accordion defaultValue={[PROJECTS[0].name]}>
          {PROJECTS.map((p) => (
            <AccordionItem key={p.name} value={p.name} className="border-line-subtle">
              <AccordionTrigger className="items-center gap-3 py-3 hover:no-underline">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-sunken">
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
    </>
  )
}
