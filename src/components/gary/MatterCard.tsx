import { FileWarning, Folder, Hash, ShieldAlert } from "lucide-react";

import { StatusBadge } from "@/components/gary/StatusBadge";
import { cn } from "@/lib/utils";
import type { Matter } from "@/types/gary";

interface MatterCardProps {
  matter: Matter;
  className?: string;
}

function CaseNumberChip({ value }: { value: string | null }) {
  const unknown = !value || value.toUpperCase() === "UNKNOWN";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs",
        unknown
          ? "border border-dashed border-border-strong text-muted-foreground"
          : "border border-border bg-muted/30 text-foreground/90",
      )}
    >
      <Hash className="h-3.5 w-3.5" aria-hidden />
      {unknown ? "UNKNOWN" : value}
    </span>
  );
}

export function MatterCard({ matter, className }: MatterCardProps) {
  const { missing, blocking } = matter.evidence;

  return (
    <article
      className={cn(
        "rounded-lg border border-border bg-muted/25 p-4 transition-colors hover:border-border-strong",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Folder className="h-4 w-4 shrink-0 text-primary-glow" aria-hidden />
        <h3 className="truncate text-sm font-semibold">{matter.name}</h3>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <span className="label-eyebrow text-[0.55rem]">Case no.</span>
        <CaseNumberChip value={matter.caseNumber} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StatusBadge status={matter.statusKind} label={matter.status} />
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
            missing
              ? "border border-warning/35 bg-warning/10 text-warning"
              : "border border-healthy/30 bg-healthy/10 text-healthy",
          )}
        >
          <FileWarning className="h-3.5 w-3.5" aria-hidden />
          {missing} evidence missing
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
            blocking
              ? "border border-blocked/35 bg-blocked/10 text-blocked"
              : "border border-border text-muted-foreground",
          )}
        >
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden />
          {blocking} blocking
        </span>
      </div>
    </article>
  );
}
