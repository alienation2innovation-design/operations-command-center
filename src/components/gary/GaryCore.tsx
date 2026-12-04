import { Bot, BrainCircuit, Scale } from "lucide-react";

interface GaryCoreProps {
  domain: string;
  brainOnline: boolean;
  claudeAvailable: boolean;
}

export function GaryCore({ domain, brainOnline, claudeAvailable }: GaryCoreProps) {
  return (
    <section
      aria-label="Operations Command Center core"
      className="panel-active flex items-center gap-5 p-5"
    >
      <div className="relative grid h-[92px] w-[92px] shrink-0 place-items-center">
        <div
          className="absolute inset-0 rounded-full opacity-70 blur-md"
          style={{ background: "var(--gradient-core)" }}
          aria-hidden
        />
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="color-mix(in oklab, var(--primary) 35%, transparent)"
            strokeWidth="1"
          />
          <g className="spin-slow origin-center">
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="var(--primary-glow)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="60 230"
            />
          </g>
          <g className="spin-slower origin-center">
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="var(--teal)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeDasharray="26 190"
              opacity="0.8"
            />
          </g>
          <circle
            cx="50"
            cy="50"
            r="22"
            fill="color-mix(in oklab, var(--primary) 18%, transparent)"
            stroke="color-mix(in oklab, var(--primary-glow) 45%, transparent)"
            strokeWidth="1"
          />
        </svg>
        <span className="breathe relative grid h-9 w-9 place-items-center rounded-full bg-primary/25 text-primary-glow">
          <Scale className="h-4 w-4" aria-hidden />
        </span>
      </div>

      <div className="min-w-0">
        <p className="label-eyebrow text-[0.62rem]">Operations Command Center Core</p>
        <p className="mt-1 font-display text-lg font-bold tracking-tight text-foreground">
          System Ready
        </p>
        <dl className="mt-3 space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <dt className="w-[104px] shrink-0 text-muted-foreground">Current domain</dt>
            <dd className="font-semibold tracking-wide text-domain-legal uppercase">{domain}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="w-[104px] shrink-0 text-muted-foreground">Brain</dt>
            <dd className="inline-flex items-center gap-1.5 font-semibold tracking-wide text-healthy uppercase">
              <BrainCircuit className="h-3.5 w-3.5" aria-hidden />
              {brainOnline ? "Online" : "Offline"}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="w-[104px] shrink-0 text-muted-foreground">Claude</dt>
            <dd className="inline-flex items-center gap-1.5 font-semibold tracking-wide text-domain-ai uppercase">
              <Bot className="h-3.5 w-3.5" aria-hidden />
              {claudeAvailable ? "Available" : "Busy"}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
