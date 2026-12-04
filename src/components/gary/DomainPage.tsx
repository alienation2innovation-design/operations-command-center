import { CalendarClock, FileText, Folder, ListChecks } from "lucide-react";

import { PageHeader } from "@/components/gary/PageHeader";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { StatTile } from "@/components/gary/StatTile";
import { StatusBadge } from "@/components/gary/StatusBadge";
import { TaskRowItem } from "@/components/gary/TaskRowItem";
import { EmptyState } from "@/components/gary/EmptyState";
import { formatDate, statusForConfidence, titleCase } from "@/lib/kernel-view";
import type { DomainResponse } from "@/types/gary";

interface DomainPageProps {
  label: string;
  subtitle: string;
  data: DomainResponse;
}

export function DomainPage({ label, subtitle, data }: DomainPageProps) {
  const openTasks = data.tasks.filter((t) => !t.status?.toLowerCase().includes("done"));

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title={label}
        subtitle={subtitle}
        action={
          <StatusBadge
            status={data.configured ? "healthy" : "unknown"}
            label={data.configured ? "Domain configured" : "Not configured"}
            size="md"
          />
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTile label="Matters" value={data.matters.length} icon={Folder} tone="violet" />
        <StatTile label="Open tasks" value={openTasks.length} icon={ListChecks} />
        <StatTile label="Documents" value={data.documents.length} icon={FileText} tone="teal" />
        <StatTile label="Facts held" value={data.facts_count} />
        <StatTile
          label="Evidence missing"
          value={data.evidence_missing}
          icon={CalendarClock}
          tone={data.evidence_missing > 0 ? "warning" : "healthy"}
        />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section className="panel p-5">
          <SectionHeader title="Tasks" icon={ListChecks} hint="Owned by this domain" />
          <div className="mt-4 flex flex-col gap-3">
            {data.tasks.length === 0 ? (
              <EmptyState icon={ListChecks} title="No tasks in this domain" tone="unknown" />
            ) : (
              data.tasks.map((task) => <TaskRowItem key={task.id} task={task} />)
            )}
          </div>
        </section>

        <div className="flex flex-col gap-5">
          <section className="panel p-5">
            <SectionHeader title="Matters" icon={Folder} />
            <div className="mt-4 flex flex-col gap-3">
              {data.matters.length === 0 ? (
                <EmptyState icon={Folder} title="No matters opened" tone="unknown" />
              ) : (
                data.matters.map((matter) => (
                  <div key={matter.id} className="rounded-lg border border-border bg-muted/25 p-4">
                    <p className="text-sm font-semibold">{matter.title}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <StatusBadge status="active" label={titleCase(matter.status)} />
                      <span className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-xs text-muted-foreground">
                        {matter.key}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="panel p-5">
            <SectionHeader title="Timeline" icon={CalendarClock} />
            <div className="mt-4 flex flex-col gap-3">
              {data.events.length === 0 ? (
                <EmptyState icon={CalendarClock} title="No recorded events" tone="unknown" />
              ) : (
                data.events.map((event) => (
                  <div key={event.id} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-glow" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{event.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(event.occurred_on)} · {titleCase(event.type)}
                      </p>
                      <StatusBadge
                        className="mt-2"
                        status={statusForConfidence(event.confidence)}
                        label={`${titleCase(event.confidence)} confidence`}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      <section className="panel p-5">
        <SectionHeader title="Documents" icon={FileText} hint="Indexed in this domain" />
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {data.documents.length === 0 ? (
            <EmptyState icon={FileText} title="No documents indexed" tone="unknown" />
          ) : (
            data.documents.map((doc) => (
              <div key={doc.doc_uid} className="rounded-lg border border-border bg-muted/25 p-4">
                <p className="truncate text-sm font-semibold">{doc.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {titleCase(doc.document_type)} · {doc.page_count} pages ·{" "}
                  {formatDate(doc.document_date)}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
