import {
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Ellipsis,
  FolderKanban,
  History,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Pin,
  PinOff,
  Settings,
  SquareCheck,
  SquarePen,
  Target,
  Trash2,
  Users,
} from "lucide-react"
import { type ComponentType, type ReactNode, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useGlide } from "./motion"
import { type Conversation, type Section, USER } from "@/lib/workspace"
import { GenerativeAvatar } from "./avatar"
import { Brand } from "./shell"

export type View = { type: "new" } | { type: "chat"; id: string } | { type: "section"; section: Section }

type Icon = ComponentType<{ className?: string }>

export interface SidebarProps {
  view: View
  conversations: Conversation[]
  onNewChat: () => void
  onOpenChat: (id: string) => void
  onNavigate: (s: Section) => void
  onPin: (id: string, pinned: boolean) => void
  onRename: (id: string, title: string) => void
  onDelete: (id: string) => void
  onCollapse: () => void
  overlay?: boolean
  seed: string
  onReroll: () => void
}

function NavItem({ icon: I, label, active, onClick }: { icon: Icon; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-glide
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-9 w-full items-center gap-2.5 rounded-full px-2.5 text-left text-sm text-fg-secondary transition-colors hover:text-fg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        active && "bg-action-subtle font-medium text-action-subtle-fg hover:bg-action-subtle hover:text-action-subtle-fg dark:hover:bg-action-subtle",
      )}
    >
      <I className="size-4.5 shrink-0" aria-hidden />
      <span className="truncate">{label}</span>
    </button>
  )
}

function SectionLabel({ children, open, onToggle }: { children: ReactNode; open?: boolean; onToggle?: () => void }) {
  if (!onToggle) return <p className="px-2.5 pb-1 text-xs font-medium text-fg-muted">{children}</p>
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="group/label mb-0.5 flex h-6 w-full items-center gap-1 rounded-full px-2.5 text-left text-xs font-medium text-fg-muted hover:text-fg"
    >
      <span className="flex-1">{children}</span>
      {open ? <ChevronDown className="size-3.5 opacity-60 group-hover/label:opacity-100" aria-hidden /> : <ChevronRight className="size-3.5 opacity-60 group-hover/label:opacity-100" aria-hidden />}
    </button>
  )
}

function ConversationRow({
  c,
  active,
  onOpen,
  onPin,
  onRename,
  onDelete,
}: {
  c: Conversation
  active: boolean
  onOpen: () => void
  onPin: (pinned: boolean) => void
  onRename: (title: string) => void
  onDelete: () => void
}) {
  const [menu, setMenu] = useState(false)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(c.title)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menu) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setMenu(false)
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", close)
    }
  }, [menu])

  if (editing) {
    return (
      <form
        className="px-1"
        onSubmit={(e) => {
          e.preventDefault()
          if (draft.trim()) onRename(draft.trim())
          setEditing(false)
        }}
      >
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            if (draft.trim()) onRename(draft.trim())
            setEditing(false)
          }}
          onKeyDown={(e) => e.key === "Escape" && setEditing(false)}
          aria-label="Conversation name"
          className="h-8 w-full rounded-full border border-border-focus bg-raised px-3 text-[13px] text-fg outline-none"
        />
      </form>
    )
  }

  const item = (icon: Icon, label: string, action: () => void, danger?: boolean) => {
    const I = icon
    return (
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          setMenu(false)
          action()
        }}
        className={cn("flex h-8 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-[13px] hover:bg-sunken", danger ? "text-critical" : "text-fg")}
      >
        <I className="size-3.75" aria-hidden />
        {label}
      </button>
    )
  }

  return (
    <div ref={ref} className="group relative">
      <button
        type="button"
        onClick={onOpen}
        data-glide
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative flex h-8 w-full items-center rounded-full pr-8 pl-2.5 text-left text-[13px] text-fg-secondary transition-colors hover:text-fg",
          active && "bg-raised font-medium text-fg shadow-xs ring-1 ring-line-subtle hover:bg-raised dark:hover:bg-raised",
          menu && "bg-black/4 dark:bg-white/5",
        )}
      >
        {c.pinned ? <Pin className="mr-2 size-3.5 shrink-0 text-fg-muted" aria-hidden /> : <MessageSquare className="mr-2 size-3.5 shrink-0 text-fg-muted" aria-hidden />}
        <span className="truncate">{c.title}</span>
      </button>
      <button
        type="button"
        aria-label={`Options for ${c.title}`}
        aria-haspopup="menu"
        aria-expanded={menu}
        onClick={() => setMenu((m) => !m)}
        className={cn(
          "absolute top-1/2 right-1 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-fg-muted opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/8 focus-visible:opacity-100 dark:hover:bg-white/10",
          (active || menu) && "opacity-100",
        )}
      >
        <Ellipsis className="size-3.75" />
      </button>
      {menu && (
        <div role="menu" className="absolute top-full right-0 z-50 mt-1 w-49 space-y-0.5 rounded-xl border border-line-subtle bg-overlay p-1 shadow-lg">
          {c.pinned ? item(PinOff, "Unpin", () => onPin(false)) : item(Pin, "Pin to sidebar", () => onPin(true))}
          {item(Pencil, "Rename", () => {
            setDraft(c.title)
            setEditing(true)
          })}
          <div className="my-1 h-px bg-line-subtle" />
          {item(Trash2, "Delete", onDelete, true)}
        </div>
      )}
    </div>
  )
}

export function Sidebar(p: SidebarProps) {
  const navGlide = useGlide<HTMLElement>()
  const footGlide = useGlide<HTMLDivElement>()
  const [openGroups, setOpenGroups] = useState({ pinned: true, workspace: true, recent: true })
  const toggle = (k: keyof typeof openGroups) => setOpenGroups((g) => ({ ...g, [k]: !g[k] }))
  const pinned = p.conversations.filter((c) => c.pinned).sort((a, b) => b.activity - a.activity)
  const recent = p.conversations.filter((c) => !c.pinned).sort((a, b) => b.activity - a.activity)
  const activeChat = p.view.type === "chat" ? p.view.id : null
  const activeSection = p.view.type === "section" ? p.view.section : null
  const row = (c: Conversation) => (
    <ConversationRow
      key={c.id}
      c={c}
      active={activeChat === c.id}
      onOpen={() => p.onOpenChat(c.id)}
      onPin={(v) => p.onPin(c.id, v)}
      onRename={(t) => p.onRename(c.id, t)}
      onDelete={() => p.onDelete(c.id)}
    />
  )

  return (
    <aside
      aria-label="Navigation"
      className={cn("flex w-62 shrink-0 flex-col border-r border-line-subtle", p.view.type === "new" && !p.overlay ? "bg-base" : "bg-canvas", p.overlay && "fixed inset-y-0 left-0 z-40 shadow-xl")}
    >
      <div className="flex h-15 shrink-0 items-center justify-between pr-2.5 pl-4">
        <Brand />
        <Button variant="ghost" size="icon-sm" onClick={p.onCollapse} aria-label="Collapse navigation">
          <PanelLeftClose className="text-fg-muted" />
        </Button>
      </div>

      <div className="px-3 pt-1 pb-2">
        <button
          type="button"
          onClick={p.onNewChat}
          aria-current={p.view.type === "new" ? "page" : undefined}
          className={cn(
            "flex h-9.5 w-full items-center gap-2.5 rounded-full border border-line-subtle bg-raised px-3 text-sm font-medium text-fg shadow-xs transition-colors hover:border-line",
            p.view.type === "new" && "border-border-focus bg-action-subtle text-action-subtle-fg",
          )}
        >
          <SquarePen className="size-4.25" aria-hidden />
          <span className="flex-1 text-left">New chat</span>
          <span className="font-mono text-[11px] font-normal text-fg-muted">⌘K</span>
        </button>
      </div>

      <nav ref={navGlide.ref} onPointerOver={navGlide.onPointerOver} onPointerLeave={navGlide.onPointerLeave} className="relative flex-1 space-y-4.5 overflow-y-auto px-3 py-2.5">
        {navGlide.layer}
        {pinned.length > 0 && (
          <section aria-label="Pinned">
            <SectionLabel open={openGroups.pinned} onToggle={() => toggle("pinned")}>
              Pinned
            </SectionLabel>
            {openGroups.pinned && <div className="space-y-0.5">{pinned.map(row)}</div>}
          </section>
        )}

        <section aria-label="Workspace">
          <SectionLabel open={openGroups.workspace} onToggle={() => toggle("workspace")}>
            Workspace
          </SectionLabel>
          {openGroups.workspace && (
          <div className="relative space-y-0.5">
            <NavItem icon={Target} label="Goals" active={activeSection === "goals"} onClick={() => p.onNavigate("goals")} />
            <div className="relative pl-3.5">
              <span aria-hidden className="absolute top-[-6px] left-[19px] h-[24px] w-[5px] rounded-bl-[4px] border-b border-l border-line" />
              <NavItem icon={FolderKanban} label="Projects" active={activeSection === "projects"} onClick={() => p.onNavigate("projects")} />
            </div>
            <div className="relative pl-7">
              <span aria-hidden className="absolute top-[-6px] left-[33px] h-[24px] w-[5px] rounded-bl-[4px] border-b border-l border-line" />
              <NavItem icon={SquareCheck} label="Tasks" active={activeSection === "tasks"} onClick={() => p.onNavigate("tasks")} />
            </div>
          </div>
          )}
        </section>

        {recent.length > 0 && (
          <section aria-label="Recent">
            <SectionLabel open={openGroups.recent} onToggle={() => toggle("recent")}>
              Recent
            </SectionLabel>
            {openGroups.recent && <div className="space-y-0.5">{recent.map(row)}</div>}
          </section>
        )}
      </nav>

      <div ref={footGlide.ref} onPointerOver={footGlide.onPointerOver} onPointerLeave={footGlide.onPointerLeave} className="relative space-y-0.5 border-t border-line-subtle px-3 pt-2 pb-3">
        {footGlide.layer}
        <NavItem icon={Users} label="Team" active={activeSection === "team"} onClick={() => p.onNavigate("team")} />
        <NavItem icon={Settings} label="Settings" active={activeSection === "settings"} onClick={() => p.onNavigate("settings")} />
        <div className="mt-1 flex h-12 w-full items-center gap-2.5 rounded-xl px-2">
          <GenerativeAvatar seed={p.seed} size={28} onClick={p.onReroll} />
          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-[13px] font-medium text-fg">{USER.name}</span>
            <span className="text-xs text-fg-muted">{USER.role}</span>
          </span>
          <Button variant="ghost" size="icon-sm" aria-label="Account menu">
            <ChevronsUpDown className="text-fg-muted" />
          </Button>
        </div>
      </div>
    </aside>
  )
}

function RailItem({ icon: I, label, active, onClick }: { icon: Icon; label: string; active?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-current={active ? "page" : undefined}
      data-glide
      className={cn(
        "relative inline-flex size-10 items-center justify-center rounded-full text-fg-muted transition-colors hover:text-fg",
        active && "bg-action-subtle text-action-subtle-fg hover:bg-action-subtle hover:text-action-subtle-fg",
      )}
    >
      <I className="size-4.75" />
    </button>
  )
}

/** Collapsed navigation: icons only. */
export function Rail({ view, onExpand, onNewChat, onNavigate, seed }: { view: View; onExpand: () => void; onNewChat: () => void; onNavigate: (s: Section) => void; seed: string }) {
  const s = view.type === "section" ? view.section : null
  const glide = useGlide<HTMLElement>()
  return (
    <aside ref={glide.ref} onPointerOver={glide.onPointerOver} onPointerLeave={glide.onPointerLeave} aria-label="Navigation" className={cn("relative flex w-16 shrink-0 flex-col items-center gap-1 border-r border-line-subtle pb-3.5", view.type === "new" ? "bg-base" : "bg-canvas")}>
      {glide.layer}
      <div className="flex h-15 shrink-0 items-center">
        <RailItem icon={PanelLeftOpen} label="Expand navigation" onClick={onExpand} />
      </div>
      <button
        type="button"
        onClick={onNewChat}
        aria-label="New chat"
        title="New chat"
        className={cn("inline-flex size-10 items-center justify-center rounded-full border border-line-subtle bg-raised text-fg", view.type === "new" && "border-border-focus bg-action-subtle text-action-subtle-fg")}
      >
        <SquarePen className="size-4.5" />
      </button>
      <span className="my-1 h-px w-6 bg-line-subtle" />
      <RailItem icon={Target} label="Goals" active={s === "goals"} onClick={() => onNavigate("goals")} />
      <RailItem icon={FolderKanban} label="Projects" active={s === "projects"} onClick={() => onNavigate("projects")} />
      <RailItem icon={SquareCheck} label="Tasks" active={s === "tasks"} onClick={() => onNavigate("tasks")} />
      <RailItem icon={History} label="Recent and pinned chats" active={view.type === "chat"} onClick={onExpand} />
      <span className="flex-1" />
      <RailItem icon={Users} label="Team" active={s === "team"} onClick={() => onNavigate("team")} />
      <RailItem icon={Settings} label="Settings" active={s === "settings"} onClick={() => onNavigate("settings")} />
      <GenerativeAvatar seed={seed} size={28} className="mt-1" />
    </aside>
  )
}
