import { Check, CircleDashed, LoaderCircle, X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { WorkStep } from "@/types/assistant";

/** Visible operation steps only — never internal reasoning. */
export function WorkingSteps({ steps, title }: { steps: WorkStep[]; title?: string }) {
  if (steps.length === 0) return null;
  return (
    <div className="rounded-lg border border-border bg-muted/25 px-3.5 py-3">
      {title ? <p className="label-eyebrow text-[0.58rem]">{title}</p> : null}
      <ul className="mt-2 space-y-1.5">
        {steps.map((step) => (
          <li key={step.id} className="flex items-center gap-2 text-xs">
            {step.state === "done" ? (
              <Check className="h-3.5 w-3.5 text-healthy" aria-hidden />
            ) : step.state === "running" ? (
              <LoaderCircle className="h-3.5 w-3.5 animate-spin text-primary-glow" aria-hidden />
            ) : step.state === "failed" ? (
              <X className="h-3.5 w-3.5 text-urgent" aria-hidden />
            ) : (
              <CircleDashed className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
            )}
            <span
              className={cn(
                step.state === "done" ? "text-foreground/85" : "text-muted-foreground",
                step.state === "running" && "text-foreground",
              )}
            >
              {step.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
