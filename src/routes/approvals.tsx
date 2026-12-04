import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ShieldAlert, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/api";
import { EmptyState } from "@/components/gary/EmptyState";
import { PageHeader } from "@/components/gary/PageHeader";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { StatTile } from "@/components/gary/StatTile";
import type { ApprovalRow, ApprovalsResponse } from "@/types/gary";

export const Route = createFileRoute("/approvals")({
  loader: () => api.approvals(),
  head: () => ({
    meta: [
      { title: "Approvals — Operations Command Center" },
      {
        name: "description",
        content:
          "Yellow-queue and red-gate approvals awaiting the operator’s decision before Operations Command Center may act.",
      },
      { property: "og:title", content: "Approvals — Operations Command Center" },
      {
        property: "og:description",
        content: "Review, approve or reject queued actions before the kernel executes them.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApprovalsPage,
});

function label(row: ApprovalRow, index: number): string {
  const value = (row['title'] ?? row['action'] ?? row['summary']) as string | undefined;
  return value ?? `Approval #${row.id ?? index + 1}`;
}

function ApprovalsPage() {
  const data: ApprovalsResponse = Route.useLoaderData();
  const [decided, setDecided] = useState<Record<string, string>>({});

  const decide = async (row: ApprovalRow, index: number, decision: string) => {
    const id = row.id ?? index;
    const result = await api.decideApprovals([id], decision);
    setDecided((prev) => ({ ...prev, [String(id)]: decision }));
    toast.success(result.detail);
  };

  const renderQueue = (rows: ApprovalRow[], tone: "yellow" | "red") =>
    rows.length === 0 ? (
      <EmptyState
        icon={tone === "red" ? ShieldAlert : ShieldCheck}
        title={tone === "red" ? "No red-gate actions pending" : "Yellow queue is clear"}
        description="Operations Command Center has nothing waiting on your decision in this lane."
      />
    ) : (
      <div className="flex flex-col gap-3">
        {rows.map((row, index) => {
          const id = String(row.id ?? index);
          const state = decided[id];
          return (
            <article key={id} className="rounded-lg border border-border bg-muted/25 p-4">
              <p className="text-sm font-semibold">{label(row, index)}</p>
              {typeof row['reason'] === "string" ? (
                <p className="mt-1 text-xs text-muted-foreground">{row['reason']}</p>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                {state ? (
                  <span className="rounded-full border border-healthy/35 bg-healthy/10 px-3 py-1.5 text-xs text-healthy">
                    Recorded: {state}
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => decide(row, index, "approved")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-healthy/40 bg-healthy/10 px-3 py-1.5 text-xs font-medium text-healthy transition-colors hover:bg-healthy/20"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => decide(row, index, "rejected")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-blocked/40 bg-blocked/10 px-3 py-1.5 text-xs font-medium text-blocked transition-colors hover:bg-blocked/20"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden />
                      Reject
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    );

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title="Approvals"
        subtitle="Nothing in these lanes executes until you decide."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <StatTile
          label="Yellow queue"
          value={data.yellow_count}
          hint={data.note}
          icon={ShieldCheck}
          tone={data.yellow_count > 0 ? "warning" : "healthy"}
        />
        <StatTile
          label="Red gates"
          value={data.red_count}
          hint={data.red_note}
          icon={ShieldAlert}
          tone={data.red_count > 0 ? "urgent" : "healthy"}
        />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        <section className="panel p-5">
          <SectionHeader title="Yellow queue" icon={ShieldCheck} hint="Reversible actions" />
          <div className="mt-4">{renderQueue(data.yellow, "yellow")}</div>
        </section>
        <section className="panel-active p-5">
          <SectionHeader title="Red gates" icon={ShieldAlert} hint="Irreversible — explicit consent" />
          <div className="mt-4">{renderQueue(data.red_pending, "red")}</div>
        </section>
      </div>
    </div>
  );
}
