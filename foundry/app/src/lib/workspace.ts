/** Seeded workspace, matching the 02 Workspace and 01 Shell pages in Foundry.pen. */

export type Section = "goals" | "projects" | "tasks" | "team" | "settings"
export type Detail = { kind: "goal"; id: string } | { kind: "project"; id: string } | { kind: "task"; id: string } | null

export const USER = { name: "Alex Rivera", first: "Alex", role: "Solo founder" }

export type Health = "on-track" | "at-risk" | "behind" | "done" | "draft"
export type Who = { kind: "you" } | { kind: "person"; name: string } | { kind: "unassigned" }

export const YOU: Who = { kind: "you" }
export const SAM: Who = { kind: "person", name: "Sam Okafor" }
export const PRIYA: Who = { kind: "person", name: "Priya Nair" }
export const TOM: Who = { kind: "person", name: "Tom Beck" }
export const NOBODY: Who = { kind: "unassigned" }

export interface Goal {
  id: string
  title: string
  outcome: string
  metric: string
  successMetric?: string
  deadline: string
  progress: number | null
  health: Health
  projectIds: string[]
  projectCountOnly?: number
  owner: Who
  /** Goal → milestones → projects → tasks. Milestone names are the founder's own. */
  milestones?: Milestone[]
}

export interface Milestone {
  id: string
  title: string
  projectIds: string[]
}

export interface Project {
  id: string
  code: string
  name: string
  goalId: string
  outcome: string
  owner: Who
  contributors: Who[]
  deadline: string
  window?: string
  health: Health
  status: string
  priority: string
  taskIds: string[]
  tint: string
}

export type Bucket = "Overdue" | "Today" | "Upcoming" | "Done"

export interface Task {
  id: string
  code: string
  title: string
  projectId: string
  bucket: Bucket
  status: "To do" | "In progress" | "Done"
  priority: "High" | "Medium" | "Low"
  assignee: Who
  /** Anyone else working on the task alongside the assignee. */
  also?: Who[]
  due: string
  checklist?: { text: string; done: boolean }[]
  description?: string
  activity?: { when: string; text: string; draft?: boolean }[]
}

export const GOALS: Goal[] = [
  {
    id: "beta",
    title: "Launch Foundry beta",
    outcome: "200 founders actively using Foundry before the public launch.",
    metric: "200 beta founders",
    successMetric: "200 activated beta founders",
    deadline: "1 Mar 2027 · 89 days left",
    progress: 34,
    health: "on-track",
    projectIds: ["pricing", "onboarding", "invites"],
    owner: YOU,
    milestones: [
      { id: "m1", title: "Milestone 1", projectIds: ["pricing", "onboarding", "invites"] },
      { id: "m2", title: "Milestone 2", projectIds: [] },
      { id: "m3", title: "Milestone 3", projectIds: [] },
    ],
  },
  {
    id: "visitors",
    title: "Reach 10k monthly visitors",
    outcome: "Enough monthly traffic to fill the beta waitlist without paid ads.",
    metric: "10k visitors",
    successMetric: "10,000 monthly unique visitors",
    deadline: "31 Jan 2027 · 61 days left",
    progress: 12,
    health: "at-risk",
    projectIds: [],
    projectCountOnly: 2,
    owner: YOU,
  },
]

export const PROJECTS: Project[] = [
  {
    id: "pricing",
    code: "PRJ-03",
    name: "Pricing page",
    goalId: "beta",
    outcome: "Done when a founder can subscribe and pay without help.",
    owner: YOU,
    contributors: [SAM, PRIYA],
    deadline: "13 Dec",
    window: "6–13 Dec",
    health: "on-track",
    status: "In progress",
    priority: "High",
    taskIds: ["t-table", "t-stripe", "t-copy", "t-trial", "t-review"],
    tint: "text-chart-1",
  },
  {
    id: "onboarding",
    code: "PRJ-04",
    name: "Beta-ready onboarding",
    goalId: "beta",
    outcome: "Done when a new founder reaches their first plan without help.",
    owner: SAM,
    contributors: [PRIYA],
    deadline: "20 Dec",
    health: "on-track",
    status: "In progress",
    priority: "High",
    taskIds: ["t-checklist", "t-emails"],
    tint: "text-chart-3",
  },
  {
    id: "invites",
    code: "PRJ-05",
    name: "Beta invite campaign",
    goalId: "beta",
    outcome: "Done when 40 founders are invited and 20 have booked a call.",
    owner: NOBODY,
    contributors: [],
    deadline: "14 Dec",
    health: "behind",
    status: "Not started",
    priority: "High",
    taskIds: ["t-invite", "t-shortlist"],
    tint: "text-chart-2",
  },
]

/** Recorded progress for projects whose full task lists aren't modelled here. */
export const PROJECT_PROGRESS: Record<string, { done: number; total: number }> = {
  pricing: { done: 2, total: 5 },
  onboarding: { done: 4, total: 9 },
  invites: { done: 2, total: 8 },
}

export const TASKS: Task[] = [
  {
    id: "t-invite",
    code: "OPEN-12",
    title: "Send the beta invite email",
    projectId: "invites",
    bucket: "Overdue",
    status: "In progress",
    priority: "High",
    assignee: NOBODY,
    due: "29 Nov · 2 days late",
    description: "Email the 40 shortlisted founders with the beta page link and a booking link for a 20-minute call. Segment by audience size.",
    checklist: [
      { text: "Load the 40 founder emails", done: true },
      { text: "Write the email body", done: false },
      { text: "Add the booking link", done: false },
    ],
    activity: [
      { when: "07:53", text: "Foundry drafted the email", draft: true },
      { when: "29 Nov", text: "Alex created this task" },
      { when: "26 Nov", text: "Due date moved from 26 Nov to 29 Nov" },
    ],
  },
  {
    id: "t-copy",
    code: "OPEN-08",
    title: "Write the pricing page copy",
    projectId: "pricing",
    bucket: "Today",
    status: "In progress",
    priority: "High",
    assignee: YOU,
    also: [SAM],
    due: "Today",
    checklist: [
      { text: "Plan names", done: true },
      { text: "Feature table", done: true },
      { text: "FAQ", done: false },
      { text: "Trial terms", done: false },
    ],
  },
  { id: "t-checklist", code: "OPEN-09", title: "Review onboarding checklist with Sam", projectId: "onboarding", bucket: "Today", status: "To do", priority: "Medium", assignee: YOU, also: [SAM], due: "Today" },
  { id: "t-emails", code: "OPEN-10", title: "Draft onboarding emails", projectId: "onboarding", bucket: "Upcoming", status: "To do", priority: "Medium", assignee: PRIYA, due: "Thu 3 Dec" },
  { id: "t-shortlist", code: "OPEN-11", title: "Shortlist 40 beta founders", projectId: "invites", bucket: "Upcoming", status: "To do", priority: "High", assignee: YOU, also: [PRIYA, TOM], due: "Fri 4 Dec" },
  {
    id: "t-trial",
    code: "OPEN-13",
    title: "Set up trial and refund rules",
    projectId: "pricing",
    bucket: "Upcoming",
    status: "To do",
    priority: "Medium",
    assignee: SAM,
    due: "This week",
    checklist: [
      { text: "Trial length", done: false },
      { text: "Refund window", done: false },
      { text: "Cancellation email", done: false },
    ],
  },
  { id: "t-review", code: "OPEN-14", title: "Review the page with Sam", projectId: "pricing", bucket: "Upcoming", status: "To do", priority: "Low", assignee: YOU, also: [SAM], due: "This week" },
  { id: "t-table", code: "OPEN-06", title: "Draft the pricing table copy", projectId: "pricing", bucket: "Done", status: "Done", priority: "High", assignee: YOU, due: "6 Dec" },
  { id: "t-stripe", code: "OPEN-07", title: "Wire Stripe checkout and tax", projectId: "pricing", bucket: "Done", status: "Done", priority: "High", assignee: SAM, due: "10 Dec" },
]

/** People a project or task can be assigned to. */
export const ASSIGNABLE: Who[] = [YOU, SAM, PRIYA, TOM, NOBODY]
export const whoLabel = (w: Who) => (w.kind === "you" ? "You" : w.kind === "person" ? w.name : "Unassigned")
export const sameWho = (a: Who, b: Who) => whoLabel(a) === whoLabel(b)
/** First name only, to keep chips short. */
export const shortName = (w: Who) => (w.kind === "person" ? w.name.split(" ")[0] : whoLabel(w))
/** Everyone on a task: the assignee first, then anyone working with them. */
export const assigneesOf = (t: Task): Who[] => {
  const all = [t.assignee, ...(t.also ?? [])].filter((w) => w.kind !== "unassigned")
  return all.length ? all : [NOBODY]
}

export const TEAM = [
  { name: "Alex Rivera", role: "Founder", load: "5 open", owner: true },
  { name: "Sam Okafor", role: "Engineer", load: "4 open · 3 due" },
  { name: "Priya Nair", role: "Designer", load: "2 open" },
  { name: "Tom Beck", role: "Marketing", load: "3 open · 1 late", warn: true },
]

export const HOME = {
  needsYou: ["Plan v2 is ready to review", "2 tasks still need a date", "Beta invite list has no owner"],
  priorities: [
    { title: "Write the pricing page copy", meta: "Pricing page · due today", done: false },
    { title: "Review onboarding checklist with Sam", meta: "Beta-ready onboarding · due today", done: false },
    { title: "Shortlist 40 beta founders", meta: "Beta invite campaign · due Fri", done: false },
  ],
  upcoming: [
    { date: "05 Dec", title: "Ship the pricing page", project: "Pricing page" },
    { date: "14 Dec", title: "Send beta invitations", project: "Beta invite campaign" },
    { date: "18 Dec", title: "First beta onboarding call", project: "Beta-ready onboarding" },
  ],
}

export const SETTINGS = [
  { group: "Appearance", rows: [["Theme", "theme"], ["Density", "Comfortable"]] },
  { group: "AI assistance", rows: [["Agent context", "Approved records only"], ["Ask before changes", "On"], ["Proactive suggestions", "On"]] },
  { group: "Workspace", rows: [["Name", "Foundry launch"], ["Time zone", "Europe/Lisbon"], ["Start of week", "Monday"]] },
  { group: "Data", rows: [["Export workspace", "JSON"], ["Version history", "Kept forever"]] },
] as const

/* ---------- Conversations ---------- */

export interface Conversation {
  id: string
  title: string
  pinned: boolean
  /** Higher is more recent. */
  activity: number
  chip: string
  thread: { from: "you" | "foundry"; text: string }[]
  /** Shows the Today context panel beside this conversation. */
  today?: boolean
}

export const PLAN_ID = "launch-plan"

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "beta-launch",
    title: "Foundry beta launch",
    pinned: true,
    activity: 9,
    chip: "Goal · Launch Foundry beta",
    today: true,
    thread: [
      { from: "foundry", text: "Your beta launch plan is in review. It has one goal, three projects and eleven tasks. Two items still need a date before you approve them." },
      { from: "you", text: "Move the pricing page ahead of the beta invites. I want it live before we email anyone." },
      { from: "foundry", text: "Done. That moves two tasks earlier and pushes the invite send to 14 Dec. I kept this in the draft, so nothing has changed in your workspace." },
    ],
  },
  {
    id: "investor-update",
    title: "Investor update, December",
    pinned: true,
    activity: 6,
    chip: "Workspace",
    thread: [
      { from: "you", text: "Outline the December investor update from this month's progress." },
      { from: "foundry", text: "Here's an outline: the beta launch goal at 34%, the pricing page moving ahead of invites, and the invite campaign that still needs an owner. It stays in this conversation until you share it." },
    ],
  },
  {
    id: "pricing-questions",
    title: "Beta pricing questions",
    pinned: false,
    activity: 8,
    chip: "Project · Pricing page",
    thread: [
      { from: "you", text: "What's still open on the pricing page?" },
      { from: "foundry", text: "Two tasks: the refund rules and the trial copy. Checkout is wired and tested." },
    ],
  },
  {
    id: "hiring",
    title: "Hiring the first engineer",
    pinned: false,
    activity: 5,
    chip: "Workspace",
    thread: [
      { from: "you", text: "When should I start hiring the first engineer?" },
      { from: "foundry", text: "There's no hiring goal in your workspace yet. Tell me the outcome you want and I'll draft one for you to approve." },
    ],
  },
  {
    id: "weekly-review",
    title: "Weekly review, 24 Nov",
    pinned: false,
    activity: 4,
    chip: "Workspace",
    thread: [
      { from: "you", text: "How did last week go?" },
      { from: "foundry", text: "You shipped the pricing page and wired checkout. The invite campaign slipped: it has no owner and one task is now late." },
    ],
  },
  {
    id: "onboarding-emails",
    title: "Onboarding email ideas",
    pinned: false,
    activity: 3,
    chip: "Project · Beta-ready onboarding",
    thread: [
      { from: "you", text: "Ideas for the onboarding emails?" },
      { from: "foundry", text: "Priya owns the draft, due Thursday. I'd keep it to three emails: welcome, first plan, and a check-in after a week." },
    ],
  },
]

/** The conversation docked beside each workspace view (from the designs). */
export const SECTION_THREADS: Record<Section, { title: string; chip: string; you?: string; foundry: string }> = {
  goals: {
    title: "How are my goals tracking?",
    chip: "Goal · Launch Foundry beta",
    you: "How is the beta launch goal tracking?",
    foundry: "Ahead on two projects and behind on one. Pricing is moving. The invite campaign has no owner and one of its tasks is overdue.",
  },
  projects: {
    title: "Which project is behind?",
    chip: "Workspace · 3 projects",
    you: "Which project is holding the beta back?",
    foundry: "The invite campaign. It is unassigned and its first task is past its date. Onboarding is on schedule.",
  },
  tasks: {
    title: "What should I do first today?",
    chip: "Goal · Launch Foundry beta",
    you: "What should I do first today?",
    foundry: "Start with the pricing copy, because it unblocks the invite email. The invite list has no owner, so I'd keep it out of today.",
  },
  team: {
    title: "Who is carrying the work?",
    chip: "Workspace · 4 people",
    you: "Who is carrying the most work this week?",
    foundry: "Sam. He has four open tasks, three of them due this week. Priya is clear until the onboarding copy review on Friday.",
  },
  settings: {
    title: "Settings",
    chip: "Workspace · 2 goals, 3 projects",
    foundry: "I read approved goals, projects and tasks. Drafts stay private to their conversation until you approve them.",
  },
}

export const projectOf = (id: string) => PROJECTS.find((p) => p.id === id)
export const goalOf = (id: string) => GOALS.find((g) => g.id === id)
export const taskOf = (id: string) => TASKS.find((t) => t.id === id)
