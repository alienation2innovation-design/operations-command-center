import { ArrowRight, Bot } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AiQueueItem, QueueState } from "@/types/gary";

const stateClass: Record<QueueState, string> = {
  ready: "text-healthy border-healthy/35 bg-healthy/8",
  queued: "text-domain-ai border-teal/30 bg-teal/8",
  blocked: "text-blocked border-blocked/35 bg-blocked/8",
};

export function AiTaskQueue({ items }: { items: AiQueueItem[] }) {
  return (
    <section aria-label="Claude can handle" className="panel panel-hover flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Bot className="h-4 w-4 text-domain-ai" aria-hidden />
          <h2 className="label-eyebrow text-foreground/80">Claude Can Handle</h2>
        </div>
        <span className="font-display text-xl leading-none font-bold">{items.length}</span>
      </div>

      <ul className="mt-4 flex-1 space-y-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            className="relative rounded-lg border border-border/70 bg-muted/20 py-2.5 pr-3 pl-4 transition-colors hover:border-teal/35"
          >
            <span
              className="absolute top-2.5 bottom-2.5 left-1.5 w-0.5 rounded-full bg-teal/45"
              aria-hidden
            />
            <div className="flex items-start justify-between gap-2">
              <span className="min-w-0 text-sm leading-snug text-foreground/90">{item.title}</span>
              <span
                className={cn(
                  "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase",
                  stateClass[item.queueState],
                )}
              >
                {item.queueState}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs text-muted-foreground">
        Claude can act on these without you. Approvals are tracked separately.
      </p>
      <Button variant="secondary" className="mt-3 w-full">
        View AI Tasks
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </section>
  );
}
