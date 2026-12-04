import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, FileWarning, Folder, ListChecks, Scale, ShieldAlert } from "lucide-react";

import { api } from "@/api";
import { EmptyState } from "@/components/gary/EmptyState";
import { PageHeader } from "@/components/gary/PageHeader";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { StatTile } from "@/components/gary/StatTile";
import { StatusBadge } from "@/components/gary/StatusBadge";
import { TaskRowItem } from "@/components/gary/TaskRowItem";
import { formatDate, statusForConfidence, titleCase } from "@/lib/kernel-view";
import type { LegalResponse } from "@/types/gary";

export const Route = createFileRoute("/legal")({
  loader: () => api.legal(),
  head: () => ({
    meta: [
      { title: "Legal — Operations Command Center" },
      {
        name: "description",
        content:
          "Legal matters, court deadlines, evidence obligations and blocking dependencies tracked by Operations Command Center.",
      },
      { property: "og:title", content: "Legal — Operations Command Center" },
      {
        property: "og:description",
        content: "Matter-by-matter legal command view: deadlines, evidence gaps and open tasks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LegalPage,
});

function LegalPage() {
  const legal: LegalResponse = Route.useLoaderData();

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title="Legal"
        subtitle="Every matter is tracked separately. Matters are never merged."
        action={<StatusBadge status="active" label={`${legal.count} matters`} size="md" />}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTile label="Deadlines" value={legal.totals.deadlines} icon={CalendarClock} tone="violet" />
        <StatTile label="Open tasks" value={legal.totals.open_tasks} icon={ListChecks} />
        <StatTile label="Evidence held" value={legal.totals.evidence_held} tone="healthy" />
        <StatTile
          label="Evidence missing"
          value={legal.totals.evidence_missing}
          icon={FileWarning}
          tone={legal.totals.evidence_missing > 0 ? "warning" : "healthy"}
        />
        <StatTile
          label="Blocking gaps"
          value={legal.totals.evidence_blocking}
          icon={ShieldAlert}
          tone={legal.totals.evidence_blocking > 0 ? "urgent" : "healthy"}
        />
      </div>

      <p className="rounded-lg border border-border-strong bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
        {legal.never_merge_note}
      </p>

      <div className="flex flex-col gap-5">
        {legal.matters.length === 0 ? (
          <EmptyState icon={Scale} title="No legal matters open" tone="unknown" />
        ) : (
          legal.matters.map((matter) => (
            <section key={matter.id} className="panel-active p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center gap-2">
                    <Folder className="h-4 w-4 shrink-0 text-domain-legal" aria-hidden />
                    <h2 className="font-display text-lg font-bold">{matter.title}</h2>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {matter.key} · {titleCase(matter.type)}
                    {matter.jurisdiction ? ` · ${matter.jurisdiction}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status="active" label={titleCase(matter.status)} />
                  <StatusBadge
                    status={statusForConfidence(matter.case_number_confidence)}
                    label={
                      matter.case_number
                        ? `Case ${matter.case_number}`
                        : "Case number unknown"
                    }
                  />
                  {matter.never_merge ? (
                    <span className="rounded-full border border-blocked/35 bg-blocked/10 px-2.5 py-1 text-xs text-blocked">
                      Never merge
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 grid gap-4 xl:grid-cols-3">
                <div>
                  <SectionHeader title="Deadlines" icon={CalendarClock} />
                  <div className="mt-3 flex flex-col gap-2">
                    {matter.deadlines.length === 0 ? (
                      <EmptyState icon={CalendarClock} title="No deadlines recorded" tone="unknown" />
                    ) : (
                      matter.deadlines.map((deadline, index) => (
                        <div
                          key={deadline.id ?? index}
                          className="rounded-lg border border-border bg-muted/25 px-3 py-2"
                        >
                          <p className="text-sm font-medium">{deadline.title ?? "Untitled deadline"}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(deadline.due_date ?? null)}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div>
                  <SectionHeader title="Evidence" icon={FileWarning} />
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full border border-healthy/35 bg-healthy/10 px-2.5 py-1 text-healthy">
                      {matter.evidence.held} held
                    </span>
                    <span className="rounded-full border border-warning/35 bg-warning/10 px-2.5 py-1 text-warning">
                      {matter.evidence.missing} missing
                    </span>
                    <span className="rounded-full border border-blocked/35 bg-blocked/10 px-2.5 py-1 text-blocked">
                      {matter.evidence.blocking} blocking
                    </span>
                  </div>
                  <div className="mt-3 flex flex-col gap-2">
                    {matter.evidence.items.slice(0, 4).map((item) => (
                      <div key={item.id} className="rounded-lg border border-border bg-muted/25 px-3 py-2">
                        <p className="text-sm font-medium">{item.requirement}</p>
                        <p className="text-xs text-muted-foreground">
                          {titleCase(item.status)}
                          {item.due_on ? ` · due ${formatDate(item.due_on)}` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <SectionHeader title="Blocked by" icon={ShieldAlert} />
                  <div className="mt-3 flex flex-col gap-2">
                    {matter.blocked_by.length === 0 ? (
                      <EmptyState icon={ShieldAlert} title="Nothing blocking" tone="neutral" />
                    ) : (
                      matter.blocked_by.map((blocker) => (
                        <p
                          key={blocker}
                          className="rounded-lg border border-blocked/30 bg-blocked/10 px-3 py-2 text-xs text-blocked"
                        >
                          {blocker}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {matter.tasks.length > 0 ? (
                <div className="mt-5">
                  <SectionHeader title="Open tasks" icon={ListChecks} />
                  <div className="mt-3 grid gap-3 xl:grid-cols-2">
                    {matter.tasks.map((task) => (
                      <TaskRowItem key={task.id} task={task} />
                    ))}
                  </div>
                </div>
              ) : null}
            </section>
          ))
        )}
      </div>
    </div>
  );
}
