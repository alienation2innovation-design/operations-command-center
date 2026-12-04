import { ArrowRight, User, Bot } from "lucide-react";

import { StatusBadge } from "@/components/gary/StatusBadge";
import { ownerOf, statusForTask, titleCase } from "@/lib/kernel-view";
import { cn } from "@/lib/utils";
import type { TaskRow } from "@/types/gary";

interface TaskRowItemProps {
  task: TaskRow;
  className?: string;
}

export function TaskRowItem({ task, className }: TaskRowItemProps) {
  const owner = ownerOf(task);
  const status = statusForTask(task);

  return (
    <article
      className={cn(
        "rounded-lg border border-border bg-muted/25 p-4 transition-colors hover:border-border-strong",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="min-w-0 text-sm font-semibold">{task.title}</h3>
        <StatusBadge status={status} label={titleCase(task.status ?? "unknown")} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-muted/40 px-2.5 py-1">
          {owner === "claude" ? (
            <Bot className="h-3.5 w-3.5 text-teal" aria-hidden />
          ) : (
            <User className="h-3.5 w-3.5 text-primary-glow" aria-hidden />
          )}
          {owner === "claude" ? "Assistant" : "Operator"}
        </span>
        <span className="rounded-full border border-border bg-muted/30 px-2.5 py-1">
          {titleCase(task.domain_label ?? task.domain ?? "unassigned")}
        </span>
        <span className="rounded-full border border-border bg-muted/30 px-2.5 py-1">
          P{task.priority}
        </span>
        {task.due_in ? (
          <span className="rounded-full border border-warning/35 bg-warning/10 px-2.5 py-1 text-warning">
            {task.due_in}
          </span>
        ) : null}
      </div>

      {task.next_action ? (
        <p className="mt-3 flex items-start gap-2 text-sm text-foreground/85">
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" aria-hidden />
          {task.next_action}
        </p>
      ) : null}

      {task.done_when ? (
        <p className="mt-2 text-xs text-muted-foreground">
          <span className="label-eyebrow mr-2 text-foreground/70">Done when</span>
          {task.done_when}
        </p>
      ) : null}

      {task.blocked_reason ? (
        <p className="mt-2 rounded-md border border-blocked/30 bg-blocked/10 px-3 py-2 text-xs text-blocked">
          {task.blocked_reason}
        </p>
      ) : null}
    </article>
  );
}
