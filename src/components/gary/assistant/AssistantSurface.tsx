import { useEffect, useState } from "react";
import { AlarmClock, Ban, Radar, Sparkles } from "lucide-react";

import { CommandBar } from "@/components/gary/assistant/CommandBar";
import { ConversationStream } from "@/components/gary/assistant/ConversationStream";
import { GaryMark } from "@/components/gary/assistant/GaryMark";
import { QuickActionRow } from "@/components/gary/assistant/QuickActionRow";
import { useAssistant } from "@/lib/assistant/store";
import { openCommandPalette } from "@/lib/command-bus";
import { titleCase } from "@/lib/kernel-view";
import type { TodayResponse } from "@/types/gary";

function greetingFor(hour: number) {
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** Primary interaction layer on the Command Center. */
export function AssistantSurface({ today }: { today: TodayResponse }) {
  const assistant = useAssistant();
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    setGreeting(greetingFor(new Date().getHours()));
  }, []);

  const blockers = today.blocked.length + today.graph_blockers.length;
  const nextDeadline = today.deadlines[0];

  const intel = [
    {
      icon: Radar,
      label: "Priority",
      value: `${today.current_priority.label} · ${titleCase(today.current_priority.domain)}`,
    },
    {
      icon: AlarmClock,
      label: "Next deadline",
      value: nextDeadline
        ? `${nextDeadline.title ?? "Untitled"} · ${nextDeadline.due_date ?? "date unknown"}`
        : "None in window",
    },
    {
      icon: Ban,
      label: "Blockers",
      value: blockers === 0 ? "Nothing blocking" : `${blockers} open`,
    },
  ];

  return (
    <section className="panel-active relative overflow-hidden p-5 sm:p-6" aria-label="Operations Command Center assistant">
      <span
        className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-core)" }}
        aria-hidden
      />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <GaryMark state={assistant.state} size={46} />
          <div className="min-w-0">
            <h2 className="font-display text-xl leading-tight font-semibold sm:text-2xl">
              {greeting}, operator
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {today.mission_interrupt ?? today.why_this_is_first}
            </p>
          </div>
        </div>
        <GaryMark state={assistant.state} size={18} showLabel />
      </div>

      <dl className="relative mt-4 grid gap-2 sm:grid-cols-3">
        {intel.map((item) => (
          <div key={item.label} className="rounded-lg border border-border bg-background/35 px-3 py-2.5">
            <dt className="label-eyebrow inline-flex items-center gap-1.5 text-[0.55rem]">
              <item.icon className="h-3 w-3 text-primary-glow" aria-hidden />
              {item.label}
            </dt>
            <dd className="mt-1 truncate text-sm text-foreground/90">{item.value}</dd>
          </div>
        ))}
      </dl>

      {assistant.messages.length > 0 ? (
        <div className="relative mt-5 max-h-[46vh] overflow-y-auto pr-1">
          <ConversationStream
            messages={assistant.messages}
            onAction={(action, card) => assistant.runAction(action.id, card.kind)}
            onFollowUp={assistant.send}
          />
        </div>
      ) : null}

      <CommandBar
        className="relative mt-5"
        onSend={assistant.send}
        onAttach={assistant.simulateIngest}
        onShortcut={openCommandPalette}
        busy={assistant.state === "working"}
        placeholder="Ask Operations Command Center anything — it answers only from your records."
      />

      <div className="relative mt-3 flex items-center gap-2">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary-glow" aria-hidden />
        <QuickActionRow onSelect={assistant.send} />
      </div>
    </section>
  );
}
