import { AlarmClock, ShieldCheck } from "lucide-react";

import type { Deadline } from "@/types/gary";

export function DeadlineTimeline({ deadlines }: { deadlines: Deadline[] }) {
  return (
    <section aria-label="Urgent deadlines" className="panel panel-hover flex flex-col p-5">
      <div className="flex items-center gap-2">
        <AlarmClock className="h-4 w-4 text-warning" aria-hidden />
        <h2 className="label-eyebrow text-foreground/80">Urgent Deadlines</h2>
      </div>

      {deadlines.length === 0 ? (
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-healthy/25 bg-healthy/8 px-3.5 py-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-healthy/35 bg-healthy/10 text-healthy">
            <ShieldCheck className="h-4.5 w-4.5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.14em] text-healthy uppercase">
              No verified deadlines
            </p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">
              Only source-verified deadlines appear on this timeline.
            </p>
          </div>
        </div>
      ) : (
        <ol className="relative mt-4 flex-1 space-y-4 border-l border-border/70 pl-4">
          {deadlines.map((deadline) => (
            <li key={deadline.id} className="relative">
              <span
                className="absolute top-1.5 -left-[21px] h-2 w-2 rounded-full bg-warning"
                aria-hidden
              />
              <p className="text-sm text-foreground/90">{deadline.title}</p>
              <p className="text-xs text-muted-foreground">{deadline.due ?? "Date unknown"}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
