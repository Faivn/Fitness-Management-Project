# Foundry: Product Requirements Document (PRD)

> **Source of truth.** This document defines what Foundry is and what the first prototype must do. Designs (`Foundry.pen`) and code follow it. When they disagree with this document, update this document first, then the design and code.

| | |
| --- | --- |
| **Version** | 0.1 |
| **Product type** | AI-powered productivity and execution workspace |
| **Primary audience** | Solo founders and startup teams |
| **Experience model** | Chat-first, agent-led workspace |
| **Status** | Initial product definition |

---

## 1. Product Overview

Foundry is an AI-powered execution workspace designed to help founders translate business objectives into structured, actionable work.

Founders often have clear ambitions but struggle to maintain focus while executing them. They may spend time on activities that feel productive but do not necessarily contribute to their most important business objectives. Work becomes fragmented across task managers, documents, conversations and spreadsheets.

Foundry brings goal setting, project planning, task management and AI-assisted execution into one connected workspace.

Users can describe what they want to accomplish in natural language. The AI agent interprets their objectives, asks clarifying questions, proposes structured plans and helps coordinate execution.

The product connects three levels of work:

- **Goals:** What the founder wants to achieve.
- **Projects:** The initiatives required to achieve those goals.
- **Tasks:** The specific actions required to complete each project.

The AI agent maintains context across these levels, helping users understand progress, identify blockers and determine what deserves attention next.

## 2. Problem Statement

Founders and small teams frequently experience a disconnect between business objectives and everyday execution.

Common problems include:

1. **Unclear priorities:** Teams spend time on activities that do not directly contribute to business objectives.
2. **Fragmented work:** Goals, projects and tasks exist in different tools and are difficult to connect.
3. **Planning overhead:** Founders spend significant time translating ideas into actionable plans.
4. **Poor visibility:** It is difficult to understand how individual tasks contribute to larger business outcomes.
5. **Execution drift:** Teams lose focus as new ideas, requests and competing priorities emerge.
6. **Manual coordination:** Founders repeatedly need to check progress, follow up on owners and identify overdue work.

## 3. Product Vision

To help founders and teams move from intention to execution with greater clarity, focus and accountability.

**Product promise:** Tell Foundry what you want to achieve. Foundry helps you organise the work, coordinate execution and stay focused on what matters.

## 4. Target Users

### Persona A: The Solo Founder

A founder managing product development, marketing, operations and business growth without a dedicated operations team.

Needs:

- Translate ideas into actionable plans.
- Identify the most important next action.
- Manage competing priorities.
- Track progress without administrative overhead.
- Have an intelligent assistant that understands business context.

### Persona B: The Team Founder

A founder managing a small team and coordinating multiple projects, contributors and deadlines.

Needs:

- Distribute work across team members.
- Understand ownership and accountability.
- Monitor project progress.
- Identify blockers and delayed tasks.
- Maintain alignment between business goals and team activities.

### Supporting User: Team Member

A contributor responsible for completing assigned tasks.

Needs:

- Understand assigned responsibilities.
- Know deadlines and expected outcomes.
- Update task progress.
- Communicate blockers.
- Understand how their work contributes to the wider goal.

## 5. Core Product Principles

1. **Intent before administration:** Users should be able to describe what they want to achieve without manually navigating complex forms.
2. **Connected execution:** Every task should have a meaningful relationship with its parent project and goal.
3. **Proactive intelligence:** The agent should identify opportunities, risks and next steps instead of waiting for every instruction.
4. **Human control:** Users approve consequential actions and retain control over business decisions.
5. **Clarity over complexity:** The interface should reveal relevant information progressively.
6. **Contextual assistance:** AI should understand the user's current workspace, selected goal, project and tasks.
7. **Visible accountability:** Ownership, deadlines, status and progress should be clear.

## 6. Information Architecture

The primary work hierarchy is:

**Goal → Project → Task → Checklist**

### Goal

Represents a measurable business outcome.

Properties:

- Goal title
- Description
- Success metric
- Target date
- Status
- Owner
- Progress
- Associated projects

### Project

Represents a body of work contributing to a goal.

Properties:

- Project name
- Description
- Parent goal
- Project owner
- Contributors
- Start date
- Due date
- Status
- Priority
- Associated tasks
- Progress

### Task

Represents an actionable unit of work.

Properties:

- Task title
- Description
- Parent project
- Assignee
- Due date
- Priority
- Status
- Checklist
- Comments or updates
- Activity history

### Checklist

Represents smaller steps required to complete a task.

Properties:

- Checklist item
- Completion status
- Optional owner

A task should belong to a project, and a project should belong to a goal. This relationship should be reflected in navigation, breadcrumbs and contextual information.

## 7. Core Product Experience

Foundry uses a three-panel desktop interface.

### A. Left Navigation Panel

A collapsible navigation panel containing:

- **New chat** (primary action; replaces Home)
- **Pinned** conversations (shown only when the user has pinned one)
- **Workspace:** Goals → Projects → Tasks, grouped to show that goals contain projects and projects contain tasks
- **Recent** conversations, most recent first, each with Pin to sidebar, Rename and Delete
- **Team** and **Settings**
- The account owner's profile at the bottom

There is no Home or Dashboard destination. Goals, Projects and Tasks open structured workspace views, with the conversation docked beside them so it stays available.

The navigation panel should remain consistent as users move between workspace sections.

> *Revised 1 Dec 2026 at the founder's request (navigation and workspace hierarchy refinement).*

### B. Central AI Conversation

The central panel is the primary interaction area.

Users can:

- Start a new conversation.
- Describe business objectives.
- Request project plans.
- Ask questions about existing work.
- Request updates to goals, projects and tasks.
- Receive proactive recommendations.
- Review proposed changes.
- Access conversation history.

The conversation should persist when users navigate between sections.

### C. Right Context Panel

The right panel displays information relevant to the selected workspace section.

| Section | Context panel shows |
| --- | --- |
| Home | Today's priorities and upcoming deadlines. |
| Goals | Goal details, progress and associated projects. |
| Projects | Project overview, contributors and task list. |
| My Tasks | Assigned, overdue and upcoming tasks. |
| Team | Team members and workload. |

The context panel should update according to the user's navigation and conversation context.

## 8. AI Agent Requirements

The AI agent is central to Foundry's experience.

### Core capabilities

1. **Natural-language understanding:** Interpret business objectives and requests.
2. **Clarification:** Ask questions when essential information is missing.
3. **Planning:** Convert objectives into proposed goals, projects and tasks.
4. **Context awareness:** Understand existing workspace information.
5. **Prioritisation:** Identify important work based on goals, urgency and dependencies.
6. **Progress analysis:** Summarise project and goal progress.
7. **Risk identification:** Highlight overdue tasks, blockers and potential delays.
8. **Recommendations:** Suggest appropriate next actions.
9. **Change management:** Propose updates to existing work.
10. **Version history:** Preserve previous AI-generated plans and approved changes.

### Agent permissions

The agent can independently:

- Analyse workspace information.
- Summarise progress.
- Identify overdue tasks.
- Recommend priorities.
- Draft project plans.
- Prepare task descriptions.
- Suggest task assignments.

The agent must request confirmation before:

- Creating or changing approved goals.
- Publishing a generated plan into the active workspace.
- Assigning work to team members.
- Changing deadlines or priorities on approved work.
- Deleting projects or tasks.
- Making other consequential workspace changes.

Users should be able to review proposed changes before confirming them.

### Agent transparency

The agent should communicate:

- What it has understood.
- What it proposes to do.
- What information it used.
- What assumptions remain unresolved.
- What has actually been saved or changed.

## 9. Primary User Journey

**Journey:** Turning a business objective into an executable plan.

1. User opens Foundry for the first time.
2. User sees a welcome message and AI input composer.
3. User describes a business objective.
4. Agent interprets the request.
5. Agent asks clarifying questions where necessary.
6. Agent proposes a goal.
7. Agent generates associated projects.
8. Agent breaks projects into actionable tasks.
9. User reviews and edits the proposed plan.
10. User approves the plan.
11. Foundry saves the goal, projects and tasks.
12. User can navigate to the goal and inspect its associated work.
13. Agent provides contextual recommendations for the next steps.

## 10. Functional Requirements

### FR-01: First-time experience

- Display a welcome message.
- Provide an AI prompt composer.
- Provide suggested prompts.
- Display collapsible navigation.
- Allow users to begin a conversation without creating a goal manually.

### FR-02: Goal creation

- Users can request goal creation through natural language.
- AI generates a proposed goal.
- Goal includes title, description, success metric and target date where available.
- Users can edit the proposal.
- Users approve before saving.

### FR-03: Project generation

- AI proposes projects associated with the goal.
- Each project has a clear outcome and scope.
- Users can add, remove, edit or regenerate projects.
- Projects retain their relationship with the parent goal.

### FR-04: Task generation

- AI generates actionable tasks for each project.
- Tasks have descriptions and suggested priorities.
- Dates and assignees are requested or left unresolved when information is unavailable.
- Users can edit tasks before approving the plan.

### FR-05: Workspace navigation

- Users can access Goals, Projects and My Tasks.
- The central conversation remains available across sections.
- Contextual information changes according to the selected section.

### FR-06: Task management

- Users can view task details.
- Users can update status.
- Users can assign tasks.
- Users can add checklists.
- Users can update deadlines and priorities.
- Users can view activity history.

### FR-07: AI assistance during execution

- Users can ask questions about their goals and projects.
- AI can summarise progress.
- AI can identify overdue work.
- AI can recommend next steps.
- AI can propose changes for approval.

### FR-08: Version history

- Preserve versions of generated plans.
- Record approved modifications.
- Allow users to inspect previous versions.
- Identify changes between versions.

## 11. Non-functional Requirements

- Responsive desktop and mobile layouts.
- Clear loading and processing states.
- Accessible colour contrast and keyboard navigation.
- Consistent interaction patterns.
- Reliable persistence of approved workspace changes.
- Clear distinction between generated suggestions and approved data.
- Appropriate permissions for founders, administrators and team members.
- Transparent handling of AI errors and incomplete responses.

## 12. Success Metrics

Initial product metrics to validate the experience:

- Time taken to create a first approved goal.
- Percentage of generated plans approved by users.
- Percentage of generated tasks edited before approval.
- Percentage of tasks with clear ownership and deadlines.
- Weekly active workspace users.
- Goal and project completion rates.
- Frequency of users returning to the AI agent for execution support.
- User-reported clarity around their next priority.

These are proposed measurement areas, not established performance targets.

## 13. Initial Scope

The first prototype should demonstrate:

1. First-time welcome and AI conversation.
2. Natural-language goal creation.
3. AI-generated project and task structure.
4. Review and approval of the generated plan.
5. Goals, Projects and My Tasks navigation.
6. Goal and project detail views.
7. Task detail and editing.
8. Contextual AI recommendations.
9. Basic version history.
10. Loading, empty, error and confirmation states.

## 14. Out of Scope for the Initial Prototype

- Full team messaging.
- Complex financial management.
- Third-party integrations.
- Automated calendar scheduling.
- Advanced resource planning.
- Fully autonomous assignment of work.
- Complex enterprise permission systems.
- Extensive reporting and analytics.

## 15. Key Product Risks

- AI-generated plans may be too broad or generic.
- Too many generated tasks may overwhelm users.
- Users may not trust AI-generated recommendations.
- A three-panel interface may feel crowded.
- Agent actions may create confusion if approval states are unclear.
- Solo founders and team founders may have different needs.

Mitigations should include progressive disclosure, editable proposals, transparent agent actions, clear approval states and contextual interface behaviour.

## 16. Product Definition of Done

The initial experience is successful when a founder can describe a business objective, receive a structured proposal, edit and approve it, see the resulting goal-project-task hierarchy in their workspace and use the AI agent to understand what to do next.
