import { createFileRoute } from "@tanstack/react-router";
import { Activity, Clock, Cpu, Database, RefreshCw, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { api } from "@/api";
import { PageHeader } from "@/components/gary/PageHeader";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { StatTile } from "@/components/gary/StatTile";
import { StatusBadge } from "@/components/gary/StatusBadge";
import { formatDate, statusForCheck, titleCase } from "@/lib/kernel-view";
import type { SystemHealthResponse, SystemInfoResponse } from "@/types/gary";

export const Route = createFileRoute("/system")({
  loader: async () => ({
    info: await api.systemInfo(),
    health: await api.systemHealth(),
  }),
  head: () => ({
    meta: [
      { title: "System — Operations Command Center" },
      {
        name: "description",
        content:
          "Operations Command Center kernel status: version, clock verification, database counts, audit chain and enforcement checks.",
      },
      { property: "og:title", content: "System — Operations Command Center" },
      {
        property: "og:description",
        content: "Runtime health, integrity checks and kernel configuration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SystemPage,
});

function KeyValues({ record }: { record: Record<string, unknown> }) {
  const entries = Object.entries(record);
  if (entries.length === 0) {
    return <p className="mt-3 text-xs text-muted-foreground">No data reported.</p>;
  }
  return (
    <dl className="mt-3 grid gap-2 sm:grid-cols-2">
      {entries.map(([key, value]) => (
        <div key={key} className="rounded-lg border border-border bg-muted/25 px-3 py-2">
          <dt className="label-eyebrow text-muted-foreground">{titleCase(key)}</dt>
          <dd className="mt-1 truncate text-sm">{String(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function SystemPage() {
  const loaded = Route.useLoaderData() as {
    info: SystemInfoResponse;
    health: SystemHealthResponse;
  };
  const [health, setHealth] = useState<SystemHealthResponse>(loaded.health);
  const info = loaded.info;

  const recheck = async () => {
    setHealth(await api.runHealthCheck());
    toast.success("Simulated health-check fixture refreshed.");
  };

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title="System"
        subtitle={`Operations Command Center ${info.gary_os_version} · Python ${info.python_version} · Claude Code ${info.claude_code_version}`}
        action={
          <button
            type="button"
            onClick={recheck}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-muted/30 px-3.5 py-2 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary-glow"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden />
            Re-run health check
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile
          label="Overall"
          value={health.ok ? "Healthy" : "Attention"}
          hint={health.summary}
          icon={ShieldCheck}
          tone={health.ok ? "healthy" : "urgent"}
        />
        <StatTile
          label="Failures"
          value={health.failures}
          tone={health.failures > 0 ? "urgent" : "healthy"}
        />
        <StatTile
          label="Warnings"
          value={health.warnings}
          tone={health.warnings > 0 ? "warning" : "healthy"}
        />
        <StatTile
          label="Life mode"
          value={info.life_mode.ready ? "Ready" : "Not ready"}
          hint={info.life_mode.reason}
          icon={Cpu}
          tone={info.life_mode.ready ? "healthy" : "warning"}
        />
      </div>

      <section className="panel-active p-5">
        <SectionHeader title="Integrity checks" icon={Activity} hint={health.summary} />
        <div className="mt-4 flex flex-col gap-2">
          {health.checks.map((check, checkIndex) => (
            <div
              key={`${check.name}-${checkIndex}`}
              className="grid gap-2 rounded-lg border border-border bg-muted/25 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium">{titleCase(check.name)}</p>
                <p className="mt-1 text-xs text-muted-foreground">{check.detail}</p>
                {check.fix ? (
                  <p className="mt-1 text-xs text-warning">Fix: {check.fix}</p>
                ) : null}
              </div>
              <StatusBadge status={statusForCheck(check.level)} label={titleCase(check.level)} />
            </div>
          ))}
        </div>
      </section>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <section className="panel p-5">
          <SectionHeader title="Clock" icon={Clock} hint={info.clock.source} />
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <StatTile label="Verdict" value={titleCase(info.clock.verdict)} tone="teal" />
            <StatTile label="Drift" value={`${info.clock.drift_seconds}s`} />
            <StatTile
              label="Checked"
              value={formatDate(info.clock.checked_at)}
              className="sm:col-span-2"
            />
          </div>
          <div className="mt-4">
            <SectionHeader title="Timezone" />
            <KeyValues record={info.timezone} />
          </div>
        </section>

        <section className="panel p-5">
          <SectionHeader title="Storage & audit" icon={Database} />
          <div className="mt-3">
            <SectionHeader title="Database" />
            <KeyValues record={info.database} />
          </div>
          <div className="mt-4">
            <SectionHeader title="Audit chain" />
            <KeyValues record={info.audit} />
          </div>
        </section>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <section className="panel p-5">
          <SectionHeader title="Enforcement" icon={ShieldCheck} />
          <KeyValues record={info.enforcement} />
        </section>
        <section className="panel p-5">
          <SectionHeader title="Record counts" icon={Database} />
          <KeyValues record={info.counts} />
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-muted/25 px-3 py-2">
              <p className="label-eyebrow text-muted-foreground">Data root</p>
              <p className="mt-1 truncate text-sm">{info.data_root}</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/25 px-3 py-2">
              <p className="label-eyebrow text-muted-foreground">Source root</p>
              <p className="mt-1 truncate text-sm">{info.source_root}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
