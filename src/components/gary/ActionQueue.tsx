import { ArrowRight, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { TaskSummary } from "@/types/gary";

export function ActionQueue({ items }: { items: TaskSummary[] }) {
  return (
    <section aria-label="Operator required" className="panel panel-hover flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <User className="h-4 w-4 text-primary-glow" aria-hidden />
          <h2 className="label-eyebrow text-foreground/80">Gary Required</h2>
        </div>
        <span className="font-display text-xl leading-none font-bold">{items.length}</span>
      </div>

      <ol className="mt-4 flex-1 space-y-1.5">
        {items.map((item, i) => (
          <li
            key={item.id}
            className="group flex items-start gap-3 rounded-lg border border-border/70 bg-muted/20 px-3 py-2.5 transition-colors hover:border-primary/35 hover:bg-primary/8"
          >
            <span className="font-display text-xs font-bold tracking-widest text-primary-glow/80 tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 text-sm leading-snug text-foreground/90">{item.title}</span>
          </li>
        ))}
      </ol>

      <Button variant="secondary" className="mt-4 w-full">
        View My Tasks
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </section>
  );
}
