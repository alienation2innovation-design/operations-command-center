import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CornerDownLeft, MessageSquare, Sparkles, Terminal } from "lucide-react";

import { api } from "@/api";
import { PageHeader } from "@/components/gary/PageHeader";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { StatusBadge } from "@/components/gary/StatusBadge";
import { formatDate, titleCase } from "@/lib/kernel-view";
import { cn } from "@/lib/utils";
import type { TodayResponse } from "@/types/gary";

export const Route = createFileRoute("/chat")({
  loader: () => api.today(),
  head: () => ({
    meta: [
      { title: "Ask Operations Command Center — Chat Console" },
      {
        name: "description",
        content:
          "Query the Operations Command Center kernel in plain language and get answers grounded in stored facts, entities and events.",
      },
      { property: "og:title", content: "Ask Operations Command Center — Chat Console" },
      {
        property: "og:description",
        content: "A grounded console over the personal brain: facts, entities and events only.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

interface Turn {
  id: string;
  role: "gary" | "os";
  text: string;
  citations?: string[];
}

const suggestions = [
  "What is my current priority?",
  "What is blocked right now?",
  "Show medical facts",
  "What changed recently?",
];

function ChatPage() {
  const today: TodayResponse = Route.useLoaderData();
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([
    {
      id: "boot",
      role: "os",
      text: `Kernel online. Current priority is "${today.current_priority.label}" (${titleCase(
        today.current_priority.domain,
      )}). Ask me anything held in the personal brain — I answer only from stored records.`,
    },
  ]);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [turns, thinking]);

  const answer = async (question: string) => {
    const q = question.trim();
    if (!q) return;
    setInput("");
    setTurns((prev) => [...prev, { id: `${Date.now()}-q`, role: "gary", text: q }]);
    setThinking(true);

    const lower = q.toLowerCase();
    let text: string;
    let citations: string[] = [];

    if (lower.includes("priority") || lower.includes("first")) {
      text = `${today.current_priority.label}. ${today.why_this_is_first}${
        today.one_task ? ` The one task is: ${today.one_task.title}.` : ""
      }`;
      citations = ["get_today · current_priority"];
    } else if (lower.includes("block")) {
      text =
        today.blocked.length === 0
          ? "Nothing is blocked in the current view."
          : today.blocked
              .map((t) => `${t.title} — ${t.blocked_reason ?? "reason not recorded"}`)
              .join("\n");
      citations = ["get_today · blocked"];
    } else if (lower.includes("chang")) {
      const c = today.recent_changes as unknown as Record<string, unknown>;
      text = today.recent_changes_quiet
        ? "The change window is quiet — no material updates recorded."
        : Object.entries(c)
            .map(([key, value]) => `${titleCase(key)}: ${String(value)}`)
            .join("\n");
      citations = ["get_today · recent_changes"];
    } else if (lower.includes("deadline")) {
      text =
        today.deadlines.length === 0
          ? "No deadlines are currently in the window."
          : today.deadlines
              .map((d) => `${d.title ?? "Untitled"} — ${formatDate(d.due_date ?? null)}`)
              .join("\n");
      citations = ["get_today · deadlines"];
    } else {
      const result = await api.searchBrain(q);
      const lines: string[] = [];
      result.facts.slice(0, 4).forEach((fact) => {
        lines.push(`${fact.entity_name} · ${titleCase(fact.predicate)}: ${fact.value}`);
        citations.push(`fact #${fact.id} (${fact.authority})`);
      });
      result.entities.slice(0, 3).forEach((entity) => {
        lines.push(`Entity: ${entity.name} (${titleCase(entity.type)})`);
        citations.push(`entity #${entity.id}`);
      });
      result.events.slice(0, 3).forEach((event) => {
        lines.push(`Event: ${event.title} — ${formatDate(event.occurred_on)}`);
        citations.push(`event #${event.id}`);
      });
      text =
        lines.length > 0
          ? lines.join("\n")
          : "Nothing in the personal brain matches that. I will not speculate — capture a document or record a fact and ask again.";
    }

    setThinking(false);
    setTurns((prev) => [...prev, { id: `${Date.now()}-a`, role: "os", text, citations }]);
    inputRef.current?.focus();
  };

  return (
    <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-5">
      <PageHeader
        title="Ask Operations Command Center"
        subtitle="Grounded answers only — every response cites the kernel record it came from."
      />

      <section className="panel-active flex min-h-[60vh] flex-col p-5">
        <SectionHeader
          title="Console"
          icon={Terminal}
          hint="Read-only queries"
          action={
            <StatusBadge
              status={thinking ? "active" : "healthy"}
              label={thinking ? "Thinking" : "Ready"}
            />
          }
        />

        <div className="mt-4 flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
          {turns.map((turn) => (
            <div
              key={turn.id}
              className={cn(
                "max-w-[85%] rounded-lg border px-4 py-3 text-sm whitespace-pre-line",
                turn.role === "gary"
                  ? "self-end border-primary/40 bg-primary/12"
                  : "self-start border-border bg-muted/25",
              )}
            >
              <span className="label-eyebrow text-muted-foreground">
                {turn.role === "gary" ? "Operator" : "Operations Command Center"}
              </span>
              <p className="mt-1.5 text-foreground/90">{turn.text}</p>
              {turn.citations && turn.citations.length > 0 ? (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {turn.citations.map((citation) => (
                    <span
                      key={citation}
                      className="rounded-full border border-teal/30 bg-teal/10 px-2 py-0.5 text-[11px] text-teal"
                    >
                      {citation}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          {thinking ? (
            <div className="self-start rounded-lg border border-border bg-muted/25 px-4 py-3 text-sm text-muted-foreground">
              <span className="animate-pulse">Reading the personal brain…</span>
            </div>
          ) : null}
          <div ref={endRef} />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => answer(suggestion)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/25 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary-glow"
            >
              <Sparkles className="h-3 w-3" aria-hidden />
              {suggestion}
            </button>
          ))}
        </div>

        <form
          className="mt-3 flex items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            answer(input);
          }}
        >
          <label className="flex-1">
            <span className="sr-only">Ask Operations Command Center a question</span>
            <textarea
              ref={inputRef}
              rows={2}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  answer(input);
                }
              }}
              placeholder="Ask about facts, matters, deadlines or blockers…"
              className="w-full resize-none rounded-lg border border-border-strong bg-muted/30 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
            />
          </label>
          <button
            type="submit"
            className="inline-flex h-[52px] items-center gap-2 rounded-lg border border-primary/45 bg-primary/15 px-4 text-sm font-medium text-primary-glow transition-colors hover:bg-primary/25"
          >
            <CornerDownLeft className="h-4 w-4" aria-hidden />
            Ask
          </button>
        </form>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MessageSquare className="h-3 w-3" aria-hidden />
          Session only — this console does not persist conversation history.
        </p>
      </section>
    </div>
  );
}
