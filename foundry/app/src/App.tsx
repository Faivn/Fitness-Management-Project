import { ArrowRight, MessageSquare, PanelRight } from "lucide-react"
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react"
import { useSessionSeed } from "@/components/foundry/avatar"
import { AgentMessage, Composer, FounderMessage } from "@/components/foundry/chat"
import { playSound, sendSound } from "@/lib/sound"
import { LiveReply, resetMotion, StreamingReply, TextReveal, ThinkingTrace, type TraceStep } from "@/components/foundry/motion"
import { DraftBadge, GoalPanel, PlanPanel, UnderstandingPanel } from "@/components/foundry/plan"
import { PixelField } from "@/components/foundry/pixel-field"
import { QuestionCard } from "@/components/foundry/question-card"
import { ContextPanel, TopBar } from "@/components/foundry/shell"
import { Rail, Sidebar, type View } from "@/components/foundry/sidebar"
import { SettingsPanel, TeamPanel, TodayPanel } from "@/components/foundry/workspace-panels"
import {
  type DraftPlan,
  GoalDetailView,
  GoalsView,
  PageView,
  ProjectDetailView,
  ProjectsView,
  TaskDetailView,
  TasksView,
} from "@/components/foundry/workspace-views"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  type Answers,
  DEMO_ANSWERS,
  LAUNCH_PROMPT,
  labelFor,
  PROJECTS as PLAN_PROJECTS,
  QUESTIONS,
  type Stage,
  STAGES,
  SUGGESTED_PROMPTS,
  TARGET_LABEL,
} from "@/lib/flow"
import {
  type Conversation,
  type Detail,
  type Goal,
  goalOf,
  INITIAL_CONVERSATIONS,
  PLAN_ID,
  projectOf,
  type Section,
  SECTION_THREADS,
  taskOf,
  USER,
  YOU,
} from "@/lib/workspace"

const detailLabel = (d: Detail) =>
  !d ? "" : d.kind === "goal" ? (goalOf(d.id)?.title ?? "Goal") : d.kind === "project" ? (projectOf(d.id)?.name ?? "Project") : (taskOf(d.id)?.title ?? "Task")

/** What Foundry shows while it works on each step of the plan. */
type TraceStage = "understanding" | "goal" | "plan" | "approved"
const TRACES: Record<TraceStage, { steps: TraceStep[]; reasoning?: string; active?: string; done: string }> = {
  understanding: {
    steps: [{ text: "Reading your request" }, { text: "Picking out the goal, timeframe and team" }, { text: "Listing what's still open", detail: "5 questions" }],
    done: "Thought for 3 seconds",
  },
  goal: {
    steps: [{ text: "Reading your answers" }, { text: "Checking team capacity", detail: "4 people" }, { text: "Drafting the goal" }],
    reasoning: "Billing and sign-up both need the two engineers in weeks 1–6. I'll flag that rather than move your date.",
    done: "Thought for 4 seconds",
  },
  plan: {
    steps: [
      { text: "Searching your workspace for related work", kind: "search" },
      { text: "Grouping work into milestones", detail: "2 milestones" },
      { text: "Drafting projects", detail: "5 projects" },
      { text: "Breaking projects into tasks", detail: "34 tasks" },
    ],
    done: "Thought for 4 seconds",
  },
  approved: {
    steps: [{ text: "Saving the goal" }, { text: "Creating projects and tasks", detail: "39 items" }],
    active: "Saving",
    done: "Saved in 2 seconds",
  },
}

const ORDER = STAGES.map((s) => s.id)
const stageFromHash = (): Stage => {
  const h = window.location.hash.replace("#/", "") as Stage
  return ORDER.includes(h) ? h : "welcome"
}
const answersFor = (stage: Stage): Answers => (["goal", "plan", "approved"].includes(stage) ? DEMO_ANSWERS : {})

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"
}

function answersSummary(a: Answers) {
  const parts = [
    labelFor("launch", a.launch),
    labelFor("state", a.state) && `Today we're at: ${labelFor("state", a.state)?.toLowerCase()}`,
    a.success && `Success is ${a.target ? `${a.target} ` : ""}${a.success}`,
    a.start === "today" && "Starting today",
  ].filter(Boolean)
  return parts.length ? `${parts.join(". ")}.` : "I skipped the questions for now."
}

const titleFrom = (prompt: string) => (/launch/i.test(prompt) ? "Launch plan" : prompt.split(/\s+/).slice(0, 5).join(" ").replace(/[.?!,]$/, ""))

function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener("change", on)
    return () => m.removeEventListener("change", on)
  }, [query])
  return match
}

const planConversation = (title: string, activity: number): Conversation => ({ id: PLAN_ID, title, pinned: false, activity, chip: "Launch plan · draft", thread: [] })

export default function App() {
  const wide = useMedia("(min-width: 1200px)")
  const roomy = useMedia("(min-width: 1024px)")
  const tablet = useMedia("(min-width: 768px)")

  const initialStage = stageFromHash()
  const [view, setView] = useState<View>(initialStage === "welcome" ? { type: "new" } : { type: "chat", id: PLAN_ID })
  const [detail, setDetail] = useState<Detail>(null)
  const [trail, setTrail] = useState<Detail[]>([])
  const [conversations, setConversations] = useState<Conversation[]>(() =>
    initialStage === "welcome" ? INITIAL_CONVERSATIONS : [planConversation("Launch plan", 10), ...INITIAL_CONVERSATIONS],
  )
  const [stage, setStage] = useState<Stage>(initialStage)
  const [answers, setAnswers] = useState<Answers>(() => answersFor(initialStage))
  const [prompt, setPrompt] = useState(LAUNCH_PROMPT)
  const [qIndex, setQIndex] = useState(0)
  const [thinking, setThinking] = useState(false)
  /** The step whose reply should stream; replies loaded any other way show in full. */
  const [fresh, setFresh] = useState<Stage | null>(null)
  const safety = useRef(0)
  const [input, setInput] = useState("")
  const [extra, setExtra] = useState<Record<string, string[]>>({})
  const [navExpanded, setNavExpanded] = useState(true)
  const [navOverlay, setNavOverlay] = useState(false)
  const [sideOpen, setSideOpen] = useState(false)
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("foundry-theme") === "dark"
    } catch {
      return false
    }
  })
  /** The navigation appears once the founder has set (approved) their first goal. */
  const [onboarded, setOnboarded] = useState(() => {
    if (initialStage === "approved") return true
    try {
      return localStorage.getItem("foundry-onboarded") === "1"
    } catch {
      return false
    }
  })
  const { seed, reroll } = useSessionSeed()
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try {
      localStorage.setItem("foundry-theme", dark ? "dark" : "light")
    } catch {
      /* per-viewer convenience only */
    }
  }, [dark])

  const key = view.type === "chat" ? `chat:${view.id}` : view.type === "section" ? `sec:${view.section}` : "new"
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [stage, thinking, extra, qIndex, key])

  /* Keep the newest line in view while a trace or reply grows, unless the founder has scrolled up to read. */
  const followObserver = useRef<ResizeObserver | null>(null)
  const follow = useCallback((el: HTMLDivElement | null) => {
    followObserver.current?.disconnect()
    if (!el) return
    const scroller = el.parentElement
    if (!scroller) return
    let last = el.offsetHeight
    followObserver.current = new ResizeObserver(() => {
      const grew = el.offsetHeight > last
      const nearBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 160 + (el.offsetHeight - last)
      last = el.offsetHeight
      if (grew && nearBottom) scroller.scrollTop = scroller.scrollHeight
    })
    followObserver.current.observe(el)
  }, [])

  const topActivity = () => Math.max(0, ...conversations.map((c) => c.activity)) + 1
  const closeOverlays = () => {
    setNavOverlay(false)
    setSideOpen(false)
  }

  /* ---------- Navigation ---------- */

  const go = (v: View) => {
    setView(v)
    setDetail(null)
    setTrail([])
    closeOverlays()
  }
  /** Open a detail page in place: stay in the current section and remember the step, so Back retraces it. */
  const open = (d: Detail) => {
    if (!d) {
      setDetail(null)
      setTrail([])
      return
    }
    if (view.type !== "section") {
      setView({ type: "section", section: d.kind === "goal" ? "goals" : d.kind === "project" ? "projects" : "tasks" })
      setTrail([])
    } else if (detail) {
      // Revisiting a page already on the path cuts the path back to it, so nothing repeats.
      const same = (x: Detail) => x?.kind === d.kind && x.id === d.id
      if (same(detail)) return
      const at = trail.findIndex(same)
      setTrail(at >= 0 ? trail.slice(0, at) : [...trail, detail])
    }
    setDetail(d)
  }
  const pin = (id: string, pinned: boolean) => setConversations((cs) => cs.map((c) => (c.id === id ? { ...c, pinned } : c)))
  const rename = (id: string, title: string) => setConversations((cs) => cs.map((c) => (c.id === id ? { ...c, title } : c)))
  const remove = (id: string) => {
    setConversations((cs) => cs.filter((c) => c.id !== id))
    if (view.type === "chat" && view.id === id) go({ type: "new" })
  }

  /* ---------- Planning flow (lives in the plan conversation) ---------- */

  const advance = (next: Stage, nextAnswers?: Answers) => {
    if (nextAnswers) setAnswers(nextAnswers)
    setThinking(true)
    setStage(next)
    history.replaceState(null, "", `#/${next}`)
    setFresh(next)
    // The thinking trace ends thinking when it settles; this is only a safety net.
    window.clearTimeout(safety.current)
    safety.current = window.setTimeout(() => setThinking(false), 9000)
  }
  const settle = useCallback(() => setThinking(false), [])

  const markOnboarded = () => {
    setOnboarded(true)
    try {
      localStorage.setItem("foundry-onboarded", "1")
    } catch {
      /* per-viewer convenience only */
    }
  }
  useEffect(() => {
    if (stage !== "approved" || thinking || onboarded) return
    markOnboarded()
  }, [stage, thinking, onboarded])

  const replayFirstRun = () => {
    try {
      localStorage.removeItem("foundry-onboarded")
    } catch {
      /* ignore */
    }
    resetMotion()
    setOnboarded(false)
    setStage("welcome")
    setAnswers({})
    setQIndex(0)
    setConversations(INITIAL_CONVERSATIONS)
    history.replaceState(null, "", window.location.pathname)
    go({ type: "new" })
  }

  useEffect(() => {
    if (stage !== "understanding" || thinking) return
    const t = window.setTimeout(() => advance("questions"), 1400)
    return () => window.clearTimeout(t)
  }, [stage, thinking])

  const send = () => {
    const text = input.trim()
    if (!text) return
    playSound(sendSound)
    setInput("")
    if (view.type === "new") {
      setPrompt(text)
      setQIndex(0)
      setConversations((cs) => [planConversation(titleFrom(text), topActivity()), ...cs.filter((c) => c.id !== PLAN_ID)])
      setView({ type: "chat", id: PLAN_ID })
      advance("understanding", {})
      return
    }
    setExtra((e) => ({ ...e, [key]: [...(e[key] ?? []), text] }))
    if (view.type === "chat") setConversations((cs) => cs.map((c) => (c.id === view.id ? { ...c, activity: topActivity() } : c)))
  }

  const answer = (value: string | undefined, target?: string) => {
    playSound(sendSound)
    const q = QUESTIONS[qIndex]
    const next: Answers = { ...answers, [q.id]: value, ...(target ? { target } : {}) }
    if (qIndex < QUESTIONS.length - 1) {
      setAnswers(next)
      setQIndex(qIndex + 1)
    } else advance("goal", next)
  }

  const idx = ORDER.indexOf(stage)
  const last = (s: Stage) => stage === s && thinking
  const metricLabel = `${answers.target ? `${answers.target} ` : ""}${answers.success ?? "paying customers"}`
  const planGoal: Goal = {
    id: "new",
    title: "Launch publicly with paid plans",
    outcome: "Move from private beta to a paid public launch.",
    metric: metricLabel,
    deadline: `${TARGET_LABEL} · derived from “90 days”`,
    progress: null,
    health: "draft",
    projectIds: PLAN_PROJECTS.map((p) => p.name),
    owner: YOU,
  }
  const draftPlan: DraftPlan | undefined = ["goal", "plan"].includes(stage) ? { goal: planGoal, projects: stage === "plan" ? PLAN_PROJECTS.map((p) => p.name) : [] } : undefined
  const approvedGoal: Goal | undefined = stage === "approved" ? { ...planGoal, health: "on-track", progress: 0, deadline: TARGET_LABEL } : undefined

  const followUps = (k: string) =>
    (extra[k] ?? []).flatMap((t, i) => [
      <FounderMessage key={`x${i}`}>{t}</FounderMessage>,
      <StreamingReply key={`xa${i}`} id={`followup-${k}-${i}`} text="Noted. Acting on chat requests arrives in the next prototype." />,
    ])

  /** Each reply: the thinking trace while Foundry works, then the reply streams in under the settled trace. */
  const step = (k: TraceStage, reply: ReactNode) => (
    <div key={`r-${k}`} className="flex flex-col gap-2">
      <ThinkingTrace id={`trace-${k}`} {...TRACES[k]} live={last(k)} onSettled={settle} />
      {!last(k) && <LiveReply.Provider value={fresh === k}>{reply}</LiveReply.Provider>}
    </div>
  )

  function planThread(): ReactNode[] {
    const t: ReactNode[] = []
    if (idx >= 1)
      t.push(
        <FounderMessage key="f1">{prompt}</FounderMessage>,
        step("understanding", <StreamingReply id="reply-understanding" text="Got it. I've noted what you told me on the right. A few quick questions next, then I'll draft the plan there." />),
      )
    if (idx >= 3)
      t.push(
        <FounderMessage key="f2">{answersSummary(answers)}</FounderMessage>,
        step(
          "goal",
          <StreamingReply id="reply-goal" text="I've drafted the goal on the right. One risk: billing is tight for two engineers, so I've flagged it rather than change your goal.">
            {stage === "goal" && (
              <div className="flex gap-2">
                <Button onClick={() => advance("plan")}>
                  Draft projects <ArrowRight />
                </Button>
                <Button variant="outline" onClick={() => document.getElementById("composer")?.focus()}>
                  Change goal
                </Button>
              </div>
            )}
          </StreamingReply>,
        ),
      )
    if (idx >= 4)
      t.push(
        <FounderMessage key="f3">Looks right. Merge support into launch readiness, then break it into tasks.</FounderMessage>,
        step(
          "plan",
          <StreamingReply
            id="reply-plan"
            text={[{ text: "Plan v1 is on the right:", strong: true }, { text: "2 milestones, 5 projects and 34 tasks. I haven't assigned anyone or set dates, because I don't know them yet." }]}
          >
            <Accordion className="rounded-xl bg-sunken px-4 dark:bg-raised">
              <AccordionItem value="assumptions">
                <AccordionTrigger className="text-sm font-normal text-fg hover:no-underline">What I assumed, and the biggest risk</AccordionTrigger>
                <AccordionContent className="space-y-2 text-[13px] text-fg-secondary">
                  <ul className="list-disc space-y-1 pl-4">
                    <li>Everyone works full-time on the launch, as you said.</li>
                    <li>Project windows are suggestions inside the 90 days, not due dates.</li>
                    <li>Still open: owners for every task, all due dates, and any fixed dates.</li>
                  </ul>
                  <p className="text-critical">Biggest risk: billing and sign-up both need the two engineers in weeks 1–6.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </StreamingReply>,
        ),
      )
    if (idx >= 5)
      t.push(
        step(
          "approved",
          <StreamingReply id="reply-approved" text="Saved to your workspace: 1 goal, 5 projects and 34 tasks. Nobody was assigned or notified. Owners and due dates are still open for all 34 tasks.">
            <Button variant="outline" onClick={() => go({ type: "section", section: "goals" })}>
              View in Goals
            </Button>
          </StreamingReply>,
        ),
      )
    return t
  }

  /* ---------- What the current view shows ---------- */

  const conv = view.type === "chat" ? conversations.find((c) => c.id === view.id) : undefined
  let title = ""
  let chip = "Workspace"
  let thread: ReactNode[] = []

  if (view.type === "chat" && conv) {
    title = conv.title
    if (conv.id === PLAN_ID) {
      thread = planThread()
      chip = stage === "approved" ? `Goal · ${metricLabel}` : stage === "goal" || stage === "plan" ? "Launch plan · draft" : "Workspace"
    } else {
      thread = conv.thread.map((m, i) => (m.from === "you" ? <FounderMessage key={i}>{m.text}</FounderMessage> : <AgentMessage key={i}><p>{m.text}</p></AgentMessage>))
      chip = conv.chip
    }
    thread.push(...followUps(key))
  } else if (view.type === "section") {
    const s = SECTION_THREADS[view.section]
    title = s.title
    chip = s.chip
    if (s.you) thread.push(<FounderMessage key="sy">{s.you}</FounderMessage>)
    thread.push(
      <AgentMessage key="sf">
        <p>{s.foundry}</p>
      </AgentMessage>,
      ...followUps(key),
    )
  }

  const conversationColumn = (narrow?: boolean) => (
    <>
      <div className={narrow ? "flex-1 overflow-y-auto px-6 py-4" : "flex-1 overflow-y-auto px-12 py-4"}>
        <div key={key} ref={follow} className={narrow ? "flex flex-col gap-6" : "mx-auto flex max-w-[720px] flex-col gap-7"}>
          {thread}
          <div ref={endRef} />
        </div>
      </div>
      <div className={narrow ? "flex flex-col gap-2 px-4 pb-4" : "mx-auto flex w-full max-w-[816px] flex-col gap-2 px-12 pb-6"}>
        {view.type === "chat" && view.id === PLAN_ID && stage === "questions" && !thinking && (
          <QuestionCard key={qIndex} question={QUESTIONS[qIndex]} step={qIndex + 1} total={QUESTIONS.length} onAnswer={answer} />
        )}
        <Composer value={input} onChange={setInput} onSend={send} placeholder={narrow ? "Ask about this…" : "Reply to Foundry…"} chip={chip} />
      </div>
    </>
  )

  const overlay = roomy ? {} : { overlay: true, onClose: () => setSideOpen(false) }
  const workspaceView = view.type === "section"

  let main: ReactNode
  let side: ReactNode = null
  let sideLabel = ""

  if (view.type === "new" && !onboarded) {
    // First visit: the animated pixel landing. Get started opens the workspace and its navigation.
    const rise = (delay: number) => ({ animation: `foundry-fade-up 600ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms both` })
    main = (
      <div className="relative flex flex-1 items-center justify-center px-8 pb-24">
        <PixelField />
        <div className="relative z-10 flex max-w-[760px] flex-col items-center text-center">
          <TextReveal
            as="h1"
            text={["Where founders turn big goals", "into plans that ship."]}
            delay={0.15}
            className="font-heading text-[40px] leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-[56px]"
          />
          <TextReveal
            text="Tell Foundry what you're building. It drafts the goal, milestones and tasks with you, and nothing is saved until you approve it."
            delay={1}
            stagger={0.025}
            blur={6}
            yOffset="20%"
            className="mt-5 max-w-[520px] text-base leading-relaxed text-pretty text-fg-secondary sm:text-lg"
          />
          <Button className="mt-9 h-11 px-6 text-[15px]" onClick={markOnboarded} style={rise(1750)}>
            Get started <ArrowRight />
          </Button>
        </div>
      </div>
    )
  } else if (view.type === "new") {
    main = (
      <div className="relative flex flex-1 items-center justify-center px-8 pb-16">
        <div className="relative z-10 flex w-full max-w-[660px] flex-col items-center">
          <h1 className="font-heading text-[28px] font-medium tracking-[-0.02em] text-fg">
            {greeting()}, {USER.first}
          </h1>
          <Composer className="mt-6 w-full" value={input} onChange={setInput} onSend={send} placeholder="What are you working towards?" chip="Workspace" autoFocus />
          <div className="mt-4.5 flex flex-wrap justify-center gap-2">
            {SUGGESTED_PROMPTS.map((p) => (
              <Button key={p.label} variant="outline" className="h-9 px-4.5 text-[13px] font-normal" onClick={() => setInput(p.text)}>
                {p.label}
              </Button>
            ))}
          </div>
          <p className="mt-5.5 text-[11px] text-fg-muted">Nothing enters your workspace until you approve it.</p>
        </div>
      </div>
    )
  } else if (workspaceView && view.type === "section") {
    const sectionLabel = { goals: "Goals", projects: "Projects", tasks: "Tasks", team: "Team", settings: "Settings" }[view.section]
    const pageTrail = {
      rootLabel: sectionLabel,
      onRoot: () => {
        setDetail(null)
        setTrail([])
      },
      // Every page visited on the way here, so any of them is one click away.
      steps: trail.map((d, i) => ({
        label: detailLabel(d),
        onClick: () => {
          setDetail(d)
          setTrail(trail.slice(0, i))
        },
      })),
    }
    main = (
      <div className="flex min-h-0 flex-1 flex-col">
        {detail?.kind === "goal" ? (
          <GoalDetailView id={detail.id} onOpen={open} trail={pageTrail} />
        ) : detail?.kind === "project" ? (
          <ProjectDetailView id={detail.id} onOpen={open} trail={pageTrail} />
        ) : detail?.kind === "task" ? (
          <TaskDetailView id={detail.id} onOpen={open} trail={pageTrail} />
        ) : view.section === "goals" ? (
          <GoalsView draft={draftPlan} approved={approvedGoal} onOpen={open} onNew={() => go({ type: "new" })} />
        ) : view.section === "projects" ? (
          <ProjectsView draft={stage === "plan" ? draftPlan : undefined} onOpen={open} />
        ) : view.section === "tasks" ? (
          <TasksView onOpen={open} />
        ) : view.section === "team" ? (
          <PageView title="Team" count={4}>
            <TeamPanel seed={seed} />
          </PageView>
        ) : (
          <PageView title="Settings">
            <SettingsPanel dark={dark} onToggleTheme={() => setDark((d) => !d)} onReplay={replayFirstRun} />
          </PageView>
        )}
      </div>
    )
    sideLabel = "Chat"
    side = (
      <ContextPanel title={title} width={400} bare {...overlay}>
        {conversationColumn(true)}
      </ContextPanel>
    )
  } else {
    main = (
      <div className="flex min-h-0 flex-1 flex-col">
        <TopBar showMenu={!tablet && onboarded} showBrand={!onboarded} onOpenNav={() => setNavOverlay(true)}>
          <h1 className="truncate text-sm font-medium text-fg">{title}</h1>
        </TopBar>
        {conversationColumn()}
      </div>
    )
    if (view.type === "chat" && conv?.id === PLAN_ID && ["understanding", "questions", "goal", "plan"].includes(stage)) {
      sideLabel = "Plan"
      if (stage === "understanding" || stage === "questions")
        side = (
          <ContextPanel title="Launch plan" badge={<DraftBadge />} {...overlay}>
            <UnderstandingPanel answers={answers} />
          </ContextPanel>
        )
      else if (thinking)
        side = (
          <ContextPanel title="Launch plan" badge={<DraftBadge />} width={480} {...overlay}>
            <div className="space-y-3" aria-hidden>
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded-xl bg-draft" />
              ))}
            </div>
          </ContextPanel>
        )
      else if (stage === "goal")
        side = (
          <ContextPanel title="Launch plan" badge={<DraftBadge />} width={480} {...overlay}>
            <GoalPanel />
          </ContextPanel>
        )
      else
        side = (
          <ContextPanel
            title="Launch plan"
            badge={<DraftBadge />}
            meta={<span className="font-mono text-xs text-fg-muted">v1</span>}
            width={480}
            {...overlay}
            footer={
              <div className="flex items-center gap-2 border-t border-line-subtle px-6 py-3">
                <p className="flex-1 text-xs text-fg-muted">Nothing is saved until you approve.</p>
                <Button variant="ghost" onClick={() => advance("goal")}>
                  Discard
                </Button>
                <Button onClick={() => advance("approved")}>Approve plan</Button>
              </div>
            }
          >
            <PlanPanel />
          </ContextPanel>
        )
    } else if (view.type === "chat" && conv?.today) {
      sideLabel = "Today"
      side = (
        <ContextPanel title="Today" meta={<span className="text-xs text-fg-muted">{new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</span>} {...overlay}>
          <TodayPanel onOpenGoal={() => open({ kind: "goal", id: "beta" })} />
        </ContextPanel>
      )
    }
  }

  const sidebarProps = {
    view,
    conversations,
    onNewChat: () => go({ type: "new" }),
    onOpenChat: (id: string) => go({ type: "chat", id }),
    onNavigate: (s: Section) => go({ type: "section", section: s }),
    onPin: pin,
    onRename: rename,
    onDelete: remove,
    seed,
    onReroll: reroll,
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-base">
      {onboarded && tablet && (wide && navExpanded ? <Sidebar {...sidebarProps} onCollapse={() => setNavExpanded(false)} /> : <Rail view={view} seed={seed} onExpand={() => (wide ? setNavExpanded(true) : setNavOverlay(true))} onNewChat={sidebarProps.onNewChat} onNavigate={sidebarProps.onNavigate} />)}
      {onboarded && navOverlay && (
        <>
          <div className="fixed inset-0 z-30 bg-black/30" onClick={() => setNavOverlay(false)} aria-hidden />
          <Sidebar {...sidebarProps} overlay onCollapse={() => setNavOverlay(false)} />
        </>
      )}

      <main className="relative flex min-w-0 flex-1 flex-col">
        {view.type === "new" && (!tablet || !onboarded) && (
          <div className="absolute inset-x-0 top-0 z-10">
            <TopBar showMenu={onboarded} showBrand onOpenNav={() => setNavOverlay(true)} />
          </div>
        )}
        {workspaceView && !tablet && <TopBar showMenu onOpenNav={() => setNavOverlay(true)} />}
        {main}
        {!roomy && side && (
          <Button variant="outline" size="sm" className="absolute top-3.5 right-4 z-10" onClick={() => setSideOpen(true)}>
            {sideLabel === "Chat" ? <MessageSquare /> : <PanelRight />} {sideLabel}
          </Button>
        )}
      </main>

      {roomy
        ? side
        : sideOpen &&
          side && (
            <>
              <div className="fixed inset-0 z-30 bg-black/30" onClick={() => setSideOpen(false)} aria-hidden />
              {side}
            </>
          )}
    </div>
  )
}
