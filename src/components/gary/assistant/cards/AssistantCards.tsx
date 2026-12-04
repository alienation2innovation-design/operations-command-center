import {
  AlarmClock,
  Ban,
  FileText,
  Folder,
  ListChecks,
  ScanLine,
  ShieldAlert,
  Sparkles,
  Quote,
} from "lucide-react";

import { CardShell, KeyValue, Recommendation } from "@/components/gary/assistant/cards/CardShell";
import {
  ProvenanceBadge,
  ProvenanceTrail,
} from "@/components/gary/assistant/ProvenanceBadge";
import { WorkingSteps } from "@/components/gary/assistant/WorkingSteps";
import { StatusBadge } from "@/components/gary/StatusBadge";
import { cn } from "@/lib/utils";
import type {
  ActionCardData,
  AssistantCard,
  BlockerCardData,
  CardAction,
  ConfirmationCardData,
  DeadlineCardData,
  DocumentCardData,
  FactCardData,
  IngestCardData,
  MatterCardData,
  TaskCardData,
} from "@/types/assistant";

type Handler = (action: CardAction, card: AssistantCard) => void;

function useHandler(card: AssistantCard, onAction?: Handler) {
  return (action: CardAction) => onAction?.(action, card);
}

export function AssistantMatterCard({
  data,
  onAction,
}: {
  data: MatterCardData;
  onAction?: Handler | undefined;
}) {
  return (
    <CardShell
      icon={Folder}
      eyebrow="Matter"
      title={data.matterKey}
      badge={<StatusBadge status="active" label={data.status} />}
      actions={data.actions}
      onAction={useHandler(data, onAction)}
      tone="elevated"
    >
      <p className="text-sm text-muted-foreground">{data.title}</p>
      <ul className="mt-3 divide-y divide-border/70 rounded-lg border border-border bg-background/30">
        {data.fields.map((field) => (
          <li key={field.label} className="flex items-center justify-between gap-3 px-3 py-2">
            <span className="min-w-0 truncate text-xs text-foreground/85">
              {field.label}
              {field.value ? (
                <span className="ml-2 text-muted-foreground">{field.value}</span>
              ) : null}
            </span>
            <ProvenanceBadge level={field.level === "unknown" ? "unknown" : field.level} />
          </li>
        ))}
      </ul>
      <Recommendation text={data.recommendedNextAction} />
    </CardShell>
  );
}

export function AssistantTaskCard({ data, onAction }: { data: TaskCardData; onAction?: Handler | undefined }) {
  return (
    <CardShell
      icon={ListChecks}
      eyebrow="Task"
      title={data.title}
      badge={<StatusBadge status="active" label={data.status} />}
      actions={data.actions}
      onAction={useHandler(data, onAction)}
    >
      <div className="space-y-1.5">
        <KeyValue label="Priority" value={data.priority} />
        <KeyValue label="Why it matters" value={data.whyItMatters} />
        <KeyValue
          label="Blocking"
          value={
            data.blockingDependency ?? <span className="text-healthy">Nothing blocking</span>
          }
        />
      </div>
      <Recommendation text={data.recommendedNextAction} />
    </CardShell>
  );
}

export function AssistantDocumentCard({
  data,
  onAction,
}: {
  data: DocumentCardData;
  onAction?: Handler | undefined;
}) {
  return (
    <CardShell
      icon={FileText}
      eyebrow="Document"
      title={data.title}
      badge={<ProvenanceBadge level={data.verification} />}
      actions={data.actions}
      onAction={useHandler(data, onAction)}
    >
      <div className="space-y-1.5">
        <KeyValue label="Type" value={data.docType} />
        <KeyValue label="Matter" value={data.matter ?? "Unassigned"} />
        <KeyValue label="Captured" value={data.capturedAt ?? "Unknown"} />
      </div>
    </CardShell>
  );
}

export function AssistantFactCard({ data, onAction }: { data: FactCardData; onAction?: Handler | undefined }) {
  const handler = useHandler(data, onAction);
  return (
    <CardShell
      icon={Quote}
      eyebrow="Fact"
      title={data.label}
      badge={<ProvenanceBadge level={data.provenance.level} />}
      actions={data.actions}
      onAction={handler}
    >
      <p className="font-display text-lg font-semibold">{data.value}</p>
      <div className="mt-3">
        <ProvenanceTrail
          provenance={data.provenance}
          onOpenOriginal={() =>
            handler({ id: "open-source", label: "Open source", intent: "primary" })
          }
        />
      </div>
    </CardShell>
  );
}

const riskTone: Record<DeadlineCardData["risk"], string> = {
  high: "text-urgent",
  medium: "text-warning",
  low: "text-healthy",
  unknown: "text-muted-foreground",
};

export function AssistantDeadlineCard({
  data,
  onAction,
}: {
  data: DeadlineCardData;
  onAction?: Handler | undefined;
}) {
  return (
    <CardShell
      icon={AlarmClock}
      eyebrow="Deadline"
      title={data.title}
      badge={
        <span className={cn("font-display text-sm font-bold uppercase", riskTone[data.risk])}>
          {data.risk} risk
        </span>
      }
      actions={data.actions}
      onAction={useHandler(data, onAction)}
    >
      <div className="space-y-1.5">
        <KeyValue label="Matter" value={data.matter ?? "Unassigned"} />
        <KeyValue label="Date" value={data.date} />
        <KeyValue
          label="Days remaining"
          value={data.daysRemaining == null ? "Unknown" : `${data.daysRemaining} days`}
        />
      </div>
      <Recommendation text={data.requiredNextAction} />
    </CardShell>
  );
}

export function AssistantBlockerCard({
  data,
  onAction,
}: {
  data: BlockerCardData;
  onAction?: Handler | undefined;
}) {
  return (
    <CardShell
      icon={Ban}
      eyebrow="Blocker"
      title={data.blockedItem}
      badge={<ProvenanceBadge level="blocked" />}
      actions={data.actions}
      onAction={useHandler(data, onAction)}
    >
      <p className="text-sm text-muted-foreground">{data.why}</p>
      <div className="mt-3">
        <p className="label-eyebrow text-[0.55rem]">Evidence needed</p>
        <ul className="mt-1.5 flex flex-wrap gap-1.5">
          {data.evidenceNeeded.map((item) => (
            <li
              key={item}
              className="rounded-full border border-dashed border-border-strong px-2.5 py-1 text-xs text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <Recommendation text={data.recommendedResolution} />
    </CardShell>
  );
}

export function AssistantActionCard({
  data,
  onAction,
}: {
  data: ActionCardData;
  onAction?: Handler | undefined;
}) {
  return (
    <CardShell
      icon={Sparkles}
      eyebrow="Operations Command Center proposes"
      title={data.title}
      actions={data.actions}
      onAction={useHandler(data, onAction)}
      tone="elevated"
    >
      <div className="space-y-1.5">
        <KeyValue label="Why" value={data.why} />
        <KeyValue label="Expected result" value={data.expectedResult} />
      </div>
    </CardShell>
  );
}

export function AssistantConfirmationCard({
  data,
  onAction,
}: {
  data: ConfirmationCardData;
  onAction?: Handler | undefined;
}) {
  return (
    <CardShell
      icon={ShieldAlert}
      eyebrow="Confirmation required"
      title={data.headline}
      actions={data.actions}
      onAction={useHandler(data, onAction)}
      tone="critical"
    >
      <p className="text-sm text-foreground/90">{data.summary}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-background/40 p-3">
          <p className="label-eyebrow text-[0.55rem]">Current</p>
          <p className="mt-1 text-sm">{data.current}</p>
        </div>
        <div className="rounded-lg border border-warning/40 bg-warning/[0.07] p-3">
          <p className="label-eyebrow text-[0.55rem] text-warning">Proposed</p>
          <p className="mt-1 text-sm">{data.proposed}</p>
        </div>
      </div>
      <div className="mt-3">
        <ProvenanceTrail provenance={data.source} />
      </div>
    </CardShell>
  );
}

export function AssistantIngestCard({
  data,
  onAction,
}: {
  data: IngestCardData;
  onAction?: Handler | undefined;
}) {
  return (
    <CardShell
      icon={ScanLine}
      eyebrow="Demo document event simulated"
      title={data.filename}
      actions={data.actions}
      onAction={useHandler(data, onAction)}
      tone={data.reviewRequired ? "critical" : "standard"}
    >
      <WorkingSteps steps={data.steps} />
      {data.reviewRequired ? (
        <div className="mt-3 rounded-lg border border-warning/40 bg-warning/[0.07] px-3 py-2.5">
          <p className="label-eyebrow text-[0.55rem] text-warning">Review needed</p>
          <p className="mt-1 text-sm text-foreground/90">
            {data.reviewNote ?? "Potential high-stakes facts detected."}
          </p>
        </div>
      ) : null}
    </CardShell>
  );
}

/** Single entry point: renders whatever card the adapter produced. */
export function AssistantCardRenderer({
  card,
  onAction,
}: {
  card: AssistantCard;
  onAction?: Handler | undefined;
}) {
  switch (card.kind) {
    case "matter":
      return <AssistantMatterCard data={card} onAction={onAction} />;
    case "task":
      return <AssistantTaskCard data={card} onAction={onAction} />;
    case "document":
      return <AssistantDocumentCard data={card} onAction={onAction} />;
    case "fact":
      return <AssistantFactCard data={card} onAction={onAction} />;
    case "deadline":
      return <AssistantDeadlineCard data={card} onAction={onAction} />;
    case "blocker":
      return <AssistantBlockerCard data={card} onAction={onAction} />;
    case "action":
      return <AssistantActionCard data={card} onAction={onAction} />;
    case "confirmation":
      return <AssistantConfirmationCard data={card} onAction={onAction} />;
    case "ingest":
      return <AssistantIngestCard data={card} onAction={onAction} />;
    default:
      return null;
  }
}
