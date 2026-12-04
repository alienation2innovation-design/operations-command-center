import { Bot, BrainCircuit, Loader2, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import type { AiActivity, AiContext } from "@/types/gary";

const stateMeta: Record<AiActivity["state"], { label: string; tone: string }> = {
  idle: { label: "Idle", tone: "text-domain-ai border-teal/35" },
  thinking: { label: "Idle", tone: "text-domain-ai border-teal/35" },
  reading: { label: "Reading documents", tone: "text-domain-ai border-teal/40" },
  running: { label: "Running workflow", tone: "text-primary-glow border-primary/40" },
  waiting: { label: "Waiting for Gary", tone: "text-warning border-warning/40" },
  blocked: { label: "Blocked", tone: "text-blocked border-blocked/40" },
  done: { label: "Complete", tone: "text-healthy border-healthy/40" },
};

interface AiActivityModuleProps {
  activity: AiActivity;
  context: AiContext;
}

export function AiActivityModule({ activity, context }: AiActivityModuleProps) {
  const meta = stateMeta[activity.state];
  const busy = activity.state === "running";

  return (
    <section aria-label="AI activity" className={cn("panel-active p-5", meta.tone)}>
      <div className="flex items-start gap-4">
        <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-teal/35 bg-teal/10 text-current">
          <span className="breathe absolute inset-0 rounded-xl bg-teal/10" aria-hidden />
          {busy ? (
            <Loader2 className="relative h-5 w-5 animate-spin" aria-hidden />
          ) : (
            <Bot className="relative h-5 w-5" aria-hidden />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="label-eyebrow text-[0.62rem] text-foreground/70">Claude</p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-current/40 px-2 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-current uppercase">
              <span className="status-dot status-blip h-1.5 w-1.5" aria-hidden />
              {meta.label}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{activity.headline}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{activity.detail}</p>

          <dl className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border/70 bg-border/50 sm:grid-cols-3">
            <div className="bg-surface/70 px-3 py-2.5">
              <dt className="label-eyebrow text-[0.6rem]">Current context</dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-domain-legal uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                {context.domain}
              </dd>
            </div>
            <div className="bg-surface/70 px-3 py-2.5">
              <dt className="label-eyebrow text-[0.6rem]">Brain loaded</dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-healthy uppercase">
                <BrainCircuit className="h-3.5 w-3.5" aria-hidden />
                {context.brainLoaded ? "Yes" : "No"}
              </dd>
            </div>
            <div className="bg-surface/70 px-3 py-2.5">
              <dt className="label-eyebrow text-[0.6rem]">Claude can handle</dt>
              <dd className="mt-1 font-display text-sm font-bold text-foreground">
                {context.pendingTasks}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
