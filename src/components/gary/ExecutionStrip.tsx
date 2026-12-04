import { CircleDot, Hourglass, SkipForward } from "lucide-react";

import type { ExecutionState } from "@/types/gary";

const rows = [
  { key: "now", label: "Now", icon: CircleDot, tone: "text-primary-glow border-primary/35" },
  { key: "next", label: "Next", icon: SkipForward, tone: "text-domain-ai border-teal/30" },
  { key: "waiting", label: "Waiting", icon: Hourglass, tone: "text-warning border-warning/30" },
] as const;

export function ExecutionStrip({ state }: { state: ExecutionState }) {
  return (
    <section aria-label="Execution state" className="panel p-5">
      <p className="label-eyebrow text-[0.62rem]">Execution State</p>
      <div className="mt-3 grid gap-2 lg:grid-cols-3">
        {rows.map((row) => (
          <div
            key={row.key}
            className={`flex items-start gap-3 rounded-lg border bg-muted/20 px-3.5 py-3 ${row.tone}`}
          >
            <row.icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-current uppercase">
                {row.label}
              </p>
              <p className="mt-1 text-sm leading-snug text-foreground/90">{state[row.key]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
