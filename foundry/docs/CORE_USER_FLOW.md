# Foundry: Core User Flow Definition

> **Scope.** This defines the interaction logic for Foundry's core journey: going from a stated business objective to an approved, executable plan. It has no visual design. It follows [PRD.md](PRD.md) (the source of truth) and applies the "Plans in the open" direction from [DESIGN_RESEARCH.md](DESIGN_RESEARCH.md) §9. Where this document makes a product decision the PRD doesn't make, it is marked **Decision**. All of them were accepted on 1 Dec 2026 and are listed in §11.

**Scenario.** A founder opens Foundry for the first time and types:

> "I want to launch my SaaS product in 90 days. I have a team of four people: two engineers, one designer and one marketing lead. Help me create a realistic launch plan."

Dates in examples assume today is **1 Dec 2026**. All answers the founder gives in the examples are illustrative.

---

## Contents

0. [Conventions](#0-conventions)
1. [End-to-end user flow](#1-end-to-end-user-flow)
2. [Stage specifications (1–10)](#2-stage-specifications)
3. [Screen inventory](#3-screen-inventory)
4. [User interaction map](#4-user-interaction-map)
5. [AI decision points](#5-ai-decision-points)
6. [Happy path](#6-happy-path)
7. [Alternative paths](#7-alternative-paths)
8. [Edge-case inventory](#8-edge-case-inventory)
9. [Acceptance criteria (cross-cutting)](#9-acceptance-criteria-cross-cutting)
10. [Traceability to the PRD](#10-traceability-to-the-prd)
11. [Accepted decisions](#11-accepted-decisions)

---

## 0. Conventions

### Panels

| Code | Panel | Role in this flow |
| --- | --- | --- |
| **L** | Left navigation | Home, Goals, Projects, My Tasks, Team, Settings. Collapsible to an icon rail. Shows counts only once records exist. |
| **C** | Central conversation | Where intent, questions, summaries, change previews and receipts appear. Always present, on every screen, in every state. |
| **R** | Right context panel | The "desk". Holds the draft plan during planning and the approved records afterwards. Can widen for review (see S-07). |

**Needs you strip.** A single strip pinned to the top of **R**, listing everything waiting on the founder: open questions, plans ready for approval, change sets to confirm, drafts kept aside, blockers. It is hidden when empty. Its count also shows on the Home item in **L**.

### Record states (draft layer)

| State | Meaning | Treatment (described, not styled) |
| --- | --- | --- |
| **Draft** | Proposed. Exists only inside a plan. Not in the workspace. | Visibly provisional (e.g. dashed edge, "Draft" label). Never counted in Goals / Projects / My Tasks. |
| **Approved** | Saved to the workspace by an explicit approval. | Solid. Appears in navigation, counts, Home and My Tasks. |

Item-level marks inside a draft:

| Mark | Meaning |
| --- | --- |
| **Suggested** | Written by the agent and not touched by the founder. |
| **Edited by you** | Changed by the founder. **Locked**: the agent won't change it unless the founder includes it in a request. |
| **Removed** | Taken out of the plan. Stays visible (struck through, with Restore) until approval, then dropped. |
| **Needs info** | A required field is unresolved (see the rules below). |
| **Kept as draft** | Excluded from an approval on purpose. Survives the approval as a draft. |

### Field provenance

Every generated field shows where its value came from:

| Label | Source |
| --- | --- |
| **You said** | The founder's own words or answers. |
| **Workspace** | Existing approved records. |
| **Derived** | Calculated from something the founder said (e.g. "90 days" from a confirmed start date). The calculation is shown. |
| **Suggested** | The agent's own inference. Editable, and named as an inference. |
| **Unresolved** | Not known. Shown as empty-by-design ("No date", "Unassigned"), never filled with a guess. |

### Copy that keeps draft and real apart

- "Kept in draft": a change was stored in the draft. Never "saved".
- "Saved to workspace": used only after an approval.
- The plan header always states its state: "Plan v2 · Draft · not in your workspace".

### Plan versions

- **Decision:** The plan is called "Drafting" until it has a goal, projects and tasks. The first complete draft is **v1**.
- A new version is created when the agent applies a change set (regenerating, restructuring, or bulk edits requested in chat), and when the founder restores an old version.
- The founder's direct edits don't create versions. They're recorded inside the current version as "Edited by you".
- Approval freezes the current version as **"Approved (vN)"**. Versions are never deleted.

---

## 1. End-to-end user flow

```mermaid
flowchart TD
    A[1. Welcome<br/>empty workspace] -->|types objective| B[2. Initial conversation<br/>Understanding card]
    B --> D1{Enough to plan?}
    D1 -->|No| C[3. Clarifying questions<br/>max 4 per round, max 2 rounds]
    D1 -->|Yes| G
    C -->|answers / skips| D2{Realistic?}
    D2 -->|Concern| R[Realism options<br/>narrow scope · beta · keep with risk]
    R --> G
    D2 -->|OK| G[4. Goal draft<br/>outcome-first]
    G -->|checkpoint: looks right| P[5. Project drafts<br/>outcome, scope, suggested window]
    G -->|edit / regenerate| G
    P -->|checkpoint: break into tasks| T[6. Task drafts<br/>streamed per project]
    P -->|add / remove / edit| P
    T -->|complete| V1[Plan v1]
    V1 --> E[7. Review and editing<br/>wide review mode]
    E -->|chat change set applied| VN[Plan vN]
    VN --> E
    E -->|Approve plan| AP[8. Approval summary<br/>scope · unresolved · warnings]
    AP -->|Back| E
    AP -->|Confirm| S{Atomic save}
    S -->|fails| F[Nothing saved<br/>draft intact · retry]
    F --> AP
    S -->|succeeds| W[9. Workspace created<br/>Receipt · solid records · nav counts]
    W --> N[10. Next-action recommendation<br/>Next up · Needs you]
    N -->|change suggested| CS[Change set preview] -->|confirm| W
```

**Shape of the journey:** understand → ask → draft in three checkpoints (goal, projects, tasks) → review → approve → receipt → next action. Each checkpoint is a light "does this look right?" that saves nothing. The only point where records are written is Stage 8.

---

## 2. Stage specifications

Each stage uses the same nine headings. Acceptance criteria are numbered `AC-<stage>.<n>`.

---

### Stage 1: First-time welcome experience

**Purpose:** Get the founder typing an objective within seconds, and set the expectation that drafts appear on the right and nothing is saved without approval.

**User action**
- Arrives in an empty workspace after sign-in. (Account creation is out of scope.)

**System response**
- Loads the three-panel layout with **L** expanded and Home selected.
- **C** shows a fixed welcome message, suggested prompts and a focused composer.
- **R** shows the desk's empty state.

**AI agent behaviour**
- No model call is needed to render the welcome. **Decision:** the welcome text is static so it is instant and can't fail.
- The agent is ready but says nothing proactive yet: there's nothing to analyse.

**Information displayed**
- **C:** A welcome line ("Tell me what you want to achieve. I'll ask a few questions, then draft a plan you can edit and approve.") and 3–4 suggested prompts. One of them is close to this scenario, e.g. "Plan a product launch".
- **Composer context chips:** `Workspace · empty`. This tells the founder up front what the agent can see.
- **R empty state:** "Plans I draft appear here. Nothing goes into your workspace until you approve it."
- **L:** All six sections, with no counts. Needs you strip hidden.

**Relevant interface panel:** C (primary), R (expectation), L (orientation).

**Interaction states**
- Loading (layout skeleton) → Ready (composer focused) → Typing (send enabled) → Sending.
- Send is disabled while the composer is empty.
- Offline: banner in C. The composer keeps its text, and sending is queued or blocked with a message.

**Alternative paths**
- Clicks a suggested prompt → the composer is filled, **not sent**, so the founder can edit it first.
- Opens Goals / Projects / My Tasks first → empty states with "Ask Foundry to draft one" (focuses the composer, conversation stays) and "Create manually" (a plain form, still saved only on explicit save).
- Collapses **L** → it becomes an icon rail. The state is remembered.

**Edge cases**
- Narrow window: **R** collapses to a toggle and **L** to a rail. C is never hidden (see EC-30).
- Pasted text longer than the composer limit: accepted up to the limit, with a visible character count and a note on what was cut.
- Screen reader: the welcome is announced once, and focus lands on the composer.

**Acceptance criteria**
- **AC-1.1** A first-time user sees the welcome, suggested prompts and a focused composer without making a goal first (FR-01).
- **AC-1.2** Choosing a suggested prompt fills the composer and doesn't send it.
- **AC-1.3** The empty **R** panel states that nothing is saved without approval.
- **AC-1.4** **L** can be collapsed and expanded with mouse and keyboard, and the state persists across sessions.
- **AC-1.5** The composer shows at least one context chip describing what the agent can see.

---

### Stage 2: Initial AI conversation

**Purpose:** Show the founder what the agent understood before it plans anything.

**User action**
- Sends the launch request.

**System response**
- The message appears in C. A response streams in, with step text ("Reading your request…").
- **R** opens a **Plan shell**: "Drafting · not in your workspace", with an "Understood so far" list.

**AI agent behaviour** (decision points D1, D2)
- Classifies intent as **new plan request** (not a question about existing work).
- Extracts facts. It only takes what was said:

| Fact | Value | Provenance |
| --- | --- | --- |
| Objective | Launch a SaaS product | You said |
| Horizon | 90 days | You said |
| Team | 4 people: 2 engineers, 1 designer, 1 marketing lead | You said |
| Founder's role in the team | Unknown | Unresolved |
| Meaning of "launch" | Unknown | Unresolved |
| Product state today | Unknown | Unresolved |
| How success is measured | Unknown | Unresolved |
| Start date of the 90 days | Unknown | Unresolved |

- Replies with an **Understanding card**: the facts above in plain sentences, then the next step ("I'd like to ask four quick questions so the plan is realistic. Then I'll draft it on the right.").
- Doesn't draft goals, projects or tasks yet.

**Information displayed**
- **C:** Understanding card, with each fact editable.
- **R:** Plan shell with "Understood so far" (known facts tagged You said) and "Still open" (unresolved facts).
- **Context chips:** `Your message` · `Workspace · empty`.

**Relevant interface panel:** C (understanding), R (plan shell).

**Interaction states**
- Agent thinking (step text) → streaming → complete.
- A Stop control is shown while the agent responds. Stopping keeps whatever streamed so far, marked "Stopped".
- Agent error → "I couldn't read that request. Try again." with Retry. The founder's message is kept.

**Alternative paths**
- The founder corrects a fact on the card (e.g. "it's 3 engineers") → the fact updates in C and R, tagged You said.
- The request already includes everything (launch meaning, metric, start date) → the agent skips Stage 3 and goes to Stage 4.
- The message is a question, not a plan request ("How long do SaaS launches take?") → the agent answers in C. No plan shell is created, and it offers "Want me to plan yours?".

**Edge cases**
- Two objectives in one message ("launch and raise a seed round") → the agent proposes one plan per goal and asks which to start with (EC-02).
- A very vague request ("help me grow") → the agent asks what outcome is wanted before anything else (EC-01).
- The request mentions named people ("Ada and Tunde are the engineers") → names are recorded as You said, as people **not in the workspace** (EC-14).

**Acceptance criteria**
- **AC-2.1** Before any draft item exists, the agent shows what it understood, with a source for each fact.
- **AC-2.2** Every unknown that the plan depends on is listed as Unresolved, never filled in.
- **AC-2.3** The founder can correct any understood fact, and the correction carries into later stages.
- **AC-2.4** The Plan shell in R is labelled as not in the workspace.
- **AC-2.5** The agent's response can be stopped, and partial output is kept and marked.

---

### Stage 3: Clarifying questions

**Purpose:** Collect only the facts that change the plan, without turning into a form.

**User action**
- Answers, skips, or tells the agent to draft now.

**System response**
- Shows a **Question card** in C. Answers move into "Understood so far" in R as You said. Skipped questions stay under "Still open".

**AI agent behaviour** (D3, D4)
- **Decision:** At most **4 questions per round** and **2 rounds** before offering to draft. Questions are ordered by how much they change the plan.
- Each question shows a one-line reason, answer options, an "Other" text field and **"Skip · leave open"**.
- Options never suggest business numbers. The agent may offer metric *types*, but the target value is the founder's.

**Round 1** (required for a realistic plan)

| # | Question | Why (shown) | Options |
| --- | --- | --- | --- |
| Q1 | What does "launch" mean for you? | It sets what "done" looks like. | Public launch with paid plans · Public beta · Open the waitlist · Other |
| Q2 | Where is the product today? | It decides how much build work the plan needs. | Idea · Prototype · Private beta with users · Live, not yet launched · Other |
| Q3 | How will you know the launch worked? | The goal is measured against this. | Paying customers · Sign-ups · Revenue · Active users · Other, plus an optional **Target** number field (empty) |
| Q4 | When do the 90 days start? | It sets the target date. | Today (1 Dec 2026 → 1 Mar 2027) · Another date |

**Round 2** (optional, asked only if still relevant)

| # | Question | Why |
| --- | --- | --- |
| Q5 | Are you one of the four, or a fifth person? What will you work on? | Capacity and ownership. |
| Q6 | Is everyone full-time on this launch? | Realism check. |
| Q7 | Any fixed dates inside the 90 days (an event, an investor meeting)? | Hard constraints. |
| Q8 | Want to add names for the team now? I won't assign or invite anyone without asking. | Makes suggested assignments readable. |

- **Realism check (D4).** The agent compares scope with capacity. Example: an idea-stage product, a paid public launch and four people in 90 days. If it has a concern, it says so plainly, gives the reason, and offers choices: *narrow the scope* · *aim for a public beta first* · *keep this goal and flag the risk*. It never refuses, and never quietly changes the goal.

**Information displayed**
- **C:** Question card(s), plus a realism note if any.
- **R:** "Understood so far" (grows) and "Still open" (shrinks). A "Draft now" button is always available.
- **Needs you:** "4 questions waiting", if the founder leaves C.

**Relevant interface panel:** C (questions), R (accumulated facts).

**Interaction states**
- Unanswered → partly answered → submitted.
- Each question: open / answered / skipped. Answers can be changed until the goal is drafted, and after that through editing.
- Free-text answers are parsed. If the agent can't map one, it echoes back how it read it ("I read this as: public beta").

**Alternative paths**
- **"Just draft it"** → the agent drafts at once. Every unanswered item becomes Unresolved and is listed in the plan's Assumptions.
- The founder answers everything in one free-text message → the agent maps each answer and confirms in one line.
- The founder reveals they are solo ("Actually it's just me") → team facts are replaced. The plan follows the solo variant (AP-05).

**Edge cases**
- An answer contradicts an earlier fact ("launch is in 6 months") → the agent names the conflict and asks which is right. It doesn't pick (EC-04).
- The founder ignores the questions and asks something else → the agent answers, and the questions stay in Needs you.
- A target number that seems unusual → it's accepted as You said. The agent may say how it will treat it, but doesn't judge.

**Acceptance criteria**
- **AC-3.1** No round has more than 4 questions, and the agent offers to draft after at most 2 rounds.
- **AC-3.2** Every question can be skipped, and a skipped question becomes Unresolved, not guessed.
- **AC-3.3** No option or default proposes a business number (targets, budgets, prices).
- **AC-3.4** Answers appear in R tagged You said.
- **AC-3.5** If the agent has a realism concern, it gives the reason and at least two choices. Any change to the goal still needs the founder's choice.
- **AC-3.6** "Draft now" is available at every point in this stage.

---

### Stage 4: Goal generation

**Purpose:** Agree on the outcome before any work is broken down.

**User action**
- Reads the goal draft. Edits it, asks for changes, or continues.

**System response**
- **R** shows a **Goal draft card** at the top of the plan. **C** posts a short note and checkpoint buttons.

**AI agent behaviour** (D5, D8)
- Drafts the goal from the facts. **Outcome-first:** the success metric is the headline, and the title comes second.
- Fills fields using the field rules in §5.2 only. With the illustrative answers (paid public launch, private beta today, metric = paying customers, no target given, start today):

| Field | Value | Provenance |
| --- | --- | --- |
| Headline (metric) | Paying customers: **target needed** | You said (type) · Unresolved (number) |
| Title | Launch [product] publicly with paid plans | Suggested |
| Description | One paragraph restating scope and constraints | Suggested |
| Target date | 1 Mar 2027 ("today + 90 days") | Derived |
| Owner | You | Suggested |
| Status | Draft | |
| Progress | Not shown until approved | |

- Lists **Assumptions** under the card (e.g. "All four team members are full-time: not confirmed").

**Information displayed**
- **C:** "I've drafted the goal on the right. The headline is what the plan will be measured against, so check it first." Buttons: **Looks right, draft projects** · **Change the goal**.
- **R:** Goal draft card with provenance labels, Assumptions, and "Needs info" on the missing target.

**Relevant interface panel:** R (goal draft), C (checkpoint).

**Interaction states**
- Generating → drafted.
- A field moves from viewing to editing (inline) to "Edited by you" (locked).
- Card states: Draft · Needs info · Draft with your edits.

**Alternative paths**
- Types a target ("200 paying customers") → it fills the headline, tagged You said.
- "Make it about revenue instead" → the agent rewrites the headline and description and shows what changed.
- "Two goals: launch and get to $10k MRR" → the agent suggests one goal with a second metric, or two separate goals, and asks which.
- Continues with the target still missing → allowed. The Needs info mark stays and becomes a warning at approval.

**Edge cases**
- A derived target date falls on a weekend or holiday → shown as is. The agent doesn't assume holidays.
- A custom start date in the past → accepted, and the remaining days are shown ("62 days left").
- Asked to "regenerate" after editing the title → the edited title is kept (locked) and only other fields change.

**Acceptance criteria**
- **AC-4.1** The goal draft leads with the success metric. If the metric value is unknown, it shows "target needed", never a made-up number.
- **AC-4.2** Every goal field shows its provenance label.
- **AC-4.3** The target date is filled only when it can be derived from the founder's words, and the calculation is visible.
- **AC-4.4** Inline edits mark a field "Edited by you" and later agent changes don't overwrite it.
- **AC-4.5** Continuing to projects saves nothing to the workspace.

---

### Stage 5: Project generation

**Purpose:** Break the goal into a small set of initiatives the founder can understand at a glance.

**User action**
- Clicks **Looks right, draft projects** (or asks for them in chat).

**System response**
- Projects stream into **R** under the goal. **C** summarises the structure and the reasoning.

**AI agent behaviour** (D6, D4, D9)
- **Decision:** It proposes **4–6 projects**. Each has:
  - **Outcome** ("Done when…", one sentence)
  - **Scope** (in / out, one line each)
  - **Suggested lead role** (a role, not a person: "Engineering", "Design", "Marketing", "You")
  - **Suggested window** inside the 90 days, only if the target date exists. It is labelled Suggested and is not a due date.
  - **Priority**, with a one-line reason
  - **Depends on** (other projects, if any)
- Checks capacity: "Both engineers appear in 3 projects in weeks 1–6. That's likely the tightest point."
- Illustrative set for the scenario (structure only; the content depends on the answers):
  1. Product ready for public use
  2. Pricing and billing
  3. Website and sign-up flow
  4. Beta feedback and launch readiness
  5. Launch campaign
  6. Support and launch operations

**Information displayed**
- **R:** Plan tree: Goal → projects (collapsed). Each project shows its **lineage line** ("→ Goal: Paying customers by 1 Mar 2027"). Optionally, a light 90-day strip showing suggested windows (not a Gantt chart).
- **C:** "Here are 6 projects. I've grouped work by outcome, not by team. Add, remove or change any, then I'll break them into tasks." Buttons: **Break into tasks** · **Change projects**.

**Relevant interface panel:** R (tree), C (rationale and checkpoint).

**Interaction states**
- Per project: streaming → Suggested → Edited by you / Removed (with Restore) / Regenerating.
- Plan-level: Drafting (no version number yet).

**Alternative paths**
- Removes a project → it's struck through with Restore. Its suggested dependencies update.
- Adds a project ("Add a project for hiring a support person") → the agent asks whether it serves this goal. If yes, it's added with a lineage line. If not, it offers to note it for a separate goal (EC-11).
- "Try another version of project 3" → only project 3 regenerates. The old one stays reachable through Undo until the plan becomes v1.
- "Merge 4 and 6" → the agent shows the merged project before applying.
- "Draft the whole thing at once" → Stages 5 and 6 run back to back without the checkpoint.

**Edge cases**
- All projects removed → the plan can't continue to tasks. The agent offers to regenerate, add manually, or approve the goal on its own (AP-08).
- Two projects overlap heavily → the agent flags the overlap and offers to merge.
- No target date (start date skipped) → no windows are suggested, and the strip is hidden.

**Acceptance criteria**
- **AC-5.1** Each project has an outcome, scope and lineage line to the goal (FR-03).
- **AC-5.2** Lead is a role or "You", never a person who isn't known to the workspace or named by the founder.
- **AC-5.3** Suggested windows appear only when a target date exists, and are labelled Suggested.
- **AC-5.4** The founder can add, remove (reversibly), edit and regenerate a single project.
- **AC-5.5** A project added by the founder must have a parent goal.

---

### Stage 6: Task generation

**Purpose:** Turn each project into actionable work without flooding the founder.

**User action**
- Clicks **Break into tasks**.

**System response**
- Tasks stream into **R** project by project, so the first project can be reviewed while the others generate.
- When all are done, the plan becomes **Plan v1**.

**AI agent behaviour** (D7, D8, D9)
- **Decision:** **5–8 tasks per project** in the first pass, with **"Add more tasks"** per project. This addresses the PRD risk that too many tasks overwhelm users.
- Each task has:
  - **Title** starting with a verb
  - **Description** with a "Done when" line
  - **Suggested priority**, with a reason
  - **Suggested role** (not an assignee)
  - **Assignee:** Unassigned
  - **Due date:** No date
  - **Checklist:** optional, at most 5 items, Suggested
  - **Depends on:** if any
- Flags duplicates across projects and keeps one.
- Ends with a summary in C: **What I assumed** · **What's still open** · **Biggest risk**.

**Information displayed**
- **R:** Each project expands into its task list. Plan header counts: "38 tasks · 0 assigned · 0 dated". Unresolved fields are shown quietly ("Unassigned", "No date"), not as errors.
- **R bulk tools** (offered, never applied automatically):
  - **Spread dates across each project's window:** an explicit action. The resulting dates are labelled Derived.
  - **Assign by role:** enabled only when the founder has named people for roles.
- **C:** Summary, plus "Review the plan on the right. Edit anything, or tell me what to change."

**Relevant interface panel:** R (tasks), C (summary).

**Interaction states**
- Per project: queued → generating → done / failed (Retry).
- Per task: Suggested / Edited by you / Removed.
- Stop generation: projects already finished are kept, and the rest are marked "Not generated · Generate".

**Alternative paths**
- "Fewer tasks" / "More detail for engineering" → a change set preview (see Stage 7).
- "Only plan the first 30 days in detail" → later-phase projects get 2–3 milestone tasks each, marked "To detail later".
- Solo founder → every Suggested role is "You", the capacity warning is stronger, and there are fewer projects (AP-05).

**Edge cases**
- Generation fails for 2 of 6 projects → the others are kept. The failed ones show the reason and Retry, and v1 is created only once all projects have tasks or the founder chooses "Continue without" (EC-20).
- The founder edits a task while others are still streaming → allowed. The edited task is locked.
- A task fits two projects → the agent places it in one and notes the other in its description. It doesn't duplicate it.

**Acceptance criteria**
- **AC-6.1** Every task has a parent project, and its lineage (project → goal) is visible (FR-04, principle 2).
- **AC-6.2** By default, tasks have no assignee and no due date. Neither is filled unless the founder takes an explicit action or gives the information.
- **AC-6.3** The first pass has no more than 8 tasks per project, and more can be added per project.
- **AC-6.4** Partial generation failure keeps the successful projects and allows retry per project.
- **AC-6.5** Plan v1 is recorded when task generation completes.

---

### Stage 7: Review and editing

**Purpose:** Let the founder shape the plan at any level, by hand or through the agent, without losing control of what changed.

**User action**
- Edits items, asks for changes in chat, compares versions, removes and restores items.

**System response**
- **Review mode:** **R** widens to most of the screen, **L** collapses to a rail, and **C** narrows but stays visible and usable.
- **Decision:** The conversation is never hidden in review mode.

**AI agent behaviour** (D10)
- Chat requests that change the plan return a **change set preview** in C:
  - Added (+), changed (~) and removed (−) items, grouped by project
  - **Apply** · **Discard**
- Applying creates a new version ("v2 · Moved 4 tasks to Launch campaign").
- **Lock rule:** change sets never touch items marked "Edited by you". The preview lists "Skipped 2 items you edited", with an option to include them.
- When names are given ("Ada and Tunde are the engineers"), the agent proposes assignments as Suggested.
  - Those people are listed as **not in the workspace yet**. Nobody is invited or notified.
  - Assignments are confirmed at approval (PRD §8: confirmation before assigning work).

**Information displayed**
- **R plan header:** "Plan v2 · Draft · not in your workspace" · version menu · counts · **Review issues (n)** · **Approve plan**.
- **Item detail drawer** (inside R): every PRD field for the item, with provenance. Includes a draft activity list ("Generated in v1 · Edited by you").
- **Version menu:** a list of versions with what changed and who caused it. **Compare** opens a view of two versions (added / removed / changed by item). **Restore** creates a new version from an older one, without deleting anything.
- **Review issues:** a pre-flight list.
  - Blocking: e.g. a task without a title.
  - Warnings: e.g. no success target, tasks without dates or owners, a project with no tasks.
- **Needs you:** "Plan v2 ready to approve" · "Success target missing".

**Relevant interface panel:** R (wide), C (narrow, live), L (rail).

**Interaction states**
- Inline edit: view → editing → kept in draft ("Kept in draft" appears briefly).
- Undo/Redo for direct edits within the session.
- Multi-select: bulk change priority, move to another project, remove.
- Change set: preview → applied (new version) / discarded.
- Drag to reorder tasks within a project. Moving a task to another project is done through "Move to" (keyboard accessible).

**Alternative paths**
- Leaves halfway and comes back days later → the draft is exactly as left, and Needs you shows it.
  - If the window has shifted, the agent mentions it: "It's been 9 days, so 81 days are left. Want me to re-fit the suggested windows?" It applies nothing without a yes.
- Restores v1 after making v3 → this creates v4 = v1's content. v2 and v3 stay in history.
- Excludes a project from approval ("Not yet") → it's marked **Kept as draft** and stays visible.

**Edge cases**
- The same draft open in two tabs → the last edit wins per field, and the other tab shows "Updated in another tab" (EC-27).
- A very large plan (more than 100 tasks) → projects are collapsed by default and counts are always visible.
- Founder deletes every task in a project → the project stays, with a "No tasks" warning in Review issues.
- Keyboard-only use → the tree is navigable with arrow keys and Enter opens the drawer (EC-31).

**Acceptance criteria**
- **AC-7.1** Every generated item (goal, project, task, checklist item) can be edited individually.
- **AC-7.2** A change requested in chat is shown as a preview with added/changed/removed items before it applies, and applying it creates a new version.
- **AC-7.3** Agent change sets never modify items the founder edited unless the founder includes them.
- **AC-7.4** The founder can compare any two versions and restore an old version without losing history (FR-08).
- **AC-7.5** The conversation stays visible and usable in review mode.
- **AC-7.6** Removal is reversible until approval.
- **AC-7.7** Named people who aren't workspace members are never invited or notified during review.

---

### Stage 8: Plan approval

**Purpose:** Make the moment of commitment explicit, with its full scope visible.

**User action**
- Clicks **Approve plan**.
- Saying "approve it" in chat opens the same approval summary. **Decision:** chat text alone never approves.

**System response**
- Opens an **Approval summary** over **R**, with focus moved into it. The summary includes:
  - **Will be created:** "1 goal, 5 projects, 34 tasks, 41 checklist items."
  - **Kept as draft (not created):** "1 project: Support and launch operations."
  - **Assignments:** "18 tasks assigned to Ada, Tunde and Sam. They aren't in your workspace yet and won't be notified until you invite them." Or "No one will be assigned."
  - **Still unresolved:** "21 tasks have no due date. 16 have no assignee."
  - **Warnings needing acknowledgement:** e.g. "The goal has no success target. ☐ Approve without a target."
  - **Version:** "This approves Plan v3."
  - Actions: **Approve and save** · **Back to review**.
- On confirm: **atomic save**. Either everything in scope saves or nothing does. The button shows "Saving…" and the summary stays until the result is known.

**AI agent behaviour** (D11)
- Writes the summary's plain-language lines and checks for blocking issues.
- Doesn't approve, and doesn't choose to include or exclude anything for the founder.

**Information displayed**
- **R:** Approval summary.
- **C:** A note ("Review what will be saved, then confirm.").

**Relevant interface panel:** R (approval), C (note).

**Interaction states**
- Summary open → acknowledgements pending (Approve disabled) → ready → saving → success (Stage 9) / failed.
- Failed: "Nothing was saved. Your draft is unchanged." with **Try again**. Details are available.
- Blocking issue present → Approve disabled, with a link to each issue.

**Alternative paths**
- **Approve the goal only:** if there are no projects, or the founder excludes them all, the summary reflects that (AP-08).
- Back to review → no state changes.
- Approves a plan where every task is unassigned (solo, or before naming people) → allowed. Nothing extra is needed.

**Edge cases**
- Connection lost mid-save → the result is checked on reconnect. If the save happened, show the receipt. If not, show "Nothing was saved" (EC-24).
- Double click on Approve → one save only (idempotent request).
- The draft changes in another tab while the summary is open → the summary refreshes and the founder must confirm again.

**Acceptance criteria**
- **AC-8.1** Records are created in the workspace only after the founder confirms the approval summary. No chat message or agent action can approve.
- **AC-8.2** The summary states exact counts of what will be created, kept as draft, assigned and left unresolved.
- **AC-8.3** Approving without a success target needs an explicit acknowledgement.
- **AC-8.4** The save is all-or-nothing. After a failure, the workspace is unchanged and the draft is intact.
- **AC-8.5** Assigning work to named people appears in the summary and is confirmed by the same approval. Nobody is notified.

---

### Stage 9: Workspace creation

**Purpose:** Show exactly what became real, and connect the founder to it.

**User action**
- None needed. The founder reads the receipt and follows links.

**System response**
- Draft items turn into approved records. With reduced motion, the change is instant.
- **L** shows counts: Goals 1 · Projects 5 · My Tasks n (tasks assigned to the founder).
- **R** switches to the **Goal detail** (approved).
- The approved version is frozen as "Approved (v3)".

**AI agent behaviour**
- Posts a **Receipt** in C, generated from the save result (not from the plan) so it reflects what was actually written:
  - **Saved to your workspace:** the goal (link), each project (link), "34 tasks", "41 checklist items".
  - **Not saved:** kept-as-draft items (link) and removed items (count).
  - **Still open:** unresolved fields, with counts and links.
  - **Version:** "Saved as Approved (v3). Earlier versions are in the goal's Plan history."

**Information displayed**
- **R · Goal detail:**
  - Headline metric with a current value of **"Not tracked yet"**. The founder can choose how to update it (manual for now; integrations are out of scope).
  - Target date and days left.
  - Projects with status and progress.
  - Plan history link.
- **Breadcrumbs:** Goal › Project › Task on all approved records.
- **Activity history** on each record: "Created from Approved (v3) by You · 1 Dec 2026".
- **Needs you:** "16 tasks unassigned" · "1 project kept as draft".

**Relevant interface panel:** C (receipt), R (goal detail), L (counts).

**Interaction states**
- Receipt posted → links open records in R (the conversation stays).
- **Undo save** is available in the receipt until any created record is edited, or for 15 minutes.
  - It is a deletion, so it needs its own confirmation listing what will be deleted.
  - It returns the plan to draft v3.
  - This is an accepted **Decision** (§11).

**Alternative paths**
- Opens a project from the receipt → R shows the project detail with its lineage line and tasks. C stays open.
- Asks "what did you save?" later → the agent answers from the activity log.

**Edge cases**
- The save succeeds but the receipt fails to load → the records are correct, and the receipt can be rebuilt from the activity log on reload (EC-26).
- The founder navigates away during the save → the save continues, and the receipt waits in C.

**Acceptance criteria**
- **AC-9.1** After approval, the goal, projects and tasks appear in Goals, Projects and My Tasks, keeping the hierarchy (PRD §16).
- **AC-9.2** The receipt lists what was saved and what wasn't, with links, and matches the records actually written.
- **AC-9.3** Every approved record shows its lineage (breadcrumbs) and an activity entry pointing to the approved version.
- **AC-9.4** No draft styling remains on approved records, and no draft item appears in workspace counts.
- **AC-9.5** From this point, agent changes to approved records follow the confirmation rules in PRD §8.

---

### Stage 10: Next-action recommendation

**Purpose:** Answer "what should I do now?" with reasons, so the plan turns into motion.

**User action**
- Reads the recommendations. Acts on one, dismisses one, or asks for something else.

**System response**
- A **Next up** card follows the receipt in C.
- **Home** in R shows Today's priorities and Upcoming deadlines (PRD §7C).

**AI agent behaviour** (D12)
- Ranks by:
  1. Unresolved items that block the most work
  2. Unblocked high-priority tasks in the earliest suggested window
  3. Anything needed to measure the goal
- Shows at most 3, each with **what**, **why** (with its source) and **actions**.
- Typical first recommendations, team variant:
  1. **Confirm owners for 16 unassigned tasks:** "Most are in Product ready for public use, which starts first." → Open assign view.
  2. **Set dates for the first two weeks:** "No tasks have dates, so nothing will show as overdue." → Spread dates (opens a change set preview).
  3. **Start "Define the launch scope":** "6 tasks depend on it." → Open task / Draft it with me.
- **Invite the team** appears only after names exist. Sending invitations sends messages, so it needs its own confirmation.
- Solo variant: no invitations. "Your focus this week" lists 3 tasks.
- Any recommendation that would change records produces a change set and needs confirmation. The agent never applies one by itself.

**Information displayed**
- **C:** Next up card.
- **R (Home):** Needs you strip, Today's priorities, Upcoming deadlines. With no dated tasks: "No deadlines yet. Set dates for this week's tasks?".
- **Context chips** now reflect the selection: `Goal · Paying customers by 1 Mar` · `Workspace`.

**Relevant interface panel:** C (recommendations), R (Home / record context).

**Interaction states**
- Per recommendation: shown → acted on → dismissed / snoozed ("Not now").
- Dismissed items don't come back unless their underlying reason changes.

**Alternative paths**
- "What should I do today?" at any later time → the same ranking, scoped to today.
- Dismisses all → "OK. Ask me any time." Nothing is pushed until the next session.
- Removes the Goal chip from the composer → the agent answers without that goal as context and says so.

**Edge cases**
- Everything is unresolved → the first recommendation is the unresolved item that unblocks the most work.
- The founder has no tasks of their own (all assigned to others) → recommendations focus on coordination (unblock, check in) and not on doing tasks.

**Acceptance criteria**
- **AC-10.1** At most 3 recommendations are shown, each with a reason that names its source (task, dependency, missing field).
- **AC-10.2** No recommendation changes records without a preview and confirmation.
- **AC-10.3** Inviting people is a separate, confirmed action, and never part of plan approval.
- **AC-10.4** Home shows Today's priorities and Upcoming deadlines, with a useful empty state when no dates exist.

---

## 3. Screen inventory

Screens are layout states of the three-panel shell, not separate pages. "C" always contains the conversation.

| ID | Screen / state | L | C | R | Entered from |
| --- | --- | --- | --- | --- | --- |
| S-01 | Welcome (empty workspace) | Expanded, no counts | Welcome, suggested prompts, composer | Desk empty state | First sign-in |
| S-02 | Understanding | Expanded | Understanding card | Plan shell: understood / still open | First objective sent |
| S-03 | Clarifying questions | Expanded | Question card(s), realism note | Plan shell, "Draft now" | S-02 |
| S-04 | Goal draft | Expanded | Checkpoint note | Goal draft card, assumptions | S-03 / "Draft now" |
| S-05 | Project drafts | Expanded | Rationale, checkpoint | Plan tree (goal → projects), 90-day strip | S-04 |
| S-06 | Task drafts (streaming → v1) | Expanded | Summary: assumed / open / risk | Tree with tasks, counts, bulk tools | S-05 |
| S-07 | Review mode | Rail | Narrow, live; change set previews | Wide plan, header, version menu, Review issues | S-06 or "Review" |
| S-08 | Item detail drawer (draft) | Rail | Live | Drawer with all fields, provenance, draft activity | Any item in S-07 |
| S-09 | Version compare | Rail | Live | Two-version diff by item; Restore | Version menu |
| S-10 | Approval summary | Rail | Note | Summary sheet, acknowledgements | "Approve plan" |
| S-11 | Save failed | Rail | Error note | Summary with "Nothing was saved", Try again | S-10 |
| S-12 | Receipt + goal detail | Expanded, counts | Receipt, Next up | Goal detail (approved) | Successful save |
| S-13 | Project detail (approved) | Expanded | Live | Overview, contributors, task list, lineage line | Receipt link, Projects |
| S-14 | Task detail (approved) | Expanded | Live | All task fields, checklist, activity, breadcrumbs | Project, My Tasks |
| S-15 | Home (post-plan) | Expanded | Live | Needs you, Today's priorities, Upcoming deadlines | L › Home |
| S-16 | Goals / Projects / My Tasks lists | Expanded | Live | Section context per PRD §7C | L |
| S-17 | Empty section states | Expanded | Live | "Ask Foundry" / "Create manually" | L before any approval |
| S-18 | Change set preview (post-approval) | Any | Preview: + ~ −, Confirm / Discard | Affected records highlighted | Recommendation or chat |
| S-19 | Undo save confirmation | Any | Note | List of records to be deleted, Confirm | Receipt "Undo save" |
| S-20 | Narrow / mobile layout | Drawer | Default view | Toggled view ("Chat · Plan") | Width below breakpoint |

**Persistent elements on every screen:** the composer with context chips, the Needs you strip (when not empty), and the plan state label whenever a draft exists.

---

## 4. User interaction map

### 4.1 Plan lifecycle

```mermaid
stateDiagram-v2
    [*] --> Empty
    Empty --> Understanding: objective sent
    Understanding --> Asking: info missing
    Understanding --> Drafting: enough info
    Asking --> Drafting: answered / "Draft now"
    Drafting --> DraftVersion: tasks complete (v1)
    DraftVersion --> DraftVersion: direct edits (same version)
    DraftVersion --> DraftVersion: change set applied / restore (v+1)
    DraftVersion --> ApprovalSummary: Approve plan
    ApprovalSummary --> DraftVersion: Back to review
    ApprovalSummary --> Saving: Approve and save
    Saving --> ApprovalSummary: save failed (nothing saved)
    Saving --> Approved: save succeeded
    Approved --> DraftVersion: Undo save (confirmed, within window)
    Approved --> [*]
```

### 4.2 Draft item lifecycle

```mermaid
stateDiagram-v2
    [*] --> Suggested: agent generates
    Suggested --> EditedByYou: founder edits (locked)
    Suggested --> Suggested: change set applied
    Suggested --> Removed
    EditedByYou --> Removed
    Removed --> Suggested: Restore
    Suggested --> KeptAsDraft: excluded from approval
    EditedByYou --> KeptAsDraft: excluded from approval
    Suggested --> Approved: plan approved
    EditedByYou --> Approved: plan approved
    Removed --> [*]: plan approved (dropped)
```

### 4.3 Triggers and responses

| Trigger | Where | Response | Writes to workspace? |
| --- | --- | --- | --- |
| Send message | C composer | Agent responds; may update the plan shell | No |
| Click suggested prompt | C | Fills composer | No |
| Edit a fact on the Understanding card | C | Fact updated in C and R | No |
| Answer / skip a question | C | Moves to Understood / Still open | No |
| "Draft now" | R / C | Agent drafts with gaps left Unresolved | No |
| Checkpoint button | C | Next drafting step | No |
| Inline edit | R | "Kept in draft", Edited by you | No |
| Remove / Restore item | R | Struck through / restored | No |
| Ask for a change in chat | C | Change set preview | No |
| Apply change set | C | New version | No |
| Compare / Restore version | R | Diff view / new version | No |
| Remove a context chip | C composer | Agent stops using that context, and says so | No |
| Approve plan | R | Approval summary | No |
| Approve and save | R | Atomic save → receipt | **Yes** |
| Undo save (confirmed) | C receipt | Deletes created records, plan back to draft | **Yes** |
| Confirm a change set on approved records | C | Applies change → receipt | **Yes** |
| Invite people (confirmed) | Team / recommendation | Sends invitations | **Yes** (sends messages) |
| Save a manually created record | Goals / Projects form | Creates that record → receipt | **Yes** |
| Open Needs you item | R | Jumps to the item | No |
| Collapse / expand L | L | Rail / expanded, remembered | No |

**Rule:** only five rows write to the workspace, and each sits behind an explicit confirmation or save.

---

## 5. AI decision points

### 5.1 Decision table

| ID | When | Decision | Inputs | Possible outcomes | Guardrail |
| --- | --- | --- | --- | --- | --- |
| D1 | Message received | What kind of request is this? | Message, workspace state | New plan · Question · Change to existing work · Off-topic | When unsure, ask, rather than starting a plan. |
| D2 | After D1 = new plan | Is there enough to draft? | Extracted facts | Ask questions · Draft now | Never drafts if the objective itself is unclear. |
| D3 | Asking | Which questions, in what order? | Gaps ranked by impact on the plan | ≤4 questions per round, ≤2 rounds | Every question skippable. No numeric defaults. |
| D4 | After answers; after project drafting | Is scope realistic for capacity and time? | Product state, launch meaning, team, horizon, fixed dates | No concern · Concern with options | States reasons. Never changes the goal without the founder's choice. |
| D5 | Goal drafting | How to frame the goal? | Launch meaning, metric type and target | Goal with metric headline | Metric target only from the founder. Otherwise "target needed". |
| D6 | Project drafting | How to break down the goal? | Goal, product state, team roles | 4–6 projects with outcome and scope | Grouped by outcome. Each has a lineage line. |
| D7 | Task drafting | How many tasks, how detailed? | Project scope, suggested window | 5–8 tasks per project; fewer for later phases if asked | Duplicates removed. Each task has a "Done when". |
| D8 | Every field | Fill, derive, or leave unresolved? | Field rules (§5.2) | Value with provenance, or Unresolved | Never fabricates owners, dates or business facts. |
| D9 | Projects / tasks | Who should do it? | Roles; named people if given | Suggested role; Suggested person only if named | No invitations. Assignment confirmed at approval. |
| D10 | Chat change request | What to change, and what not to touch? | Request, current version, locked items | Change set preview | Locked items skipped and listed. |
| D11 | Approve clicked | Is the plan ready to save? | Plan, unresolved fields | Blocking issues · Warnings · Ready | Writes the summary. Never approves. |
| D12 | After save; on request | What should the founder do next? | Dependencies, priorities, unresolved items, windows | ≤3 recommendations with reasons | Recommendations that change records go through change sets. |
| D13 | Draft opened after a gap | Has time changed the plan's assumptions? | Days elapsed, windows | Offer to re-fit · Nothing | Applies nothing without a yes. |

### 5.2 Field resolution rules (D8)

| Field | The agent may fill it when… | Label | Otherwise |
| --- | --- | --- | --- |
| Goal title / description | Always, from the objective | Suggested | — |
| Success metric type | The founder named or picked it | You said | Unresolved, asked in Q3 |
| Success metric target | The founder gave a number | You said | "target needed" |
| Goal target date | A horizon and a confirmed start date exist | Derived (calculation shown) | No date |
| Goal owner | Always: the founder | Suggested | — |
| Project outcome / scope | Always | Suggested | — |
| Project lead | Role only; a person only if named by the founder or in the workspace | Suggested | Role |
| Project contributors | Roles only, unless people are named | Suggested | Roles |
| Project window | A goal target date exists | Suggested (labelled as not a due date) | Hidden |
| Project start / due date | The founder sets it, or accepts "Use window as dates" | You said / Derived | No date |
| Task title / description / checklist | Always | Suggested | — |
| Task priority | Always, with a one-line reason | Suggested | — |
| Task assignee | The founder names people and accepts suggestions | Suggested → confirmed at approval | Unassigned |
| Task due date | The founder sets it or runs "Spread dates" | You said / Derived | No date |
| Any business fact (budget, price, customer count, competitor) | Only the founder's own words | You said | Not mentioned. Asked if needed. |

---

## 6. Happy path

Team variant. Answers are illustrative.

1. **Welcome (S-01).** The founder sees the welcome, the composer chip `Workspace · empty`, and the empty desk: "Nothing goes into your workspace until you approve it."
2. **Objective.** They send the 90-day launch request.
3. **Understanding (S-02).** The agent lists: SaaS launch · 90 days · 2 engineers, 1 designer, 1 marketing lead. Still open: meaning of launch, product state, success measure, start date. R shows the Plan shell.
4. **Questions (S-03).** Four questions. The founder answers: *public launch with paid plans* · *private beta with users* · *paying customers*, target **200** · *start today*.
5. **Round 2.** "I'm a fifth person, product and sales; everyone's full-time; no fixed dates; engineers are Ada and Tunde, designer Kemi, marketing Sam."
6. **Realism (D4).** "A paid public launch from a private beta in 90 days is achievable but tight for two engineers. Billing is usually the long pole." Choices offered. The founder picks *keep and flag the risk*. A risk note is attached to the goal.
7. **Goal (S-04).** Headline **200 paying customers** (You said) · by **1 Mar 2027** (Derived: 1 Dec 2026 + 90 days) · owner You (Suggested). The founder clicks **Looks right, draft projects**.
8. **Projects (S-05).** Six projects with outcomes, scope, roles and suggested windows. The founder merges "Support and launch operations" into "Beta feedback and launch readiness" (change set, Apply) and clicks **Break into tasks**.
9. **Tasks (S-06).** Five projects, 34 tasks, streamed. Plan v1. All tasks are Unassigned, with No date. Summary: assumed full-time capacity · open: owners and dates · risk: billing.
10. **Review (S-07).** R widens. The founder:
    - edits three task titles (locked)
    - asks "assign by role using the names I gave" → change set: 30 tasks Suggested to Ada, Tunde, Kemi, Sam or You · Apply → **v2**
    - runs **Spread dates across project windows** → change set → Apply → **v3**. Dates are labelled Derived.
11. **Approval (S-10).** Summary:
    - 1 goal, 5 projects, 34 tasks, 41 checklist items
    - 30 tasks assigned to 4 people who aren't in the workspace yet; nobody notified
    - 4 tasks unassigned
    - Plan v3

    The founder clicks **Approve and save**.
12. **Workspace (S-12).** Records turn solid. L shows Goals 1 · Projects 5 · My Tasks 6. The receipt lists everything saved with links, "Still open: 4 tasks unassigned", and "Saved as Approved (v3)". R shows the goal detail: 200 paying customers · Not tracked yet · 90 days left.
13. **Next up.**
    - (1) **Invite Ada, Tunde, Kemi and Sam so they can see their tasks.** Needs confirmation; sends invitations.
    - (2) **Assign the remaining 4 tasks.**
    - (3) **Start "Define launch scope and cut list"**, which unblocks 6 tasks.

    The founder opens (3). The conversation stays open beside the task.

**Done when** (PRD §16): the founder described an objective, received a structured proposal, edited and approved it, sees the goal → project → task hierarchy in the workspace, and has a reasoned next step from the agent.

---

## 7. Alternative paths

| ID | Path | Diverges at | What happens | Rejoins at |
| --- | --- | --- | --- | --- |
| AP-01 | **Skip questions** ("just draft it") | Stage 3 | Drafts with every gap Unresolved and listed under Assumptions. Warnings grow at approval. | Stage 4 |
| AP-02 | **Full info up front** | Stage 2 | No questions asked. Understanding card, then goal. | Stage 4 |
| AP-03 | **Draft everything at once** | Stage 4 | Goal, projects and tasks generated without checkpoints. | Stage 7 |
| AP-04 | **Narrow scope after realism concern** | Stage 3 | The founder chooses public beta first. The goal's metric and title follow the new choice (You said). | Stage 4 |
| AP-05 | **Solo founder** | Stage 2/3 | Team questions replaced by "How many hours a week can you give this?" (optional). 3–4 projects. Every role is "You", so suggested assignments go to the founder without people questions. Stronger capacity check. No invitation recommendations. | Stage 4 |
| AP-06 | **Team, no names given** | Stage 7 | Tasks stay with roles and Unassigned. Approval says "No one will be assigned". Next up recommends naming owners. | Stage 8 |
| AP-07 | **Manual creation** | Stage 1 | The founder creates a goal through the form in Goals. The agent offers to draft projects for it, and the flow continues from Stage 5 using the existing (approved) goal. | Stage 5 |
| AP-08 | **Approve goal only** | Stage 5/8 | The founder excludes all projects. The summary shows 1 goal, plus projects kept as draft. | Stage 9 |
| AP-09 | **Partial approval** | Stage 8 | Some projects marked "Not yet" → Kept as draft, visible in Needs you, approvable later as a follow-up plan version. | Stage 9 |
| AP-10 | **Return later** | Any draft stage | The draft persists exactly. Needs you shows it. D13 may offer to re-fit windows. | Same stage |
| AP-11 | **Restore earlier version** | Stage 7 | Creates a new version with the old content. | Stage 7 |
| AP-12 | **Question instead of plan** | Stage 2 | The agent answers. No plan shell. Offers to plan. | Stage 1/2 |
| AP-13 | **Undo save** | Stage 9 | Confirmed deletion of the created records. The plan returns to draft at the same version. | Stage 7 |
| AP-14 | **Mobile / narrow** | Any | One panel at a time: Chat (default) or Plan, via a toggle. L in a drawer. The approval summary is full-screen. Same states and rules. | Same stage |

---

## 8. Edge-case inventory

| ID | Category | Scenario | Expected behaviour | Stage |
| --- | --- | --- | --- | --- |
| EC-01 | Input | Very vague objective ("help me grow") | Asks what outcome is wanted. No plan shell until there's an objective. | 2 |
| EC-02 | Input | Several objectives in one message | Proposes one plan per goal and asks which to start with. | 2 |
| EC-03 | Input | Very long paste (e.g. a strategy doc) | Accepted up to the limit. The agent says what it used and what it didn't. | 2 |
| EC-04 | Input | Answer contradicts an earlier fact | Names the conflict and asks. Doesn't pick. | 3 |
| EC-05 | Input | Founder supplies a business number mid-flow | Recorded as You said. Updates the affected fields and says which. | 3–7 |
| EC-06 | Realism | Scope clearly exceeds capacity | Concern with reasons and options. Goal unchanged unless chosen. | 3, 5 |
| EC-07 | Realism | Start date in the past | Accepted. Shows remaining days. Windows fitted to the time left. | 3–4 |
| EC-08 | Realism | Fixed date inside the window (event) | Treated as a constraint. Projects that must finish before it are flagged. | 3, 5 |
| EC-09 | Structure | All projects removed | Can't generate tasks. Offers regenerate, manual add, or goal-only approval. | 5 |
| EC-10 | Structure | Project with no tasks at approval | Warning, not blocking. | 8 |
| EC-11 | Structure | Founder adds a project unrelated to the goal | Asks whether it serves the goal. If not, offers to note it for a separate goal. | 5, 7 |
| EC-12 | Structure | Duplicate tasks across projects | Agent keeps one and notes it. Manual duplicates are flagged in Review issues. | 6, 7 |
| EC-13 | Structure | Plan over 100 tasks | Projects collapsed by default. Counts always visible. "Add more" per project only. | 6, 7 |
| EC-14 | People | Named people not in the workspace | Recorded as names, marked "not in workspace yet". Never invited or notified during planning. | 2–8 |
| EC-15 | People | Assignment to a person named only by role ("the designer") | Stays as a role until a name is given. | 7 |
| EC-16 | People | Founder asks the agent to invite the team mid-review | Explains that invitations come after approval, or offers to do it as a separate confirmed action. Doesn't bundle it with approval. | 7 |
| EC-17 | Control | Agent change set conflicts with founder edits | Locked items skipped and listed, with an opt-in to include them. | 7 |
| EC-18 | Control | Founder says "approve" in chat | Opens the approval summary. Doesn't save. | 8 |
| EC-19 | Control | Founder removes a context chip | The agent stops using that context, and its next answer says what it's working from. | Any |
| EC-20 | AI failure | Generation fails for some projects | Successful ones kept. Failed ones show the reason and Retry. "Continue without" available. | 6 |
| EC-21 | AI failure | Agent times out or returns nothing | Says so plainly ("I didn't finish. Nothing changed."). Retry. The founder's message is kept. | Any |
| EC-22 | AI failure | Agent output malformed or off-topic | Not shown as plan content. "I couldn't produce a usable draft." Retry with the same input. | 4–6 |
| EC-23 | Save | Save fails | Nothing saved. Draft intact. Try again. Details available. | 8 |
| EC-24 | Save | Connection drops during save | Checks on reconnect, then shows either the receipt or "Nothing was saved". Never a half state. | 8 |
| EC-25 | Save | Double submit | One save (idempotent). | 8 |
| EC-26 | Save | Receipt fails but save succeeded | Records are the truth. The receipt is rebuilt from the activity log. | 9 |
| EC-27 | Concurrency | Same draft open in two tabs | Last edit wins per field. The other tab shows "Updated in another tab". An open approval summary refreshes and needs reconfirmation. | 7–8 |
| EC-28 | Time | Draft left for days | D13 offers to re-fit windows. Nothing changes without a yes. | 7 |
| EC-29 | Time | Undo save after records were edited | Undo no longer offered. Records can be changed or deleted individually, with confirmation. | 9 |
| EC-30 | Layout | Narrow window | R becomes a toggle, L becomes a drawer. C is never hidden. | Any |
| EC-31 | Accessibility | Keyboard-only use | Every action reachable. Tree navigable by arrow keys. Focus moves into the approval summary and back afterwards. | Any |
| EC-32 | Accessibility | Screen reader during streaming | Progress announced politely (start / done), not token by token. Draft vs approved state announced in each item's name. | 2–9 |
| EC-33 | Accessibility | Reduced motion | The change from draft to approved is instant. No streaming animation beyond text. | 6, 9 |
| EC-34 | Language | Objective in another language | The agent replies in that language. Field values follow it. | 2 |

---

## 9. Acceptance criteria (cross-cutting)

Stage-specific criteria are in §2. These apply everywhere.

**Draft layer**
- **AC-G1** Draft content and approved records are distinguishable through more than colour (a label or text state), in every panel.
- **AC-G2** Draft items never appear in Goals, Projects, My Tasks or Home counts.
- **AC-G3** The plan state label ("Plan vN · Draft · not in your workspace") is visible whenever a draft is on screen.

**No fabrication**
- **AC-G4** No owner, date or business figure appears unless it is You said, Workspace or Derived (with the calculation visible).
- **AC-G5** Every generated field carries a provenance label.

**Approval and control**
- **AC-G6** The only actions that write to the workspace are: approve and save, a confirmed change set, a confirmed undo, confirmed invitations, and the founder's own save of a manually created record.
- **AC-G7** Every write is followed by a receipt that lists what was saved and what wasn't.
- **AC-G8** Founder edits are never overwritten by the agent without the founder including them.

**Needs you**
- **AC-G9** Every item waiting on the founder (questions, plan ready, change set, kept drafts, unresolved owners) appears in the Needs you strip, and the strip is hidden when empty.

**Context chips**
- **AC-G10** The composer always shows what the agent can see. Removing a chip changes what the agent uses, and the agent says so.

**Lineage and outcome**
- **AC-G11** Every project and task, draft or approved, shows the goal it serves.
- **AC-G12** Goal views lead with the success metric. Task completion is secondary.

**Versions**
- **AC-G13** Versions are created only by applied change sets, restores and approval. No version is ever deleted.

**Layout**
- **AC-G14** The conversation is present and usable on every screen and in every state, including review, approval and narrow layouts.
- **AC-G15** L can be collapsed on every screen.

**States**
- **AC-G16** Every agent action has visible loading, stoppable, completed and failed states. Failures say what did and didn't change (PRD §11).

---

## 10. Traceability to the PRD

| PRD item | Covered by |
| --- | --- |
| FR-01 First-time experience | Stage 1, AC-1.1–1.5 |
| FR-02 Goal creation | Stages 2–4, AC-4.x |
| FR-03 Project generation | Stage 5, AC-5.x |
| FR-04 Task generation | Stage 6, AC-6.x, §5.2 |
| FR-05 Workspace navigation | Stage 9, S-12–S-16, AC-G14–G15 |
| FR-06 Task management | S-14 (detail), Stage 7 editing. Post-approval task editing to be specified in a later flow. |
| FR-07 AI assistance during execution | Stage 10, D12 |
| FR-08 Version history | Conventions, Stage 7, S-09, AC-7.4, AC-G13 |
| §8 Confirmation rules | Stage 8, AC-G6, S-18 |
| §8 Transparency (understood / proposes / used / unresolved / saved) | Understanding card · change sets · context chips · Unresolved labels · receipts |
| §11 Suggestions vs approved data | Draft layer, AC-G1–G3 |
| §15 Risks: too many tasks / trust / crowded panels / unclear approval | D7 cap · provenance and reasons · review mode and collapsible L · explicit approval summary |
| §16 Definition of done | §6 Happy path |

---

## 11. Accepted decisions

The founder accepted all of these on 1 Dec 2026. They extend the PRD and are binding for visual design and build. To change one, update it here first.

1. **Approval only through the summary control**, never through chat text alone (Stage 8).
2. **All-or-nothing save** instead of saving item by item (Stage 8).
3. **Undo save** within 15 minutes or until a record is edited, with confirmation (Stage 9).
4. **Approving without a success target** is allowed with an acknowledgement, not blocked (Stage 8).
5. **Assignments to people who aren't in the workspace** are saved as pending until they're invited (Stage 7–8).
6. **Question limits:** 4 per round, 2 rounds (Stage 3).
7. **Task cap:** 5–8 per project in the first pass (Stage 6).
8. **Versions:** start at the first complete draft. Direct edits don't create versions (Conventions).
9. **Needs you strip** lives at the top of the right panel, with a count on Home (Conventions).
10. **Review mode** widens the right panel and narrows the conversation instead of hiding it (Stage 7).
