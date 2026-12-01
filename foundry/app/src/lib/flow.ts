export type Stage = "welcome" | "understanding" | "questions" | "goal" | "plan" | "approved"

export const STAGES: { id: Stage; label: string }[] = [
  { id: "welcome", label: "Welcome" },
  { id: "understanding", label: "Understanding" },
  { id: "questions", label: "Questions" },
  { id: "goal", label: "Goal" },
  { id: "plan", label: "Plan v1" },
  { id: "approved", label: "Approved" },
]

export const LAUNCH_PROMPT =
  "I want to launch my SaaS product in 90 days. I have a team of four people: two engineers, one designer and one marketing lead. Help me create a realistic launch plan."

export const SUGGESTED_PROMPTS = [
  { label: "Plan a product launch", text: LAUNCH_PROMPT },
  { label: "Set a goal for this quarter", text: "Help me set one clear goal for this quarter." },
  { label: "Review what's overdue", text: "What's overdue across my projects, and what should I do about it?" },
]

export type QuestionId = "launch" | "state" | "success" | "start"

export interface Question {
  id: QuestionId
  text: string
  why: string
  options: { value: string; label: string; hint: string }[]
  withTarget?: boolean
}

const DAY = 24 * 60 * 60 * 1000
const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
export const TODAY = new Date()
export const TARGET_DATE = new Date(TODAY.getTime() + 90 * DAY)
export const TODAY_LABEL = fmt(TODAY)
export const TARGET_LABEL = fmt(TARGET_DATE)

export const QUESTIONS: Question[] = [
  {
    id: "launch",
    text: "What does “launch” mean for you?",
    why: "This sets what “done” looks like.",
    options: [
      { value: "paid", label: "Public launch with paid plans", hint: "Open sign-up and start charging" },
      { value: "beta", label: "Public beta", hint: "Open sign-up, no billing yet" },
      { value: "waitlist", label: "Open the waitlist", hint: "Invite people in batches" },
    ],
  },
  {
    id: "state",
    text: "Where is the product today?",
    why: "This decides how much build work the plan needs.",
    options: [
      { value: "idea", label: "Idea", hint: "Nothing built yet" },
      { value: "prototype", label: "Prototype", hint: "Clickable or partly built" },
      { value: "private-beta", label: "Private beta with users", hint: "Real people are using it" },
      { value: "live", label: "Live, not launched", hint: "Working, but not announced" },
    ],
  },
  {
    id: "success",
    text: "How will you know the launch worked?",
    why: "The goal is measured against this.",
    options: [
      { value: "paying customers", label: "Paying customers", hint: "People on a paid plan" },
      { value: "sign-ups", label: "Sign-ups", hint: "New accounts created" },
      { value: "revenue", label: "Revenue", hint: "Monthly recurring revenue" },
      { value: "active users", label: "Active users", hint: "People using it each week" },
    ],
    withTarget: true,
  },
  {
    id: "start",
    text: "When do the 90 days start?",
    why: "This sets the target date.",
    options: [
      { value: "today", label: `Today · ${TODAY_LABEL} → ${TARGET_LABEL}`, hint: "Target date is derived from this" },
      { value: "other", label: "Another date", hint: "Pick a start date" },
    ],
  },
]

export type Answers = Partial<Record<QuestionId, string>> & { target?: string }

/** Answers used when a stage is opened directly, so every screen can be shown on its own. */
export const DEMO_ANSWERS: Answers = {
  launch: "paid",
  state: "private-beta",
  success: "paying customers",
  target: "200",
  start: "today",
}

export const labelFor = (q: QuestionId, value?: string) =>
  QUESTIONS.find((x) => x.id === q)?.options.find((o) => o.value === value)?.label

export const PROJECTS = [
  {
    name: "Product ready for public use",
    window: "wk 1–6 · Engineering",
    color: "text-chart-1",
    tasks: [
      { title: "Define launch scope and cut list", priority: "High" },
      { title: "Fix the top beta bugs", priority: "High" },
      { title: "Harden self-serve onboarding", priority: "High" },
      { title: "Load test at 10× beta traffic", priority: "Medium" },
    ],
    more: 4,
  },
  {
    name: "Pricing and billing",
    window: "wk 2–7 · Engineering",
    color: "text-chart-2",
    tasks: [
      { title: "Choose plans and price points", priority: "High" },
      { title: "Integrate the billing provider", priority: "High" },
      { title: "Build upgrade and cancel flows", priority: "Medium" },
    ],
    more: 4,
  },
  {
    name: "Website and sign-up",
    window: "wk 3–9 · Design",
    color: "text-chart-3",
    tasks: [
      { title: "Design the pricing page", priority: "High" },
      { title: "Rewrite the homepage for launch", priority: "Medium" },
    ],
    more: 5,
  },
  {
    name: "Launch readiness and support",
    window: "wk 6–11 · You",
    color: "text-chart-4",
    tasks: [
      { title: "Set up the help centre", priority: "Medium" },
      { title: "Run a launch-day dry run", priority: "High" },
    ],
    more: 4,
  },
  {
    name: "Launch campaign",
    window: "wk 8–13 · Marketing",
    color: "text-chart-5",
    tasks: [
      { title: "Plan the launch announcement", priority: "High" },
      { title: "Line up launch partners", priority: "Medium" },
    ],
    more: 4,
  },
]
