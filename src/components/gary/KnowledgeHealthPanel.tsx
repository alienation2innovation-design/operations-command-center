import { ArrowRight, BrainCircuit } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { statusTextClass } from "@/lib/status";
import type { KnowledgeWarningItem } from "@/types/gary";

const severity: Record<KnowledgeWarningItem["kind"], number> = {
  unknown: 2,
  warning: 1,
  urgent: 3,
};

interface KnowledgeHealthPanelProps {
  items: KnowledgeWarningItem[];
  state: string;
  reason: string;
}

export function KnowledgeHealthPanel({ items, state, reason }: KnowledgeHealthPanelProps) {
  return (
    <section aria-label="Knowledge health" className="panel panel-hover flex flex-col p-5">
      <div className="flex items-center gap-2">
        <BrainCircuit className="h-4 w-4 text-domain-ai" aria-hidden />
        <h2 className="label-eyebrow text-foreground/80">Knowledge Health</h2>
      </div>

      <div className="mt-4 rounded-lg border border-warning/30 bg-warning/8 px-3.5 py-3">
        <p className="label-eyebrow text-[0.6rem] text-warning">Knowledge state</p>
        <p className="mt-1 font-display text-lg leading-none font-bold text-warning uppercase">
          {state}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">Reason: {reason}</p>
      </div>

      <ul className="mt-3 flex-1 space-y-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-lg border border-border/70 bg-muted/20 px-3 py-2.5"
          >
            <span className="flex shrink-0 items-center gap-0.5" aria-hidden>
              {[1, 2, 3].map((level) => (
                <span
                  key={level}
                  className={cn(
                    "h-3.5 w-1 rounded-full",
                    level <= severity[item.kind]
                      ? cn(statusTextClass[item.kind], "bg-current")
                      : "bg-border",
                  )}
                />
              ))}
            </span>
            <span
              className={cn(
                "font-display text-lg leading-none font-bold tabular-nums",
                statusTextClass[item.kind],
              )}
            >
              {item.count}
            </span>
            <span className="min-w-0 text-sm leading-snug text-foreground/85">{item.label}</span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs text-muted-foreground">
        Operations Command Center separates verified facts from unknown information. Unknown is a valid state.
      </p>
      <Button variant="secondary" className="mt-3 w-full">
        View Brain Health
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </section>
  );
}
