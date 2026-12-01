# Foundry: Visual Research Synthesis

> **What this is.** A pattern study of web product interfaces from Mobbin, read against the [Foundry PRD](PRD.md). It extracts design principles and proposes an original direction for Foundry. It does not prescribe copying any product.
>
> **How to read it.** In each section, **Observed** describes what the reference screens show. **Foundry recommendation** is my own design proposal. The two are kept apart on purpose.
>
> **Sources.** Eight Mobbin searches on 1 December 2026, one or two per PRD area, returned 58 web screens. The relevant ones are cited below. All references are web (desktop). Each reference links to its Mobbin screen.

---

## Contents

1. [AI conversation patterns](#1-ai-conversation-patterns)
2. [Workspace navigation](#2-workspace-navigation)
3. [Goal and project management](#3-goal-and-project-management)
4. [Task management](#4-task-management)
5. [AI-generated plans and approval](#5-ai-generated-plans-and-approval)
6. [Contextual side panels](#6-contextual-side-panels)
7. [Forms and interaction states](#7-forms-and-interaction-states)
8. [Cross-cutting principles](#8-cross-cutting-principles)
9. [Proposed original direction for Foundry](#9-proposed-original-direction-for-foundry)
10. [Research gaps](#10-research-gaps)

---

## 1. AI conversation patterns

**PRD link:** §7B Central AI Conversation, FR-01 First-time experience, FR-07 AI assistance.

### Observed

**A. Centred greeting with composer (empty chat home)**
References: [Claude](https://mobbin.com/screens/e8c0af18-6e3a-4273-93c1-935e958ff8b3), [ChatGPT](https://mobbin.com/screens/efb593c5-be61-47d5-a2bd-87aab6056cd2), [Google Gemini](https://mobbin.com/screens/057d8ba8-d787-4612-b7ce-ea3595a984ed), [Microsoft Copilot](https://mobbin.com/screens/2ff3d94d-adb2-4937-818d-de633b9757c3), [WRITER](https://mobbin.com/screens/c3f8b744-4ff6-4f1c-8d95-5d9f56da86a3)

1. **Pattern:** A personal greeting ("Welcome, Sam", "What's on the agenda today?") sits above one large composer in the centre of an otherwise empty canvas. The left sidebar holds New chat and recent conversations.
2. **Interaction:** Typing starts a conversation. The composer holds attachments, a model or mode picker, voice input and a send button. Copilot and WRITER put one-tap prompt chips below the composer.
3. **Hierarchy:** Greeting → composer → optional chips. Nothing else competes for attention.
4. **Why it works:** No setup is needed. The single obvious action lowers the barrier for a first message.
5. **Issues:** The blank canvas says nothing about what the product can do. Generic chips ("Take a quiz", "Design a tattoo") don't connect to the user's work, and model pickers expose technical choices most users don't need.

**B. Composer with contextual suggestions from the user's own work**
References: [ClickUp](https://mobbin.com/screens/d22de105-aada-4492-ae92-deb2196cc2ee), [Notion](https://mobbin.com/screens/176a7fae-1de4-4d50-a28b-cb14eef8b18b), [Sana](https://mobbin.com/screens/eb1a7750-d1c0-4b4c-8fc0-2ec45ef08cfa)

1. **Pattern:** The suggestions refer to the workspace itself ("Update status of Complete Dashboard Feature Screens to ready for review", "Create task to follow up on illustration request"). Notion pairs Recent chats with Suggested actions. Sana lists task-shaped suggestions as full-width rows.
2. **Interaction:** One click fills or sends the prompt. ClickUp supports `@` mentions in the composer to reference workspace items.
3. **Hierarchy:** Greeting → suggested actions grouped by type (Suggested, Featured, Search) → composer.
4. **Why it works:** The suggestions show that the AI knows the user's work, which builds trust and teaches what the product can do.
5. **Issues:** ClickUp's list of eleven or more suggestions in three groups is long and hard to scan. "New" badges add noise.

**C. Thinking and progress indicators**
References: [ClickUp](https://mobbin.com/screens/62284ada-24ea-4033-8b3a-92ecc11f028e), [Perplexity](https://mobbin.com/screens/2460ef6c-5f63-45c8-8f73-8e95f3d904b7), [X](https://mobbin.com/screens/14325480-89b3-4952-bb9e-261b1da9b528), [Mistral AI](https://mobbin.com/screens/181ce284-3dcd-4d44-bb1f-368d2e5db997), [Intercom](https://mobbin.com/screens/046dea58-53f6-49d7-ac6d-867d230c95de), [Jasper](https://mobbin.com/screens/40a876ed-1176-4a1c-afc7-1568bf436a89)

1. **Pattern:** These range from a bare "Working…" or a spinner (Intercom, Jasper) to a named step with a timer (Perplexity: "Reviewing the screenshot to identify the main navigation…", 5s), source chips (X: "Searching the web" plus the sites) and a progress card with an estimated time and a Cancel button (Mistral: "15 min estimate").
2. **Interaction:** The send button turns into a stop button. Steps can expand.
3. **Hierarchy:** Current step → sources or sub-steps → time or estimate → cancel.
4. **Why it works:** Named steps and sources explain what the agent is doing. Estimates and Cancel give the user control during long work.
5. **Issues:** A bare spinner gives no sense of progress. Jasper's "making magic…" copy is vague and trivialises the work.

### Foundry recommendation

- **Greet with the user's work, not a blank page.** After onboarding, the empty conversation shows a short greeting plus at most three suggestions drawn from the workspace: one about priority ("What should I focus on today?"), one about risk ("2 tasks on *Launch beta* are overdue") and one about planning. For a brand-new user (FR-01), the suggestions are founder objectives ("Get my first 10 paying customers", "Launch the beta by March").
- **Use the composer as a context bar.** Above the input, show the current context as removable chips: the section and the selected goal, project or task (PRD principle 6). The user can see what the agent knows and remove it. `@` references a goal, project, task or person.
- **Hide model choice.** Foundry is for founders, not prompt engineers. Leave out model and mode pickers.
- **Show agent work as labelled steps.** Show a short list of labelled steps ("Reading *Launch beta* project · Checking 14 tasks · Drafting priorities") with a Stop button. Collapse it once done, leaving a single "Used: 1 goal, 2 projects, 14 tasks" line that expands. This meets the PRD's transparency rule ("what information it used", §8).

---

## 2. Workspace navigation

**PRD link:** §7A Left Navigation Panel, FR-05 Workspace navigation.

### Observed

**A. Icon rail plus collapsible section sidebar**
References: [Plane](https://mobbin.com/screens/ebfd7e02-4e7b-4df7-b79e-25c34fe4c866), [Productboard](https://mobbin.com/screens/ee761151-89af-4fb8-b7f6-b01ac669bf1e), [ClickUp](https://mobbin.com/screens/a9e061e2-07f3-4a80-a367-d4502cb0ea51)

1. **Pattern:** A narrow icon rail switches between top-level modules (Projects, Wiki, AI, Settings). Next to it, a wider sidebar lists the active module's items: favourites, teamspaces, projects.
2. **Interaction:** The sidebar collapses with a toggle. Sections fold open and closed. Recents and Favourites are pinned groups.
3. **Hierarchy:** Module (rail) → section (sidebar) → item (page).
4. **Why it works:** It scales to many modules while keeping the main navigation in one fixed place.
5. **Issues:** Two navigation columns take up 250–300px before any content. Trial banners, onboarding checklists and upgrade cards fill the sidebar in almost every reference (Wrike, Asana, Square), pushing navigation down.

**B. Single sidebar: chats as primary objects**
References: [Claude](https://mobbin.com/screens/e8c0af18-6e3a-4273-93c1-935e958ff8b3), [WRITER](https://mobbin.com/screens/c3f8b744-4ff6-4f1c-8d95-5d9f56da86a3), [Lightfield](https://mobbin.com/screens/7259d312-e4c8-4c98-ad8e-22345a0e3b59)

1. **Pattern:** One sidebar holds a few fixed destinations (New chat, Search, Projects) above a long list of conversation history.
2. **Interaction:** Clicking a chat reopens it. Lightfield mixes record types (Accounts, Opportunities, Tasks) with Chats in one sidebar.
3. **Hierarchy:** Primary action → destinations → history.
4. **Why it works:** It's simple and fast to return to recent work.
5. **Issues:** Chat titles become the main way to find things. As history grows, important work gets lost among one-off chats.

### Foundry recommendation

- **One sidebar, not a rail plus a sidebar.** Foundry has six destinations (Home, Goals, Projects, My Tasks, Team, Settings), which don't need a module rail. Use a single sidebar about 240px wide that collapses to a 56px icon strip. This frees room for the three-panel layout (PRD risk: "A three-panel interface may feel crowded").
- **Navigate by work, not by chats.** The PRD's object hierarchy (Goal → Project → Task) is the primary structure. Conversation history moves out of the sidebar into a history control in the conversation panel's header, so chats never crowd out goals.
- **Show the active goals in the sidebar.** Under Goals, list the user's two to four active goals with small progress rings. This keeps business outcomes in view on every screen (PRD problem 5, execution drift).
- **Keep the sidebar for navigation only.** Trial and billing notices go in Settings or a dismissible top banner, never in the navigation column.

---

## 3. Goal and project management

**PRD link:** §6 Information architecture (Goal, Project), §13 items 5–6.

### Observed

**A. Goal header with progress ring and linked work**
References: [ClickUp Goals](https://mobbin.com/screens/a9e061e2-07f3-4a80-a367-d4502cb0ea51), [Asana Goals](https://mobbin.com/screens/17fe2819-4de2-4b38-a5ac-9a02cd137608), [15Five Objectives](https://mobbin.com/screens/2e4579cb-8ac3-497e-9f2d-0c2c4c507bc3), [Employment Hero](https://mobbin.com/screens/e41ec450-54bc-471d-a01e-239f13b440f4)

1. **Pattern:** A large title with a percentage ring (ClickUp 63%, 15Five 0%) or status pill (Asana "On track"). Below it is a list of targets, sub-goals or key results, each with its own progress bar and owner avatar. A timeline or activity feed sits at the bottom.
2. **Interaction:** "+ Add" adds targets or key results. Asana offers "Connect a parent goal" and "Connect relevant tasks, projects, or portfolios". Comments are posted inline in the feed.
3. **Hierarchy:** Goal title and progress → description → measurable targets → related work → history.
4. **Why it works:** Progress is the first thing you see. Each target links to the tasks that move it (ClickUp: "1 task", "2 tasks" links next to each target).
5. **Issues:** A progress percentage without a success metric is abstract. When nothing is linked, much of the page is empty sections (Asana Parent goals, TheyDo). Employment Hero's full-width orange card is loud and draws attention away from the key results.

**B. Initiative or project overview with status breakdown and property panel**
References: [Plane](https://mobbin.com/screens/ebfd7e02-4e7b-4df7-b79e-25c34fe4c866), [Productboard](https://mobbin.com/screens/56972812-1efe-4f43-b8c6-0a48fcd350de), [Wrike](https://mobbin.com/screens/ba349e5e-665a-4303-9414-3898435d0659)

1. **Pattern:** Plane shows a stacked progress bar split by status (Backlog 43%, Started 32%, Completed 11%…) and a "Scope breakdown" (Projects 1, Work items 4). Properties (state, lead, dates, labels) sit in a right panel. Productboard uses collapsible sections (Work progress and Health, Dependencies, Objectives, Features) with counts.
2. **Interaction:** Properties are edited inline. Sections expand and collapse. Productboard's health line includes a tooltip explaining the calculation ("Updated manually").
3. **Hierarchy:** Title and summary → progress by status → child items → properties to the side.
4. **Why it works:** The status breakdown shows where work is stuck, not just how much is done. Explaining how health is worked out builds trust in the number.
5. **Issues:** Many empty, zero-count sections (Dependencies 0, Releases 0, Integrations 0) add visual weight without information.

### Foundry recommendation

- **Make the success metric the hero, not the percentage.** The PRD requires a success metric on every goal. Show it as a sentence with current and target values ("Paying customers: 4 of 10 by 31 Mar"). Show task-based completion as a secondary bar, and label the two clearly so "work done" is never confused with "outcome reached".
- **Use a connected breadcrumb.** Every goal, project and task page opens with its lineage (Goal › Project › Task), each part clickable (PRD §6: "reflected in navigation, breadcrumbs").
- **Collapse empty sections.** Hide any section with no content, and show one line instead: "No risks found" or "Ask Foundry to propose projects". The page then only shows what's there (PRD principle 5).
- **Explain health.** Health status (On track, At risk, Off track) always shows its reason on hover or on tap ("2 of 5 tasks overdue, due in 9 days"). An "Ask why" link sends that context to the conversation.

---

## 4. Task management

**PRD link:** §6 Task and Checklist, FR-06 Task management, §13 item 7.

### Observed

**A. Task detail: content on the left, properties on the right**
References: [Qatalog](https://mobbin.com/screens/ea750733-550c-4a35-860a-043820104ece), [Jira](https://mobbin.com/screens/a8611730-2236-4853-aa5a-a2ddf217fe8b), [Lightfield](https://mobbin.com/screens/7259d312-e4c8-4c98-ad8e-22345a0e3b59), [Plane](https://mobbin.com/screens/ebfd7e02-4e7b-4df7-b79e-25c34fe4c866)

1. **Pattern:** Title, description, subtasks, comments and activity on the left. A labelled property column on the right: status, assignee, due date, priority, estimate, blocker, labels.
2. **Interaction:** Each property is a compact inline control (pill or dropdown). Qatalog shows activity as plain sentences ("Jane D. changed status from Not started to In progress"). Jira offers "Create suggested work items" with a Suggest button, and quick-reply chips on the comment box ("Status update…").
3. **Hierarchy:** What (title and description) → steps (subtasks) → conversation (comments and activity). Metadata is kept to the side.
4. **Why it works:** The content stays readable while metadata stays easy to scan and edit. Activity written in plain language is easy to audit.
5. **Issues:** Jira's property panel shows many "None" fields, so the empty fields outnumber the filled ones. Lightfield's minimal layout leaves the screen very empty.

**B. Task as side panel over a list**
References: [Asana](https://mobbin.com/screens/94fe8ec2-482b-44cd-a7f3-14614f4418dc), [Bonsai](https://mobbin.com/screens/763c845a-ea27-4d78-a8ae-9cec96a7b1ce), [ClickUp](https://mobbin.com/screens/52b2f142-aed2-4e12-9259-b6f99eda2dd9)

1. **Pattern:** The task list stays visible on the left while the task opens in a right-hand pane. ClickUp shows checklists with a progress count ("0/3"), an assignee per item and an Activity column beside them.
2. **Interaction:** Clicking a row opens the pane, and you can move between tasks without closing it. "Mark complete" is the main action at the top.
3. **Hierarchy:** Primary action (complete) → title → fields → description → comments.
4. **Why it works:** You keep your place in the list, so updating many tasks in a row is fast.
5. **Issues:** Asana's task pane holds many fields (estimated time, actual time, duration, percent allocation) that push the description below the fold. Trello's modal hides the board entirely.

**C. Checklist with per-item owner**
References: [ClickUp](https://mobbin.com/screens/52b2f142-aed2-4e12-9259-b6f99eda2dd9), [Trello](https://mobbin.com/screens/d6f92345-a559-4d4b-8c3c-ec0dec5d2c24)

- **Observed:** Checklists show a count or percentage bar. Items can carry an owner avatar and a due chip (Trello "Sep 5"). Trello offers "Hide checked items".

### Foundry recommendation

- **Show only the properties the PRD requires, and only when they have values.** Status, assignee, due date and priority are always shown. Other properties stay out of the way until set. A field with no value shows one ghost line ("Add due date") instead of "None".
- **Show "Why this task" at the top.** Under the title, one line links the task to its project and goal ("Moves *10 paying customers* via *Launch beta*"). This is Foundry's key difference and answers the team member's need to "understand how their work contributes" (PRD §4).
- **Write activity in plain sentences and mark AI changes clearly.** Write activity as plain sentences, and tag changes the agent made separately ("Foundry suggested this deadline · approved by Ada"). This gives the PRD's "Activity history" and makes AI changes auditable.
- **Use a fixed position for task details.** On desktop, tasks open in the right context panel and the list stays visible. On mobile, they open as a full-screen sheet.

---

## 5. AI-generated plans and approval

**PRD link:** §8 Agent permissions and transparency, §9 Primary journey (steps 6–11), FR-02 to FR-04, FR-08 Version history.

### Observed

**A. Plan proposal ending in an explicit approve action**
References: [Descript](https://mobbin.com/screens/d7b719a7-32f8-4ca8-b589-89aaf5facec2), [Klaviyo](https://mobbin.com/screens/57d1593c-529b-435f-b61a-fdc77a5192ec)

1. **Pattern:** Descript lays out the full plan as a nested list in the chat, asks "Would you like me to proceed with this plan, or would you like to make any changes?", and puts an **Approve plan** button in the composer. Klaviyo returns the generated result as a card labelled "Version 1" with a Preview action and feedback thumbs.
2. **Interaction:** Approve, or reply to change the plan. Klaviyo's version label suggests that later edits will create Version 2.
3. **Hierarchy:** Summary sentence → plan detail → question → primary approve action.
4. **Why it works:** The approval is explicit and placed exactly where the user's attention ends. The version label sets up comparison later.
5. **Issues:** Descript's plan is a long, read-only block of text, so editing one item means writing a chat message. There's no way to accept part of the plan.

**B. Agent asks structured clarifying questions**
Reference: [Unify](https://mobbin.com/screens/eb0a7d62-597b-44ef-a6cc-4807476300ea)

1. **Pattern:** Before acting, the agent shows "Confirm setup" with a question card ("1/2 Which CRM should this scheduled chat use…?"). It offers numbered options with a recommended one first, an "Other" free-text field, and Skip, Previous and Next controls.
2. **Interaction:** Keyboard numbers (1–4) select options. Skip leaves the question unanswered.
3. **Hierarchy:** Step count → question → options with descriptions → navigation.
4. **Why it works:** Missing information is collected quickly and without typing, which fits the PRD's "Clarification" capability. Skip lets the agent leave an assumption open instead of guessing.
5. **Issues:** A long chain of questions can feel like a form. The progress count matters.

**C. Generated output as editable inline cards**
References: [Delphi](https://mobbin.com/screens/f224b7d4-a925-45a8-b0b0-26b0eb74f3ec), [Telegram AI Editor](https://mobbin.com/screens/77cde984-a8a3-4cf3-96a5-8566cdedd6b1), [Navan](https://mobbin.com/screens/c6397e2d-b621-4f4b-a835-4a86c3166fc0)

1. **Pattern:** Delphi turns an answer into an editable card with Cancel and Save ("The card is ready for you to refine however you'd like before saving"). Telegram shows Original against Result with Apply. Navan embeds a small change form (location, dates, notes) in the chat with Cancel and "Let's go!".
2. **Interaction:** The user edits inside the chat, then confirms.
3. **Hierarchy:** Proposed content → editable fields → cancel or confirm.
4. **Why it works:** Proposals become things the user can edit directly, not prose to argue with. Showing the before and after makes the change clear.
5. **Issues:** Cards that are too small make long content hard to edit.

**D. Agent acts first, reports after (contrast case)**
References: [Lightfield](https://mobbin.com/screens/5b5f4b9f-5940-47a0-845d-f6c74bac4de8), [Asana confirm dialog](https://mobbin.com/screens/a7c7d26a-be3a-4cfa-aef0-8c5688f18034), [Asana AI summary](https://mobbin.com/screens/4723019e-bcb7-4df0-8dca-fc7f4ab94c93)

- **Observed:** Lightfield creates 15 tasks straight away ("Task created" ×15), *then* asks "Want me to set due dates or priorities?". Asana guards destructive AI output with a dialog ("Replace existing content? … Keep content / Replace with draft"). Asana's AI summary card offers Copy, Edit and feedback thumbs.
- **Lesson:** Acting first is quick but goes against the PRD rule that the agent must ask before publishing a plan. Asana's dialog is the minimum safeguard for overwriting content.

### Foundry recommendation

This is Foundry's defining moment, so it should be designed as its own surface, not a chat message.

- **Draft plan as a structured object.** When the agent proposes a plan, the conversation shows a compact **plan card** (Goal → 3 projects → 12 tasks, with counts and open assumptions). Selecting it opens the full plan in the right panel as an editable tree. Each item can be edited inline, removed, regenerated or reordered (FR-03, FR-04).
- **Mark the draft state on every item.** Proposed items use a distinct draft style (for example a dashed border and a "Draft" label) until they're approved. This answers the PRD's non-functional need for a "clear distinction between generated suggestions and approved data".
- **Show unresolved items as chips, not guesses.** Missing dates and assignees show as amber "Needs date" and "Unassigned" chips. The agent never fills them in silently (FR-04).
- **Approve all or part.** "Approve plan" is the main action. "Approve selected" lets users accept part of it. The confirmation states exactly what will be saved ("Save 1 goal, 3 projects, 12 tasks to your workspace").
- **Ask clarifying questions as short cards.** Ask questions as a short card with at most three questions, each with suggested answers, a recommended option and Skip. Skipped answers become open assumptions on the plan card.
- **Make versions the default.** Every regeneration or edited draft becomes "Plan v2", "Plan v3". A compare view highlights added, removed and changed items (FR-08).
- **Report what was saved.** After approval, the agent posts a receipt: "Saved: 1 goal, 3 projects, 12 tasks. Not saved: 2 tasks you removed". Each item links to its page (PRD §8, "what has actually been saved").

---

## 6. Contextual side panels

**PRD link:** §7C Right Context Panel, PRD principle 6.

### Observed

**A. Chat beside the main content (document or object)**
References: [Obvious](https://mobbin.com/screens/81fdf1d9-bff3-4496-b0ea-1fcfbf7efb34), [Dropbox Dash](https://mobbin.com/screens/9a4408be-c0ea-414b-8519-676055e012e7), [Devin](https://mobbin.com/screens/4ad840fe-b37b-45e4-8af9-cef9697c46dc)

1. **Pattern:** Three columns: navigation, then chat, then the artifact (Obvious: chat in the middle, document on the right; Devin: session log in the middle, report in tabs on the right). Dash places the assistant on the far right of a knowledge-base page.
2. **Interaction:** The chat edits or produces whatever is open in the other panel. Panels can be expanded or collapsed.
3. **Hierarchy:** Navigation → conversation → output.
4. **Why it works:** The user can see the conversation and its result side by side, which is exactly what Foundry's three-panel model needs.
5. **Issues:** At 1280px wide the three columns get tight. Obvious's document toolbar wraps.

**B. Context panel showing the current object's dashboard**
References: [Cofounder](https://mobbin.com/screens/310af7c4-8776-45d8-b156-648d6e6483d6), [Productboard chat history](https://mobbin.com/screens/ee761151-89af-4fb8-b7f6-b01ac669bf1e), [Ditto activity](https://mobbin.com/screens/8ebef081-2329-4a19-add2-02d60c17a00d)

1. **Pattern:** Cofounder's right panel has tabs (Home, Cofounder, Company, Tasks, Library). Its Home tab shows a roadmap progress banner (43%), a task list with "Requires Approval" tags, and a composer docked at the bottom. A toast at the bottom left reads "2 agent updates · Review". Productboard and Ditto use the right panel for chat history or an Activity and Comments feed.
2. **Interaction:** Tabs switch what the panel shows. Items waiting for approval are tagged in the list.
3. **Hierarchy:** Overall progress → items needing attention → everything else.
4. **Why it works:** Approval-needed work is visible without opening each item.
5. **Issues:** Five tabs in a narrow panel are hard to find. The panel tries to be a whole app.

### Foundry recommendation

- **The panel follows the PRD's section table, and nothing else.** Home: today's priorities and deadlines. Goals: the selected goal. Projects: the selected project. My Tasks: assigned, overdue and upcoming. Team: workload. It has no tabs. What it shows depends on where the user is and what the conversation is about.
- **A pinned "Needs you" strip.** At the top of the panel, one strip lists items waiting on the user: plans to approve, changes the agent proposed, blocked tasks. Each opens the matching review. This turns the PRD's approval rules into one predictable place.
- **Conversation and context stay linked.** When the agent mentions an object ("*Launch beta* is at risk"), the mention is a link that loads that object in the context panel without leaving the conversation. When the user selects something in the panel, it appears as a context chip in the composer (see §1).
- **Responsive behaviour.** At 1440px and above, all three panels are visible. From 1024 to 1439px, the context panel overlays the conversation as a drawer. Below 1024px, there's one column with a bottom tab bar (Chat, Work, Needs you).

---

## 7. Forms and interaction states

**PRD link:** §11 Non-functional requirements, §13 item 10 (loading, empty, error and confirmation states).

### Observed

**Empty states**
References: [Linear](https://mobbin.com/screens/3af45bee-f669-4dc7-afaf-e3fb099161f9), [Attio](https://mobbin.com/screens/314e2a2a-3588-4858-bdb1-47fa2b2652ca), [hilos](https://mobbin.com/screens/3b2ad1e9-5b64-447a-9ce4-5cd630794b41), [incident.io](https://mobbin.com/screens/77e7bf58-6f33-4023-ab08-fce08d2e691c), [Programa](https://mobbin.com/screens/d12827a1-62a3-4442-8139-737b83985d09), [Plane](https://mobbin.com/screens/208bbfbb-1501-4993-ac55-6714e27c97fb)

1. **Pattern:** A small icon, a title, one line of explanation and one primary action. Linear explains the concept ("Projects are larger units of work with a clear outcome…") and shows the keyboard shortcut on the button. hilos separates "no results for these filters" from "nothing exists", offering Clear filters instead of Create.
2. **Why it works:** It teaches the concept and offers the next step. The filtered empty state stops users thinking their data is gone.
3. **Issues:** incident.io's "No outstanding tasks" gives no next step. Programa repeats "Add Task" in every empty column.

**Loading and processing:** see §1C (thinking steps, timers, estimates, Cancel).

**Confirmation and feedback**
References: [Employment Hero toast](https://mobbin.com/screens/e41ec450-54bc-471d-a01e-239f13b440f4), [Plane toast](https://mobbin.com/screens/1c7359a6-357f-465e-83c7-cc2bae83d57e), [Asana destructive dialog](https://mobbin.com/screens/a7c7d26a-be3a-4cfa-aef0-8c5688f18034)

- **Observed:** A success toast in a corner ("Update goal successfully!", "Successfully uploaded"). Asana's modal says what will happen ("will erase all existing content") and uses verb-first buttons ("Keep content" / "Replace with draft").

**Inline editing and properties**
References: [Qatalog](https://mobbin.com/screens/ea750733-550c-4a35-860a-043820104ece), [Wrike](https://mobbin.com/screens/ba349e5e-665a-4303-9414-3898435d0659)

- **Observed:** Properties edit in place through pills and popovers. Wrike's progress popover explains each option ("Completed tasks", "Duration of completed tasks"…) with radio buttons.

### Foundry recommendation

- **Make empty states start a conversation.** Every empty state offers two paths: a manual action ("New goal") and an AI action ("Describe a goal to Foundry") that puts a prompt in the composer. This follows PRD principle 1, intent before administration.
- **Separate filtered empty from truly empty,** following the observed pattern.
- **Confirmations use verb-first buttons and say what will happen.** Confirmations name the action and its scope ("Delete project and its 8 tasks?" → "Delete project" / "Keep project"). Deletions show an "Undo" toast for 8 seconds rather than a second dialog, unless the deletion would remove more than one level of work.
- **Errors say what happened and what to do next.** Agent failures keep the user's input and say what didn't happen ("I couldn't finish the plan. Nothing was saved."), then offer Retry and "Continue manually". This meets the PRD's "transparent handling of AI errors".
- **Keyboard and focus.** Every inline property can be reached with the Tab key and opened with Enter. Option lists can be picked with number keys (as in Unify). The composer is reachable from anywhere with one shortcut.

---

## 8. Cross-cutting principles

These principles come from patterns that appear across several references. Each is my own interpretation.

1. **Show the source with every claim.** The trusted AI screens show sources or steps (X, Perplexity, Mistral). Foundry's agent should always be able to answer "based on what?".
2. **Make proposals editable objects, not prose.** Cards, trees and forms (Delphi, Navan, Klaviyo) beat paragraphs that users have to rewrite through chat.
3. **Approval lives where attention ends.** The approve action goes at the end of the proposal (Descript), with its scope stated.
4. **Hide what's empty and reveal on demand.** The cluttered references (Jira, Productboard, Asana task pane) fill space with "None" and zero counts.
5. **Keep progress tied to outcomes.** Goal screens that link targets to tasks (ClickUp) are clearer than standalone percentages.
6. **Keep the navigation column for navigation.** Banners and upgrade cards in sidebars appear everywhere and weaken the main structure.

---

## 9. Proposed original direction for Foundry

**Concept: "Plans in the open".** Foundry should feel like working beside a chief of staff who drafts on a shared desk. The conversation is where intent is expressed. The context panel is the desk where drafts and live work sit side by side, and nothing moves from draft to real without the founder's approval.

Signature elements, all original proposals:

| Element | What it is | PRD need it serves |
| --- | --- | --- |
| **Draft layer** | Every AI-proposed item has a visible draft style (dashed edge, "Draft" label) until it's approved. Approved items become solid. | Distinguish suggestions from approved data (§11) |
| **Lineage line** | One line on every task and project showing which goal it moves. | Connected execution (principle 2) |
| **Needs you strip** | The one place where everything waiting on the founder appears: plans, proposed changes, blockers. | Human control (principle 4), approval rules (§8) |
| **Context chips** | The composer shows what the agent can see, and the founder can remove any chip. | Contextual assistance (principle 6), transparency |
| **Receipts** | After any approved change, the agent posts what was saved and what wasn't, with links. | "What has actually been saved or changed" (§8) |
| **Outcome-first goals** | The success metric is the headline, and task completion comes second. | Measurable goals (§6), execution drift (problem 5) |
| **Plan versions** | Each plan revision is a named version with a compare view. | Version history (FR-08) |

**Tone of the interface (for the visual system you're building):** calm and precise rather than playful. Use few colours, and save the strongest accent for the approve action and the Needs you strip, so the eye goes to decisions. Write status in plain language ("2 tasks overdue"), not just colour, to meet the contrast and accessibility requirements.

---

## 10. Research gaps

These areas weren't covered by the references gathered and are worth a second round:

- **Error states** for AI failures and saves that fail partway (no strong references found).
- **Version compare and diff views** for plans (FR-08).
- **Team workload views** (PRD §7C, Team section).
- **Mobile layouts** of three-panel AI workspaces (PRD §11 requires responsive layouts). All references here are desktop web.
- **First-run onboarding flows** across several screens, beyond the single empty chat screen.
