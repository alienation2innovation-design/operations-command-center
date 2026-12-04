import { useEffect, useRef } from "react";
import { CircleAlert, Quote } from "lucide-react";

import { AssistantCardRenderer } from "@/components/gary/assistant/cards/AssistantCards";
import { GaryMark } from "@/components/gary/assistant/GaryMark";
import { WorkingSteps } from "@/components/gary/assistant/WorkingSteps";
import { cn } from "@/lib/utils";
import type { AssistantCard, AssistantMessage, CardAction } from "@/types/assistant";

interface ConversationStreamProps {
  messages: AssistantMessage[];
  onAction: (action: CardAction, card: AssistantCard) => void;
  onFollowUp: (prompt: string) => void;
  className?: string;
  emptyState?: React.ReactNode;
}

export function ConversationStream({
  messages,
  onAction,
  onFollowUp,
  className,
  emptyState,
}: ConversationStreamProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0 && emptyState) {
    return <div className={className}>{emptyState}</div>;
  }

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {messages.map((message) =>
        message.role === "user" ? (
          <div key={message.id} className="self-end max-w-[85%]">
            <p className="rounded-2xl rounded-br-sm border border-primary/40 bg-primary/12 px-4 py-2.5 text-sm text-foreground/95">
              {message.text}
            </p>
          </div>
        ) : (
          <div key={message.id} className="flex gap-3">
            <GaryMark state={message.state ?? "idle"} size={28} className="mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1 space-y-3">
              {message.steps && message.steps.length > 0 ? (
                <WorkingSteps steps={message.steps} title="Operations" />
              ) : null}

              {message.text ? (
                <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/90">
                  {message.text}
                  {message.streaming ? (
                    <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-primary-glow pulse-soft" />
                  ) : null}
                </p>
              ) : null}

              {message.cards && message.cards.length > 0 ? (
                <div className="grid gap-3">
                  {message.cards.map((card, i) => (
                    <AssistantCardRenderer key={`${card.kind}-${i}`} card={card} onAction={onAction} />
                  ))}
                </div>
              ) : null}

              {message.citations && message.citations.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  <Quote className="h-3 w-3 text-muted-foreground" aria-hidden />
                  {message.citations.map((citation) => (
                    <span
                      key={citation.id}
                      className="rounded-full border border-teal/30 bg-teal/10 px-2 py-0.5 text-[11px] text-teal"
                    >
                      {citation.label}
                      {citation.page != null ? ` · p.${citation.page}` : ""}
                    </span>
                  ))}
                </div>
              ) : null}

              {message.error ? (
                <p className="inline-flex items-center gap-2 rounded-lg border border-urgent/40 bg-urgent/10 px-3 py-2 text-xs text-urgent">
                  <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                  {message.error}
                </p>
              ) : null}

              {!message.streaming && message.followUps && message.followUps.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {message.followUps.map((followUp) => (
                    <button
                      key={followUp}
                      type="button"
                      onClick={() => onFollowUp(followUp)}
                      className="rounded-full border border-border bg-muted/25 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary-glow"
                    >
                      {followUp}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ),
      )}
      <div ref={endRef} />
    </div>
  );
}
