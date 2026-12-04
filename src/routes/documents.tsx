import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileSearch, FileStack, FileText, Inbox, Tags } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/api";
import { EmptyState } from "@/components/gary/EmptyState";
import { PageHeader } from "@/components/gary/PageHeader";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { StatTile } from "@/components/gary/StatTile";
import { StatusBadge } from "@/components/gary/StatusBadge";
import { formatDate, statusForConfidence, titleCase } from "@/lib/kernel-view";
import { cn } from "@/lib/utils";
import type { DocumentRow, DocumentStats, FindDocumentsResponse } from "@/types/gary";

export const Route = createFileRoute("/documents")({
  loader: async () => ({
    stats: await api.docStats(),
    recent: await api.recentDocs(8),
    review: await api.reviewQueue(),
    initial: await api.findDocs(""),
  }),
  head: () => ({
    meta: [
      { title: "Documents — Operations Command Center" },
      {
        name: "description",
        content:
          "Search the Operations Command Center document index: captures, classifications, review queue and page-level provenance.",
      },
      { property: "og:title", content: "Documents — Operations Command Center" },
      {
        property: "og:description",
        content: "Indexed evidence, review queue and semantic document search.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DocumentsPage,
});

function DocumentCard({
  doc,
  onOpen,
  active,
}: {
  doc: DocumentRow;
  onOpen: (doc: DocumentRow) => void;
  active: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(doc)}
      className={cn(
        "w-full rounded-lg border bg-muted/25 p-4 text-left transition-colors",
        active ? "border-primary/50 bg-primary/10" : "border-border hover:border-border-strong",
      )}
    >
      <p className="truncate text-sm font-semibold">{doc.title}</p>
      <p className="mt-1 text-xs text-muted-foreground">
        {titleCase(doc.document_type)} · {doc.page_count} pages · {formatDate(doc.document_date)}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StatusBadge status={statusForConfidence(doc.date_confidence)} label={titleCase(doc.status)} />
        <span className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-xs text-muted-foreground">
          {titleCase(doc.domain)}
        </span>
      </div>
    </button>
  );
}

function DocumentsPage() {
  const data = Route.useLoaderData() as {
    stats: DocumentStats;
    recent: DocumentRow[];
    review: DocumentRow[];
    initial: FindDocumentsResponse;
  };

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<FindDocumentsResponse>(data.initial);
  const [selected, setSelected] = useState<DocumentRow | null>(data.recent[0] ?? null);

  const search = async (value: string) => {
    setQuery(value);
    setResults(await api.findDocs(value));
  };

  const open = async (doc: DocumentRow) => {
    setSelected(doc);
    const result = await api.openDoc(doc.doc_uid);
    toast.success(result.detail);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title="Documents"
        subtitle="Fictional document records for the demonstration; no source files are stored."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTile label="Indexed" value={data.stats.total} icon={FileStack} tone="violet" />
        <StatTile label="Filed" value={data.stats.filed} tone="healthy" />
        <StatTile
          label="Needs review"
          value={data.stats.needs_review}
          icon={Inbox}
          tone={data.stats.needs_review > 0 ? "warning" : "healthy"}
        />
        <StatTile label="Captures" value={data.stats.captures} />
        <StatTile label="Aliases" value={data.stats.aliases} icon={Tags} tone="teal" />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className="panel p-5">
          <SectionHeader title="Search index" icon={FileSearch} hint="Semantic document lookup" />
          <input
            value={query}
            onChange={(event) => search(event.target.value)}
            placeholder="Search documents by title, alias or reference…"
            className="mt-4 w-full rounded-lg border border-border-strong bg-muted/30 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            {results.count} result{results.count === 1 ? "" : "s"} · {results.explanation}
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {results.results.length === 0 ? (
              <EmptyState icon={FileSearch} title="No documents match" tone="unknown" />
            ) : (
              results.results.map((doc) => (
                <DocumentCard
                  key={doc.doc_uid}
                  doc={doc}
                  onOpen={open}
                  active={selected?.doc_uid === doc.doc_uid}
                />
              ))
            )}
          </div>

          <div className="mt-6">
            <SectionHeader title="Review queue" icon={Inbox} hint="Unclassified or low confidence" />
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {data.review.length === 0 ? (
                <EmptyState icon={Inbox} title="Review queue empty" />
              ) : (
                data.review.map((doc) => (
                  <DocumentCard
                    key={doc.doc_uid}
                    doc={doc}
                    onOpen={open}
                    active={selected?.doc_uid === doc.doc_uid}
                  />
                ))
              )}
            </div>
          </div>
        </section>

        <section className="panel-active p-5">
          <SectionHeader title="Document detail" icon={FileText} />
          {selected ? (
            <div className="mt-4 flex flex-col gap-4">
              <div>
                <h2 className="font-display text-lg font-bold">{selected.title}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{selected.doc_uid}</p>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-xs">
                {[
                  ["Domain", titleCase(selected.domain)],
                  ["Type", titleCase(selected.document_type)],
                  ["Source", selected.issuing_source ?? "Unknown"],
                  ["Dated", formatDate(selected.document_date)],
                  ["Classification", titleCase(selected.classification)],
                  ["Authority", titleCase(selected.authority)],
                  ["Trust", titleCase(selected.source_trust)],
                  ["Matter", selected.matter ?? "Unassigned"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-border bg-muted/25 px-3 py-2">
                    <dt className="label-eyebrow text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-sm">{value}</dd>
                  </div>
                ))}
              </dl>

              {selected.aliases.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selected.aliases.map((alias, aliasIndex) => (
                    <span
                      key={`${alias}-${aliasIndex}`}
                      className="rounded-full border border-teal/35 bg-teal/10 px-2.5 py-1 text-xs text-teal"
                    >
                      {alias}
                    </span>
                  ))}
                </div>
              ) : null}

              <div>
                <SectionHeader title="Pages" icon={FileStack} />
                <div className="mt-3 flex flex-col gap-2">
                  {selected.pages.map((page) => (
                    <div
                      key={page.page_no}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/25 px-3 py-2 text-xs"
                    >
                      <span className="truncate">
                        p{page.page_no} · {page.original_name}
                      </span>
                      <span className="shrink-0 text-muted-foreground">
                        {titleCase(page.quality)} · {page.sha256_short}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <EmptyState icon={FileText} title="Select a document" tone="unknown" />
          )}
        </section>
      </div>
    </div>
  );
}
