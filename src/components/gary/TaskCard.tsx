import { ArrowRight, CheckCircle2, User, Bot } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Task } from "@/types/gary";

interface TaskCardProps {
  task: Task;
  className?: string;
}

export function TaskCard({ task, className }: TaskCardProps) {
  const OwnerIcon = task.owner === "gary" ? User : Bot;

  return (
    <section
      aria-labelledby="one-task-heading"
      className={cn("panel fade-up flex flex-col p-6", className)}
    >
      <div className="flex items-center gap-2">
        <span className="status-dot pulse-soft text-primary-glow" aria-hidden />
        <h2 id="one-task-heading" className="label-eyebrow text-foreground/70">
          One Task
        </h2>
      </div>

      <h3 className="mt-4 font-display text-2xl leading-snug font-bold">{task.title}</h3>

      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="label-eyebrow">Next action</dt>
          <dd className="mt-1 leading-relaxed text-foreground/90">{task.nextAction}</dd>
        </div>
        <div>
          <dt className="label-eyebrow">Owner</dt>
          <dd className="mt-1 inline-flex items-center gap-2 rounded-full border border-border-strong bg-muted/50 px-2.5 py-1 text-xs font-semibold tracking-wide uppercase">
            <OwnerIcon className="h-3.5 w-3.5 text-teal" aria-hidden />
            {task.owner}
          </dd>
        </div>
      </dl>

      <div className="mt-5 rounded-xl border border-teal/30 bg-teal/8 p-4">
        <span className="inline-flex items-center gap-2 label-eyebrow text-teal">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
          Done when
        </span>
        <p className="mt-2 text-sm leading-relaxed text-foreground/90">{task.doneWhen}</p>
      </div>

      <Button className="mt-6 w-full sm:w-auto" size="lg">
        Open Task
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </section>
  );
}
