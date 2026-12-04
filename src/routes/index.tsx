import { createFileRoute } from "@tanstack/react-router";
import { Cpu, Network } from "lucide-react";

import { api } from "@/api";
import { AssistantSurface } from "@/components/gary/assistant/AssistantSurface";
import { ActionQueue } from "@/components/gary/ActionQueue";
import { AiActivityModule } from "@/components/gary/AiActivityModule";
import { AiTaskQueue } from "@/components/gary/AiTaskQueue";
import { DeadlineTimeline } from "@/components/gary/DeadlineTimeline";
import { DependencyList } from "@/components/gary/DependencyList";
import { EventStream } from "@/components/gary/EventStream";
import { EvidencePanel } from "@/components/gary/EvidencePanel";
import { ExecutionStrip } from "@/components/gary/ExecutionStrip";
import { GaryCore } from "@/components/gary/GaryCore";
import { IntelligenceMap } from "@/components/gary/IntelligenceMap";
import { KnowledgeHealthPanel } from "@/components/gary/KnowledgeHealthPanel";
import { MattersPanel } from "@/components/gary/MattersPanel";
import { FlowConnector, MissionFlow } from "@/components/gary/MissionFlow";
import { PageHeader } from "@/components/gary/PageHeader";
import { PriorityCard } from "@/components/gary/PriorityCard";
import { QuickActions } from "@/components/gary/QuickActions";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { SystemHealthItem } from "@/components/gary/SystemHealthItem";
import { SystemPulse } from "@/components/gary/SystemPulse";
import { TaskCard } from "@/components/gary/TaskCard";
import { openCommandPalette } from "@/lib/command-bus";
import {
  toAiActivity,
  toAiContext,
  toAiQueue,
  toDeadlines,
  toDependencies,
  toEventStream,
  toEvidenceStats,
  toExecutionState,
  toGraph,
  toKnowledgeState,
  toKnowledgeWarnings,
  toMatters,
  toOneTask,
  toPriority,
  toPulse,
  toSystemHealth,
  toTaskSummaries,
} from "@/lib/today-view";

export const Route = createFileRoute("/")({
  loader: () => api.today(),
  head: () => ({
    meta: [
      { title: "Command Center — Operations Command Center" },
      {
        name: "description",
        content:
          "Live mission priority, the one task, execution state, evidence status, dependencies and system health for Operations Command Center.",
      },
      { property: "og:title", content: "Command Center — Operations Command Center" },
      {
        property: "og:description",
        content: "A living AI command center: priorities, blockers, evidence and system health.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommandCenter,
});


function CommandCenter() {
  const today = Route.useLoaderData();

  const priority = toPriority(today);
  const aiContext = toAiContext(today);
  const knowledge = toKnowledgeState(today);
  const graph = toGraph(today);
  const systemHealth = toSystemHealth(today);

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title="Command Center"
        subtitle="Your current priorities, responsibilities, blockers, and AI activity."
      />

      <SystemPulse items={toPulse(today)} />

      <AssistantSurface today={today} />

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <MissionFlow>
          <PriorityCard priority={priority} rank={today.current_priority.rank} />
          <FlowConnector label="Action" />
          <TaskCard task={toOneTask(today)} />
        </MissionFlow>

        <div className="flex flex-col gap-5">
          <GaryCore
            domain={aiContext.domain}
            brainOnline={aiContext.brainLoaded}
            claudeAvailable={aiContext.pendingTasks > 0}
          />
          <AiActivityModule activity={toAiActivity(today)} context={aiContext} />
          <QuickActions onAsk={openCommandPalette} />
          <ExecutionStrip state={toExecutionState(today)} />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <DeadlineTimeline deadlines={toDeadlines(today)} />
        <ActionQueue items={toTaskSummaries(today.gary_required)} />
        <AiTaskQueue items={toAiQueue(today.claude_can_handle)} />
        <MattersPanel matters={toMatters(today)} />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section className="panel p-5">
          <SectionHeader
            title="Blockers & Dependencies"
            icon={Network}
            hint="What must clear before goals move"
          />
          <div className="mt-4">
            <IntelligenceMap nodes={graph.nodes} edges={graph.edges} />
          </div>
          <div className="mt-4">
            <DependencyList dependencies={toDependencies(today)} />
          </div>
        </section>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1">
          <EvidencePanel stats={toEvidenceStats(today)} />
          <KnowledgeHealthPanel
            items={toKnowledgeWarnings(today)}
            state={knowledge.state}
            reason={knowledge.reason}
          />
        </div>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <EventStream events={toEventStream(today)} />
        <section className="panel p-5">
          <SectionHeader title="System Health" icon={Cpu} />
          <div className="mt-2">
            {systemHealth.map((entry) => (
              <SystemHealthItem key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

