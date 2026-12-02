import { Menu, X } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Paints a logo image in the current text colour: black in light theme, white in dark. */
export function LogoShape({ src, ratio, className }: { src: string; ratio: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block shrink-0 bg-fg", className)}
      style={{
        aspectRatio: ratio,
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  )
}

/** Foundry logo: mark plus wordmark, both plain black or white. */
export function Brand() {
  return (
    <span className="flex items-center gap-2" role="img" aria-label="Foundry">
      <LogoShape src="/brand/foundry-mark-mask.png" ratio="250 / 254" className="h-6" />
      <LogoShape src="/brand/foundry-wordmark.png" ratio="805 / 212" className="h-4" />
    </span>
  )
}

export function TopBar({ children, onOpenNav, showMenu, showBrand }: { children?: ReactNode; onOpenNav: () => void; showMenu: boolean; showBrand?: boolean }) {
  return (
    <header className="relative z-10 flex h-15 shrink-0 items-center gap-3 px-6">
      {showMenu && (
        <Button variant="ghost" size="icon" onClick={onOpenNav} aria-label="Open navigation">
          <Menu />
        </Button>
      )}
      {(showMenu || showBrand) && <Brand />}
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
  bare,
}: {
  title: string
  badge?: ReactNode
  meta?: ReactNode
  width?: number
  children: ReactNode
  footer?: ReactNode
  overlay?: boolean
  onClose?: () => void
  /** Render children edge to edge (used for the docked conversation). */
  bare?: boolean
}) {
  return (
    <aside
      className={cn("flex shrink-0 flex-col border-l border-line-subtle bg-panel", overlay && "fixed inset-y-0 right-0 z-40 max-w-full shadow-xl")}
      style={{ width }}
      aria-label={title}
    >
      <div className="flex h-15 shrink-0 items-center gap-2.5 px-6">
        <h2 className="truncate text-sm font-semibold text-fg">{title}</h2>
        {badge}
        {meta}
        {overlay && onClose && (
          <Button variant="ghost" size="icon-sm" className="ml-auto" onClick={onClose} aria-label={`Close ${title}`}>
            <X />
          </Button>
        )}
      </div>
      {bare ? children : <div className="flex-1 space-y-7 overflow-y-auto px-6 pt-2 pb-6">{children}</div>}
      {footer}
    </aside>
  )
}
