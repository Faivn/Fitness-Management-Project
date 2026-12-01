import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { Question } from "@/lib/flow"
import { cn } from "@/lib/utils"

/** One clarifying question at a time, docked above the composer (S-03). */
export function QuestionCard({
  question,
  step,
  total,
  onAnswer,
}: {
  question: Question
  step: number
  total: number
  onAnswer: (value: string | undefined, target?: string) => void
}) {
  const [value, setValue] = useState<string | undefined>(undefined)
  const [other, setOther] = useState("")
  const [target, setTarget] = useState("")
  const chosen = other.trim() ? other.trim() : value

  return (
    <section
      key={question.id}
      aria-labelledby={`q-${question.id}`}
      className="overflow-hidden rounded-xl border border-line bg-raised shadow-[0_4px_12px_rgb(11_14_20/0.06)]"
    >
      <header className="space-y-1 px-4 pt-4 pb-2.5">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-fg-muted">
            {step} / {total}
          </span>
          <h3 id={`q-${question.id}`} className="text-[15px] font-medium text-fg">
            {question.text}
          </h3>
        </div>
        <p className="text-[13px] text-fg-muted">{question.why}</p>
      </header>

      <RadioGroup value={value ?? null} onValueChange={(v) => setValue(v as string)} className="gap-0.5 px-2 pb-2">
        {question.options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-sunken",
              value === o.value && "bg-action-subtle hover:bg-action-subtle",
            )}
          >
            <RadioGroupItem value={o.value} className="mt-0.5" />
            <span className="flex flex-col">
              <span className={cn("text-sm text-fg", value === o.value && "font-medium")}>{o.label}</span>
              <span className="text-[13px] text-fg-muted">{o.hint}</span>
            </span>
          </label>
        ))}
        <div className="flex gap-2 px-2.5 pt-1">
          <Input value={other} onChange={(e) => setOther(e.target.value)} placeholder="Something else…" aria-label="Other answer" />
          {question.withTarget && (
            <Input
              value={target}
              onChange={(e) => setTarget(e.target.value.replace(/[^0-9]/g, ""))}
              inputMode="numeric"
              placeholder="Target (optional)"
              aria-label="Target number"
              className="w-40"
            />
          )}
        </div>
      </RadioGroup>

      <footer className="flex items-center justify-end gap-2 border-t border-line-subtle px-4 py-2.5">
        <Button variant="ghost" onClick={() => onAnswer(undefined)}>
          Skip
        </Button>
        <Button disabled={!chosen} onClick={() => onAnswer(chosen, target || undefined)}>
          {step === total ? "Done" : "Next"}
        </Button>
      </footer>
    </section>
  )
}
