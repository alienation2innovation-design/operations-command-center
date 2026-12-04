import { ArrowRight, History } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { SystemEvent } from "@/types/gary";

const channelClass: Record<SystemEvent["channel"], string> = {
  Brain: "text-domain-ai",
  Documents: "text-primary-glow",
  Security: "text-healthy",
  Workflow: "text-warning",
  Legal: "text-domain-legal",
};

export function EventStream({ events }: { events: SystemEvent[] }) {
  return (
    <section aria-label="Recent changes" className="panel flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <History className="h-4 w-4 text-primary-glow" aria-hidden />
          <h2 className="label-eyebrow text-foreground/80">Recent Changes</h2>
        </div>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          View Activity
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>

      <ol className="mt-3 space-y-0">
        {events.map((event) => (
          <li key={event.id} className="relative flex items-start gap-3 py-2.5 pl-5">
            <span className="absolute top-0 bottom-0 left-[5px] w-px bg-border/70" aria-hidden />
            <span
              className="absolute top-[15px] left-0 h-2.5 w-2.5 rounded-full border border-border-strong bg-surface-raised"
              aria-hidden
            />
            <span className="w-11 shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
              {event.time}
            </span>
            <span
              className={`w-[86px] shrink-0 text-[10px] font-semibold tracking-[0.14em] uppercase ${channelClass[event.channel]}`}
            >
              {event.channel}
            </span>
            <span className="min-w-0 text-sm text-foreground/90">{event.label}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
