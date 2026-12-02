import { ArrowUp, Check, Layers, Mic, Paperclip, X } from "lucide-react"
import { type ReactNode, useRef } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { formatTime, useVoice } from "./voice"
/** The founder's message: a violet bubble, no avatar. */
export function FounderMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[min(80%,480px)] rounded-[18px] rounded-br-md bg-action px-3.5 py-2.5 text-sm leading-relaxed text-action-fg">{children}</div>
    </div>
  )
}

/** The agent's reply: plain editorial text, no avatar or label. */
export function AgentMessage({ children }: { children: ReactNode }) {
  return <div className="min-w-0 space-y-3 text-[15px] leading-[1.65] text-fg">{children}</div>
}

export function Thinking({ label = "Thinking" }: { label?: string }) {
  return (
    <div className="flex items-center gap-2.5" role="status" aria-live="polite">
      <span className="size-2 animate-pulse rounded-full bg-linear-to-br from-agent-from to-agent-to" aria-hidden />
      <span className="animate-pulse bg-linear-to-r from-agent-from to-agent-to bg-clip-text text-sm font-medium text-transparent">
        {label}…
      </span>
    </div>
  )
}

export function ContextChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-6.5 items-center gap-1.5 rounded-full border border-line-subtle bg-panel px-2 text-xs font-medium text-fg-muted">
      <Layers className="size-3.5" aria-hidden />
      {children}
    </span>
  )
}

export function Composer({
  value,
  onChange,
  onSend,
  placeholder,
  chip,
  className,
  autoFocus,
}: {
  value: string
  onChange: (v: string) => void
  onSend: () => void
  placeholder: string
  chip: string
  className?: string
  autoFocus?: boolean
}) {
  const latest = useRef(value)
  latest.current = value
  const voice = useVoice((text) => onChange(latest.current.trim() ? `${latest.current.trim()} ${text}` : text))
  const recording = voice.state === "recording"
  const canSend = value.trim().length > 0 && !recording

  return (
    <form
      className={cn(
        "flex flex-col gap-3 rounded-xl border bg-raised p-3.5 shadow-xs transition-colors",
        recording ? "border-border-focus ring-3 ring-ring/15" : "border-line-subtle",
        className,
      )}
      onSubmit={(e) => {
        e.preventDefault()
        if (canSend) onSend()
      }}
    >
      {recording ? (
        <div className="space-y-2" aria-live="polite">
          <div className="flex items-center gap-3">
            <span className="relative flex size-2.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-critical-solid opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-critical-solid" />
            </span>
            <span className="text-sm font-medium text-fg">Listening</span>
            <span className="font-mono text-xs text-fg-muted tabular">{formatTime(voice.seconds)}</span>
            <div className="flex h-7 flex-1 items-center justify-end gap-[3px]" aria-hidden>
              {voice.levels.map((l, i) => (
                <span key={i} className="w-[3px] rounded-full bg-action transition-[height] duration-75" style={{ height: `${Math.round(l * 100)}%`, opacity: 0.35 + l * 0.65 }} />
              ))}
            </div>
          </div>
          <p className={cn("min-h-5 text-sm leading-relaxed", voice.interim ? "text-fg" : "text-fg-muted")}>
            {voice.interim || (voice.supportsTranscription ? "Start speaking. Your words appear here." : "Recording. Transcription isn't available in this browser.")}
          </p>
        </div>
      ) : (
        <>
          <label className="sr-only" htmlFor="composer">
            Message Foundry
          </label>
          <textarea
            id="composer"
            autoFocus={autoFocus}
            rows={value.length > 120 ? 3 : 1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && canSend) onSend()
            }}
            placeholder={placeholder}
            className="w-full resize-none bg-transparent text-sm leading-relaxed text-fg outline-none placeholder:text-fg-muted"
          />
        </>
      )}
      {voice.error && !recording && (
        <p className="flex items-center justify-between gap-3 text-xs text-critical">
          {voice.error}
          <button type="button" onClick={voice.clearError} className="text-fg-muted hover:text-fg" aria-label="Dismiss">
            <X className="size-3.5" />
          </button>
        </p>
      )}
      <div className="flex items-center justify-between gap-3">
        <ContextChip>{chip}</ContextChip>
        <div className="flex items-center gap-2">
          {recording ? (
            <>
              <Button type="button" variant="ghost" size="sm" onClick={voice.cancel}>
                <X /> Cancel
              </Button>
              <Button type="button" size="sm" onClick={voice.stop}>
                <Check /> Done
              </Button>
            </>
          ) : (
            <>
              <Button type="button" variant="ghost" size="icon-sm" aria-label="Attach a file">
                <Paperclip className="text-fg-muted" />
              </Button>
              <Button type="button" variant="ghost" size="icon-sm" aria-label="Record a voice message" title="Record a voice message" onClick={voice.start}>
                <Mic className="text-fg-muted" />
              </Button>
              <span className="font-mono text-[10px] text-fg-muted">⌘↵</span>
              <Button type="submit" size="icon-sm" disabled={!canSend} aria-label="Send" className="bg-fg text-panel hover:bg-fg/85">
                <ArrowUp />
              </Button>
            </>
          )}
        </div>
      </div>
    </form>
  )
}
