import { ChevronDown, Scale, Target } from "lucide-react";
import { useState } from "react";

import { StatusBadge } from "@/components/gary/StatusBadge";
import { cn } from "@/lib/utils";
import type { Priority } from "@/types/gary";

interface PriorityCardProps {
  priority: Priority;
  rank: number;
  className?: string;
}

function MissionRing({ tier }: { tier: number }) {
  return (
    <div className="relative grid h-[104px] w-[104px] shrink-0 place-items-center">
      <div
        className="absolute inset-0 rounded-full opacity-60 blur-md"
        style={{ background: "var(--gradient-core)" }}
        aria-hidden
      />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="color-mix(in oklab, var(--primary) 30%, transparent)"
          strokeWidth="6"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="var(--primary-glow)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="198 283"
          transform="rotate(-90 50 50)"
        />
        <g className="spin-slow origin-center">
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke="var(--teal)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="18 200"
            opacity="0.85"
          />
        </g>
      </svg>
      <div className="relative text-center">
        <p className="label-eyebrow text-[0.55rem] leading-none">Tier</p>
        <p className="font-display text-3xl leading-none font-bold text-foreground">{tier}</p>
      </div>
    </div>
  );
}

export function PriorityCard({ priority, rank, className }: PriorityCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-labelledby="current-priority-heading"
      className={cn(
        "panel-active fade-up hairline-top relative overflow-hidden p-6 sm:p-8",
        className,
      )}
    >
      <div className="mission-sheen pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <Target className="h-4 w-4 shrink-0 text-primary-glow" aria-hidden />
          <span id="current-priority-heading" className="label-eyebrow text-foreground/70">
            Mission Priority
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border border-border-strong bg-background/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">
            Mission Tier {priority.tier}
          </span>
          <StatusBadge status={priority.status} label={priority.statusLabel.toUpperCase()} />
        </div>
      </div>

      <div className="relative mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        <MissionRing tier={priority.tier} />
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 text-primary-glow">
            <Scale className="h-4 w-4" aria-hidden />
            <span className="label-eyebrow text-[0.6rem] text-current">Current domain</span>
          </span>
          <h1 className="mt-1 font-display text-4xl leading-none font-bold tracking-tight sm:text-6xl">
            {priority.domain.toUpperCase()}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            {priority.headline}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p className="inline-flex items-baseline gap-2 rounded-lg border border-border/70 bg-background/30 px-3 py-1.5">
              <span className="label-eyebrow text-[0.55rem]">Mission tier</span>
              <span className="font-display text-base leading-none font-bold text-primary-glow tabular-nums">
                {priority.tier}
              </span>
            </p>
            <p className="inline-flex items-baseline gap-2 rounded-lg border border-border/70 bg-background/30 px-3 py-1.5">
              <span className="label-eyebrow text-[0.55rem]">Rank</span>
              <span className="font-display text-base leading-none font-bold text-foreground tabular-nums">
                {rank}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="relative mt-6 border-t border-border/60 pt-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-2 rounded-md text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Why this is first
          <ChevronDown
            className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
            aria-hidden
          />
        </button>
        {open ? (
          <p className="fade-up mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {priority.reasoning}
          </p>
        ) : null}
      </div>
    </section>
  );
}
