import { FileWarning, Scale } from "lucide-react";

import { cn } from "@/lib/utils";
import { statusTextClass } from "@/lib/status";
import type { Matter } from "@/types/gary";

export function MattersPanel({ matters }: { matters: Matter[] }) {
  return (
    <section aria-label="Open matters" className="panel panel-hover flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Scale className="h-4 w-4 text-domain-legal" aria-hidden />
          <h2 className="label-eyebrow text-foreground/80">Open Matters</h2>
        </div>
        <span className="font-display text-xl leading-none font-bold">{matters.length}</span>
      </div>

      <div className="mt-4 flex-1 space-y-2">
        {matters.map((matter) => (
          <article
            key={matter.id}
            className="rounded-lg border border-border/70 bg-muted/20 p-3 transition-colors hover:border-primary/30"
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-sm leading-snug font-semibold text-foreground">
                {matter.name}
              </h3>
              <span
                className={cn(
                  "text-[10px] font-semibold tracking-[0.14em] uppercase",
                  statusTextClass[matter.statusKind],
                )}
              >
                {matter.status}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="label-eyebrow text-[0.5rem]">Case no.</span>
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[11px]",
                  !matter.caseNumber || matter.caseNumber.toUpperCase() === "UNKNOWN"
                    ? "border border-dashed border-border-strong text-muted-foreground"
                    : "border border-border bg-muted/30 text-foreground/90",
                )}
              >
                {matter.caseNumber && matter.caseNumber.toUpperCase() !== "UNKNOWN"
                  ? matter.caseNumber
                  : "UNKNOWN"}
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <div
                className="h-1 flex-1 overflow-hidden rounded-full bg-border/70"
                role="presentation"
              >
                <span className="block h-full w-1/5 rounded-full bg-urgent/70" />
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-urgent">
                <FileWarning className="h-3.5 w-3.5" aria-hidden />
                {matter.evidence.missing} evidence missing
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
