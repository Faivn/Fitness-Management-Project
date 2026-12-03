import { ChevronRight, Circle, CircleCheck, UserPlus, UserRound } from "lucide-react"
import { type ReactNode, useState } from "react"
import { Button } from "@/components/ui/button"
import { doneSound, playSound, setSoundOn, soundOn } from "@/lib/sound"
import { cn } from "@/lib/utils"
import { GOALS, HOME, SETTINGS, TEAM } from "@/lib/workspace"
import { GenerativeAvatar } from "./avatar"
import { Bar, HealthPill } from "./workspace-views"

function Heading({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="flex items-center gap-2 pb-2">
      <h3 className="text-[13px] font-medium text-fg-secondary">{title}</h3>
      {meta && <span className="font-mono text-xs text-fg-muted">{meta}</span>}
    </div>
  )
}

/** Context beside the pinned beta-launch conversation. */
export function TodayPanel({ onOpenGoal }: { onOpenGoal: () => void }) {
  const [done, setDone] = useState(HOME.priorities.map((p) => p.done))
  const goal = GOALS[0]
  return (
    <>
      <section className="rounded-xl bg-action-subtle p-4">
        <p className="pb-2 text-sm font-medium text-action-subtle-fg">{HOME.needsYou.length} things need you</p>
        <ul className="space-y-1.5">
          {HOME.needsYou.map((n) => (
            <li key={n} className="flex items-center gap-2 text-[13px] text-fg">
              <span className="size-1.5 rounded-full bg-action" aria-hidden />
              {n}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Heading title="Today's priorities" meta={`${done.filter(Boolean).length} of ${done.length}`} />
        <ul>
          {HOME.priorities.map((p, i) => (
            <li key={p.title} className="flex items-start gap-3 border-t border-line-subtle py-2.5">
              <button type="button" className="mt-0.5" aria-label={done[i] ? `Mark "${p.title}" not done` : `Mark "${p.title}" done`} onClick={() => {
                  if (!done[i]) playSound(doneSound)
                  setDone((d) => d.map((v, j) => (j === i ? !v : v)))
                }}>
                {done[i] ? <CircleCheck className="size-4 text-success-solid" /> : <Circle className="size-4 text-fg-muted" />}
              </button>
              <span className="flex flex-col">
                <span className={cn("text-sm text-fg", done[i] && "text-fg-muted line-through")}>{p.title}</span>
                <span className="text-xs text-fg-muted">{p.meta}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Heading title="Upcoming" meta="next 3 weeks" />
        <ul>
          {HOME.upcoming.map((u) => (
            <li key={u.title} className="flex items-start gap-3 border-t border-line-subtle py-2.5">
              <span className="w-12 shrink-0 pt-0.5 font-mono text-xs text-fg-muted">{u.date}</span>
              <span className="flex flex-col">
                <span className="text-sm text-fg">{u.title}</span>
                <span className="text-xs text-fg-muted">{u.project}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <button type="button" onClick={onOpenGoal} className="block w-full space-y-3 rounded-xl border border-line-subtle bg-raised p-4 text-left hover:border-line">
        <div className="flex items-start justify-between gap-3">
          <span className="text-[13px] text-fg-secondary">{goal.title}</span>
          <HealthPill health={goal.health} />
        </div>
        <p className="font-heading text-2xl font-semibold tracking-[-0.01em] text-fg">{goal.metric}</p>
        <Bar value={goal.progress ?? 0} />
        <p className="text-xs text-fg-muted">
          {goal.deadline.split(" · ")[0]} · {goal.progress}% · {goal.projectIds.length} projects
        </p>
      </button>
    </>
  )
}

export function TeamPanel({ seed }: { seed: string }) {
  return (
    <>
      <p className="text-[13px] text-fg-muted">Assignments are optional. Foundry works with one person or with a team.</p>
      <ul>
        {TEAM.map((m) => (
          <li key={m.name} className="flex items-center gap-3 border-t border-line-subtle py-3">
            {m.owner ? (
              <GenerativeAvatar seed={seed} size={30} />
            ) : (
              <span className="inline-flex size-7.5 items-center justify-center rounded-full border border-line-subtle bg-sunken">
                <UserRound className="size-3.75 text-fg-secondary" aria-hidden />
              </span>
            )}
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-sm font-medium text-fg">
                {m.name}
                {m.owner && <span className="font-normal text-fg-muted"> · you</span>}
              </span>
              <span className={cn("text-xs", m.warn ? "text-critical" : "text-fg-muted")}>
                {m.role} · {m.load}
              </span>
            </span>
            <ChevronRight className="size-4 text-fg-muted" aria-hidden />
          </li>
        ))}
      </ul>
      <Button variant="outline" className="w-full">
        <UserPlus /> Invite a teammate
      </Button>
    </>
  )
}

export function SettingsPanel({ dark, onToggleTheme, onReplay }: { dark: boolean; onToggleTheme: () => void; onReplay?: () => void }) {
  const [sound, setSound] = useState(soundOn)
  return (
    <>
      {SETTINGS.map((g) => (
        <section key={g.group}>
          <Heading title={g.group} />
          <ul>
            {g.rows.map(([label, value]) => (
              <li key={label} className="flex items-center justify-between gap-3 border-t border-line-subtle py-2.5 text-sm">
                <span className="text-fg">{label}</span>
                {value === "theme" ? (
                  <button type="button" onClick={onToggleTheme} className="rounded-full bg-sunken px-2.5 py-1 text-xs text-fg-secondary hover:text-fg">
                    {dark ? "Dark" : "Light"}
                  </button>
                ) : (
                  <span className="text-fg-muted">{value as ReactNode}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section>
        <Heading title="Sound" />
        <div className="flex items-center justify-between gap-3 border-t border-line-subtle py-2.5 text-sm">
          <span className="text-fg">Interface sounds</span>
          <button
            type="button"
            aria-pressed={sound}
            onClick={() => {
              setSoundOn(!sound)
              setSound(!sound)
              if (!sound) playSound(doneSound)
            }}
            className="rounded-full bg-sunken px-2.5 py-1 text-xs text-fg-secondary hover:text-fg"
          >
            {sound ? "On" : "Off"}
          </button>
        </div>
      </section>
      {onReplay && (
        <section>
          <Heading title="Prototype" />
          <div className="flex items-center justify-between gap-3 border-t border-line-subtle py-2.5 text-sm">
            <span className="text-fg">First-run experience</span>
            <button type="button" onClick={onReplay} className="rounded-full bg-sunken px-2.5 py-1 text-xs text-fg-secondary hover:text-fg">
              Replay
            </button>
          </div>
        </section>
      )}
    </>
  )
}
