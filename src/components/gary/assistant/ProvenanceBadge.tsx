import { useState } from "react";
import {
  BadgeCheck,
  Ban,
  ChevronDown,
  ExternalLink,
  FileText,
  HelpCircle,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ConfidenceLevel, Provenance } from "@/types/assistant";

const meta: Record<ConfidenceLevel, { label: string; icon: LucideIcon; className: string }> = {
  verified: {
    label: "Verified",
    icon: BadgeCheck,
    className: "border-healthy/35 bg-healthy/10 text-healthy",
  },
  document: {
    label: "Document",
    icon: FileText,
    className: "border-teal/35 bg-teal/10 text-teal",
  },
  user_reported: {
    label: "User reported",
    icon: UserRound,
    className: "border-warning/35 bg-warning/10 text-warning",
  },
  unknown: {
    label: "Unknown",
    icon: HelpCircle,
    className: "border-dashed border-border-strong text-muted-foreground",
  },
  blocked: {
    label: "Blocked",
    icon: Ban,
    className: "border-blocked/35 bg-blocked/10 text-blocked",
  },
};

export function ProvenanceBadge({
  level,
  className,
}: {
  level: ConfidenceLevel;
  className?: string;
}) {
  const m = meta[level];
  const Icon = m.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase",
        m.className,
        className,
      )}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {m.label}
    </span>
  );
}

/** Badge plus expandable source trail: document, page, review event, timestamp. */
export function ProvenanceTrail({
  provenance,
  onOpenOriginal,
}: {
  provenance: Provenance;
  onOpenOriginal?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const rows = [
    ["Document", provenance.documentTitle],
    ["Page", provenance.page != null ? String(provenance.page) : null],
    ["Review event", provenance.reviewEvent],
    ["Captured", provenance.capturedAt],
    ["Note", provenance.note],
  ].filter(([, v]) => Boolean(v)) as [string, string][];

  return (
    <div className="text-xs">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
        aria-expanded={open}
      >
        <ProvenanceBadge level={provenance.level} />
        <span>Source</span>
        <ChevronDown
          className={cn("h-3 w-3 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open ? (
        <dl className="mt-2 space-y-1 rounded-lg border border-border bg-muted/25 p-3">
          {rows.length === 0 ? (
            <p className="text-muted-foreground">No source recorded.</p>
          ) : (
            rows.map(([k, v]) => (
              <div key={k} className="flex gap-3">
                <dt className="w-[92px] shrink-0 text-muted-foreground">{k}</dt>
                <dd className="min-w-0 text-foreground/90">{v}</dd>
              </div>
            ))
          )}
          {onOpenOriginal ? (
            <button
              type="button"
              onClick={onOpenOriginal}
              className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-border-strong px-2 py-1 text-[11px] font-medium tracking-wide uppercase transition-colors hover:border-primary/50 hover:text-primary-glow"
            >
              <ExternalLink className="h-3 w-3" aria-hidden />
              Open original
            </button>
          ) : null}
        </dl>
      ) : null}
    </div>
  );
}
