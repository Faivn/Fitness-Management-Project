import { CheckSquare, Flag, FolderKanban, Home, Menu, Moon, PanelLeftClose, Settings, Sun, Users, X } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="inline-flex size-6 items-center justify-center rounded-md bg-fg font-mono text-[11px] font-semibold text-panel">F</span>
      <span className="font-mono text-sm font-semibold tracking-[0.06em] text-fg">FOUNDRY</span>
    </span>
  )
}

const NAV = [
  { label: "Home", icon: Home },
  { label: "Goals", icon: Flag },
  { label: "Projects", icon: FolderKanban },
  { label: "My Tasks", icon: CheckSquare },
  { label: "Team", icon: Users },
]

export function Sidebar({
  onCollapse,
  dark,
  onToggleTheme,
  overlay,
}: {
  onCollapse: () => void
  dark: boolean
  onToggleTheme: () => void
  overlay?: boolean
}) {
  return (
    <aside
      className={cn(
        "flex w-59 shrink-0 flex-col border-r border-line-subtle bg-canvas",
        overlay && "fixed inset-y-0 left-0 z-40 shadow-xl",
      )}
      aria-label="Workspace navigation"
    >
      <div className="flex h-16 items-center justify-between border-b border-line-subtle pr-3 pl-4.5">
        <Brand />
        <Button variant="ghost" size="icon-sm" onClick={onCollapse} aria-label="Collapse navigation">
          <PanelLeftClose className="text-fg-muted" />
        </Button>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 px-3 py-3.5">
        {NAV.map(({ label, icon: Icon }, i) => (
          <a
            key={label}
            href="#"
            aria-current={i === 0 ? "page" : undefined}
            className={cn(
              "flex h-9 items-center gap-2.5 rounded-full px-3 text-sm text-fg-muted transition-colors hover:bg-black/4 hover:text-fg dark:hover:bg-white/5",
              i === 0 && "bg-raised font-medium text-fg shadow-xs",
            )}
          >
            <Icon className="size-4.5" aria-hidden />
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center justify-between gap-1 border-t border-line-subtle px-3 py-3">
        <a href="#" className="flex h-9 items-center gap-2.5 rounded-full px-3 text-sm text-fg-muted hover:text-fg">
          <Settings className="size-4.5" aria-hidden />
          Settings
        </a>
        <Button variant="ghost" size="icon-sm" onClick={onToggleTheme} aria-label={dark ? "Use light theme" : "Use dark theme"}>
          {dark ? <Sun /> : <Moon />}
        </Button>
      </div>
    </aside>
  )
}

export function TopBar({ children, sidebarOpen, onOpenSidebar }: { children?: ReactNode; sidebarOpen: boolean; onOpenSidebar: () => void }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 px-6">
      {!sidebarOpen && (
        <>
          <Button variant="ghost" size="icon" onClick={onOpenSidebar} aria-label="Open navigation">
            <Menu />
          </Button>
          <Brand />
        </>
      )}
      {children}
    </header>
  )
}

export function ContextPanel({
  title,
  badge,
  meta,
  width = 400,
  children,
  footer,
  overlay,
  onClose,
}: {
  title: string
  badge?: ReactNode
  meta?: ReactNode
  width?: number
  children: ReactNode
  footer?: ReactNode
  overlay?: boolean
  onClose?: () => void
}) {
  return (
    <aside
      className={cn("flex shrink-0 flex-col border-l border-line-subtle bg-panel", overlay && "fixed inset-y-0 right-0 z-40 max-w-full shadow-xl")}
      style={{ width }}
      aria-label="Plan"
    >
      <div className="flex h-16 shrink-0 items-center gap-2.5 px-6">
        <h2 className="text-sm font-semibold text-fg">{title}</h2>
        {badge}
        {meta}
        {overlay && onClose && (
          <Button variant="ghost" size="icon-sm" className="ml-auto" onClick={onClose} aria-label="Close plan">
            <X />
          </Button>
        )}
      </div>
      <div className="flex-1 space-y-7 overflow-y-auto px-6 pt-2 pb-6">{children}</div>
      {footer}
    </aside>
  )
}
