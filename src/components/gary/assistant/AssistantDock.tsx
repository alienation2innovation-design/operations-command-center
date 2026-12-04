import { MessageSquareText, RotateCcw, X } from "lucide-react";

import { CommandBar } from "@/components/gary/assistant/CommandBar";
import { ConversationStream } from "@/components/gary/assistant/ConversationStream";
import { GaryMark } from "@/components/gary/assistant/GaryMark";
import { QuickActionRow } from "@/components/gary/assistant/QuickActionRow";
import { useAssistant } from "@/lib/assistant/store";
import { openCommandPalette } from "@/lib/command-bus";
import { cn } from "@/lib/utils";

/** Global assistant: a launcher plus a collapsible side panel available on every screen. */
export function AssistantDock() {
  const assistant = useAssistant();
  const open = assistant.panelOpen;

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => assistant.setPanelOpen(true)}
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-primary/45 bg-background/80 px-4 py-3 text-sm font-medium shadow-[var(--shadow-glow)] backdrop-blur-xl transition-colors hover:bg-primary/12"
          aria-label="Open Operations Command Center assistant"
        >
          <GaryMark state={assistant.state} size={22} />
          <span className="hidden sm:inline">Ask Operations Command Center</span>
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">⌘K</span>
        </button>
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-[480px] flex-col border-l border-border-strong bg-background/85 backdrop-blur-2xl transition-transform duration-300",
          open ? "translate-x-0" : "pointer-events-none translate-x-full",
        )}
        aria-hidden={!open}
        aria-label="Operations Command Center assistant panel"
      >
        <header className="flex items-center gap-3 border-b border-border px-4 py-3">
          <GaryMark state={assistant.state} size={30} />
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-semibold">Operations Command Center</p>
            <p className="truncate text-xs text-muted-foreground">
              Context: {assistant.context.screen}
            </p>
          </div>
          <button
            type="button"
            onClick={assistant.reset}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Clear conversation"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => assistant.setPanelOpen(false)}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Close assistant"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <ConversationStream
            messages={assistant.messages}
            onAction={(action, card) => assistant.runAction(action.id, card.kind)}
            onFollowUp={assistant.send}
            emptyState={
              <div className="flex h-full flex-col items-center justify-center gap-3 py-14 text-center">
                <MessageSquareText className="h-6 w-6 text-primary-glow" aria-hidden />
                <p className="text-sm text-muted-foreground">
                  Ask about matters, tasks, documents, facts or deadlines. Every answer cites its
                  source.
                </p>
              </div>
            }
          />
        </div>

        <div className="border-t border-border px-4 py-3">
          <QuickActionRow
            onSelect={assistant.send}
            className="mb-3 max-h-[68px] overflow-y-auto"
          />
          <CommandBar
            size="compact"
            onSend={assistant.send}
            onAttach={assistant.simulateIngest}
            onShortcut={openCommandPalette}
            busy={assistant.state === "working"}
            autoFocus={open}
            placeholder="Ask Operations Command Center…"
          />
        </div>
      </aside>
    </>
  );
}
