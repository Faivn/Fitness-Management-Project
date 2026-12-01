import { ArrowRight, PanelRight } from "lucide-react"
import { type ReactNode, useEffect, useRef, useState } from "react"
import { useSessionSeed } from "@/components/foundry/avatar"
import { AgentMessage, Composer, FounderMessage, Thinking } from "@/components/foundry/chat"
import { DraftBadge, GoalPanel, PlanPanel, UnderstandingPanel } from "@/components/foundry/plan"
import { QuestionCard } from "@/components/foundry/question-card"
import { ContextPanel, Sidebar, TopBar } from "@/components/foundry/shell"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  type Answers,
  DEMO_ANSWERS,
  LAUNCH_PROMPT,
  labelFor,
  QUESTIONS,
  type Stage,
  STAGES,
  SUGGESTED_PROMPTS,
} from "@/lib/flow"

const ORDER = STAGES.map((s) => s.id)
const stageFromHash = (): Stage => {
  const h = window.location.hash.replace("#/", "") as Stage
  return ORDER.includes(h) ? h : "welcome"
}
const answersFor = (stage: Stage): Answers => (stage === "goal" || stage === "plan" ? DEMO_ANSWERS : {})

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

export default function App() {
  const wide = useMedia("(min-width: 1200px)")
  const roomy = useMedia("(min-width: 1024px)")
  const [planOpen, setPlanOpen] = useState(false)
  const [stage, setStage] = useState<Stage>(stageFromHash)
  const [answers, setAnswers] = useState<Answers>(() => answersFor(stageFromHash()))
  const [prompt, setPrompt] = useState(LAUNCH_PROMPT)
  const [qIndex, setQIndex] = useState(0)
  const [input, setInput] = useState("")
  const [thinking, setThinking] = useState(false)
  const [extra, setExtra] = useState<string[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(() => window.matchMedia("(min-width: 1200px)").matches)
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("foundry-theme") === "dark"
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

  useEffect(() => {
    const onHash = () => {
      const s = stageFromHash()
      setStage(s)
      setAnswers(answersFor(s))
      setQIndex(0)
      setExtra([])
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [stage, thinking, extra, qIndex])

  /** Move forward with a short "thinking" beat, like the agent would. */
  const advance = (next: Stage, nextAnswers?: Answers) => {
    if (nextAnswers) setAnswers(nextAnswers)
    setThinking(true)
    setStage(next)
    history.replaceState(null, "", `#/${next}`)
    window.setTimeout(() => setThinking(false), 900)
  }

  // Understanding hands over to the first question once the agent has replied.
  useEffect(() => {
    if (stage !== "understanding" || thinking) return
    const t = window.setTimeout(() => advance("questions"), 1400)
    return () => window.clearTimeout(t)
  }, [stage, thinking])

  const send = () => {
    const text = input.trim()
    if (!text) return
    setInput("")
    if (stage === "welcome") {
      setPrompt(text)
      advance("understanding", {})
    } else {
      setExtra((e) => [...e, text])
    }
  }

  const answer = (value: string | undefined, target?: string) => {
    const q = QUESTIONS[qIndex]
    const next: Answers = { ...answers, [q.id]: value, ...(target ? { target } : {}) }
    if (qIndex < QUESTIONS.length - 1) {
      setAnswers(next)
      setQIndex(qIndex + 1)
    } else {
      advance("goal", next)
    }
  }

  const idx = ORDER.indexOf(stage)
  const last = (s: Stage) => stage === s && thinking

  const thread: ReactNode[] = []
  if (idx >= 1) {
    thread.push(
      <FounderMessage key="f1" seed={seed} onReroll={reroll}>
        {prompt}
      </FounderMessage>,
    )
    thread.push(
      last("understanding") ? (
        <Thinking key="t1" label="Reading your request" />
      ) : (
        <AgentMessage key="a1">
          <p>Got it. I've noted what you told me on the right. A few quick questions next, then I'll draft the plan there.</p>
        </AgentMessage>
      ),
    )
  }
  if (idx >= 3) {
    thread.push(
      <FounderMessage key="f2" seed={seed} onReroll={reroll}>
        {answersSummary(answers)}
      </FounderMessage>,
    )
    thread.push(
      last("goal") ? (
        <Thinking key="t2" label="Drafting the goal" />
      ) : (
        <AgentMessage key="a2">
          <p>I've drafted the goal on the right. One risk: billing is tight for two engineers, so I've flagged it rather than change your goal.</p>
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
        </AgentMessage>
      ),
    )
  }
  if (idx >= 4) {
    thread.push(
      <FounderMessage key="f3" seed={seed} onReroll={reroll}>
        Looks right. Merge support into launch readiness, then break it into tasks.
      </FounderMessage>,
    )
    thread.push(
      last("plan") ? (
        <Thinking key="t3" label="Breaking projects into tasks" />
      ) : (
        <AgentMessage key="a3">
          <p>Plan v1 is on the right: 5 projects, 34 tasks. I haven't assigned anyone or set dates, because I don't know them yet.</p>
          <Accordion className="rounded-xl border border-line-subtle bg-raised px-4">
            <AccordionItem value="assumptions">
              <AccordionTrigger className="text-sm font-normal text-fg hover:no-underline">What I assumed, and the biggest risk</AccordionTrigger>
              <AccordionContent className="space-y-2 text-[13px] text-fg-secondary">
                <p>Everyone works full-time on the launch, as you said. Project windows are suggestions inside the 90 days, not due dates.</p>
                <p>Still open: owners for every task, all due dates, and any fixed dates inside the window.</p>
                <p className="text-warning">Biggest risk: billing and the sign-up flow both need the two engineers in weeks 1–6.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </AgentMessage>
      ),
    )
  }
  extra.forEach((t, i) => {
    thread.push(
      <FounderMessage key={`x${i}`} seed={seed} onReroll={reroll}>
        {t}
      </FounderMessage>,
    )
    thread.push(
      <AgentMessage key={`xa${i}`}>
        <p className="text-fg-secondary">Noted. Editing the plan from chat arrives in the next prototype.</p>
      </AgentMessage>,
    )
  })

  const panelMode = roomy ? {} : { overlay: true, onClose: () => setPlanOpen(false) }
  const chip = stage === "goal" || stage === "plan" ? "Launch plan · draft" : "Workspace · empty"

  const panel =
    stage === "understanding" || stage === "questions" ? (
      <ContextPanel title="Launch plan" badge={<DraftBadge />} {...panelMode}>
        <UnderstandingPanel answers={answers} />
      </ContextPanel>
    ) : stage === "goal" && !thinking ? (
      <ContextPanel title="Launch plan" badge={<DraftBadge />} width={480} {...panelMode}>
        <GoalPanel answers={answers} />
      </ContextPanel>
    ) : stage === "plan" && !thinking ? (
      <ContextPanel
        title="Launch plan"
        badge={<DraftBadge />}
        meta={<span className="font-mono text-xs text-fg-muted">v1</span>}
        width={480}
        {...panelMode}
        footer={
          <div className="flex items-center gap-2 border-t border-line-subtle px-6 py-3">
            <p className="flex-1 text-xs text-fg-muted">Nothing is saved until you approve.</p>
            <Button variant="ghost" onClick={() => (window.location.hash = "#/goal")}>
              Discard
            </Button>
            <Button title="The approval summary is the next screen to build">Approve plan</Button>
          </div>
        }
      >
        <PlanPanel answers={answers} />
      </ContextPanel>
    ) : stage === "goal" || stage === "plan" ? (
      <ContextPanel title="Launch plan" badge={<DraftBadge />} width={480} {...panelMode}>
        <div className="space-y-3" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-draft" />
          ))}
        </div>
      </ContextPanel>
    ) : null

  return (
    <div className="flex h-dvh overflow-hidden bg-base">
      {sidebarOpen && stage !== "welcome" && (
        <>
          {!wide && <div className="fixed inset-0 z-30 bg-black/30" onClick={() => setSidebarOpen(false)} aria-hidden />}
          <Sidebar overlay={!wide} onCollapse={() => setSidebarOpen(false)} dark={dark} onToggleTheme={() => setDark((d) => !d)} />
        </>
      )}

      <main className="flex min-w-0 flex-1 flex-col">
        <TopBar sidebarOpen={sidebarOpen && wide && stage !== "welcome"} onOpenSidebar={() => setSidebarOpen(true)}>
          {stage !== "welcome" && <h1 className="text-sm font-medium text-fg">Launch plan</h1>}
          {!roomy && panel && (
            <Button variant="outline" size="sm" className="ml-auto" onClick={() => setPlanOpen(true)}>
              <PanelRight /> Plan
            </Button>
          )}
        </TopBar>

        {stage === "welcome" ? (
          <div className="flex flex-1 items-center justify-center px-16 pb-16">
            <div className="flex w-full max-w-[660px] flex-col items-center">
              <h1 className="font-heading text-[28px] font-medium tracking-[-0.02em] text-fg">{greeting()}, Alex</h1>
              <Composer
                className="mt-6 w-full"
                value={input}
                onChange={setInput}
                onSend={send}
                placeholder="What are you working towards?"
                chip={chip}
                autoFocus
              />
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
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-12 py-4">
              <div className="mx-auto flex max-w-[720px] flex-col gap-7">
                {thread}
                <div ref={endRef} />
              </div>
            </div>
            <div className="mx-auto flex w-full max-w-[816px] flex-col gap-2 px-12 pb-6">
              {stage === "questions" && !thinking && (
                <QuestionCard key={qIndex} question={QUESTIONS[qIndex]} step={qIndex + 1} total={QUESTIONS.length} onAnswer={answer} />
              )}
              <Composer value={input} onChange={setInput} onSend={send} placeholder="Reply to Foundry…" chip={chip} />
            </div>
          </>
        )}
      </main>

      {roomy ? panel : planOpen && panel && (
        <>
          <div className="fixed inset-0 z-30 bg-black/30" onClick={() => setPlanOpen(false)} aria-hidden />
          {panel}
        </>
      )}
    </div>
  )
}
