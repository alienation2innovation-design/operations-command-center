import { cn } from "@/lib/utils";
import type { AssistantState } from "@/types/assistant";

const labels: Record<AssistantState, string> = {
  idle: "Active",
  listening: "Listening",
  working: "Working",
  awaiting_confirmation: "Waiting for confirmation",
  error: "Attention needed",
};

const tone: Record<AssistantState, string> = {
  idle: "text-primary-glow",
  listening: "text-teal",
  working: "text-primary-glow",
  awaiting_confirmation: "text-warning",
  error: "text-urgent",
};

interface GaryMarkProps {
  state: AssistantState;
  size?: number;
  className?: string;
  showLabel?: boolean;
}

/** Subtle animated intelligence indicator. Not an avatar. */
export function GaryMark({ state, size = 40, className, showLabel = false }: GaryMarkProps) {
  const spinning = state === "working";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn("relative grid shrink-0 place-items-center", tone[state])}
        style={{ width: size, height: size }}
        aria-label={`Operations Command Center ${labels[state]}`}
        role="img"
      >
        <span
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
            stroke="color-mix(in oklab, currentColor 30%, transparent)"
            strokeWidth="2"
          />
          <g className={spinning ? "spin-slow origin-center" : "origin-center"}>
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={spinning ? "70 210" : "18 262"}
            />
          </g>
        </svg>
        <span
          className={cn(
            "relative rounded-full bg-current",
            state === "error" ? "pulse-soft" : "breathe",
          )}
          style={{ width: size * 0.26, height: size * 0.26 }}
        />
      </span>
      {showLabel ? (
        <span className={cn("label-eyebrow text-[0.6rem]", tone[state])}>{labels[state]}</span>
      ) : null}
    </span>
  );
}
