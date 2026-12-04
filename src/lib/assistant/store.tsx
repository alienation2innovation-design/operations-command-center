/**
 * Assistant session state. Holds conversation turns and drives the adapter.
 * Swap `mockAssistantAdapter` for the real bridge — nothing else changes.
 */

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

import { navItems } from "@/data/navigation";
import { mockAssistantAdapter, mockIngestCard } from "@/lib/assistant/adapter";
import type {
  AssistantAdapter,
  AssistantContext,
  AssistantMessage,
  AssistantState,
} from "@/types/assistant";

interface AssistantApi {
  messages: AssistantMessage[];
  state: AssistantState;
  context: AssistantContext;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  send: (prompt: string) => void;
  runAction: (actionId: string, cardKind: string) => void;
  simulateIngest: (filename: string) => void;
  reset: () => void;
}

const Ctx = createContext<AssistantApi | null>(null);

let seq = 0;
const nextId = () => `m${++seq}`;

export function AssistantProvider({
  children,
  adapter = mockAssistantAdapter,
}: {
  children: ReactNode;
  adapter?: AssistantAdapter;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [state, setState] = useState<AssistantState>("idle");
  const [panelOpen, setPanelOpen] = useState(false);
  const running = useRef(false);

  const context = useMemo<AssistantContext>(
    () => ({
      route: pathname,
      screen: navItems.find((i) => i.path === pathname)?.label ?? "Command Center",
      selection: null,
    }),
    [pathname],
  );

  const patch = useCallback((id: string, fn: (m: AssistantMessage) => AssistantMessage) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? fn(m) : m)));
  }, []);

  const send = useCallback(
    (prompt: string) => {
      const text = prompt.trim();
      if (!text || running.current) return;
      running.current = true;
      const userMsg: AssistantMessage = { id: nextId(), role: "user", text };
      const replyId = nextId();
      const reply: AssistantMessage = {
        id: replyId,
        role: "assistant",
        text: "",
        streaming: true,
        state: "working",
        steps: [],
        cards: [],
      };
      let history: AssistantMessage[] = [];
      setMessages((prev) => {
        history = prev;
        return [...prev, userMsg, reply];
      });
      setState("working");

      void (async () => {
        try {
          for await (const chunk of adapter.ask({ prompt: text, context, history })) {
            switch (chunk.type) {
              case "state":
                setState(chunk.state);
                patch(replyId, (m) => ({ ...m, state: chunk.state }));
                break;
              case "step":
                patch(replyId, (m) => {
                  const steps = [...(m.steps ?? [])];
                  const i = steps.findIndex((s) => s.id === chunk.step.id);
                  if (i >= 0) steps[i] = chunk.step;
                  else steps.push(chunk.step);
                  return { ...m, steps };
                });
                break;
              case "text":
                patch(replyId, (m) => ({ ...m, text: m.text + chunk.delta }));
                break;
              case "card":
                patch(replyId, (m) => ({ ...m, cards: [...(m.cards ?? []), chunk.card] }));
                break;
              case "citations":
                patch(replyId, (m) => ({ ...m, citations: chunk.citations }));
                break;
              case "followUps":
                patch(replyId, (m) => ({ ...m, followUps: chunk.followUps }));
                break;
              case "error":
                patch(replyId, (m) => ({ ...m, error: chunk.message }));
                setState("error");
                break;
            }
          }
        } catch (error) {
          patch(replyId, (m) => ({
            ...m,
            error: error instanceof Error ? error.message : "Assistant request failed.",
          }));
          setState("error");
        } finally {
          patch(replyId, (m) => ({ ...m, streaming: false }));
          setState((s) => (s === "error" ? s : "idle"));
          running.current = false;
        }
      })();
    },
    [adapter, context, patch],
  );

  const runAction = useCallback(
    (actionId: string, cardKind: string) => {
      const id = nextId();
      setMessages((prev) => [
        ...prev,
        { id, role: "assistant", text: "", streaming: true, steps: [] },
      ]);
      void (async () => {
        const chunks = await adapter.resolveAction(
          actionId,
          cardKind as Parameters<AssistantAdapter["resolveAction"]>[1],
        );
        for (const chunk of chunks) {
          if (chunk.type === "text") patch(id, (m) => ({ ...m, text: m.text + chunk.delta }));
          if (chunk.type === "step")
            patch(id, (m) => ({ ...m, steps: [...(m.steps ?? []), chunk.step] }));
        }
        patch(id, (m) => ({ ...m, streaming: false }));
      })();
    },
    [adapter, patch],
  );

  const simulateIngest = useCallback((filename: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        role: "assistant",
        text: "Demo document event simulated.",
        cards: [mockIngestCard(filename)],
        followUps: ["What facts did you find?", "Which matter does this belong to?"],
      },
    ]);
  }, []);

  const reset = useCallback(() => setMessages([]), []);

  const value = useMemo<AssistantApi>(
    () => ({
      messages,
      state,
      context,
      panelOpen,
      setPanelOpen,
      send,
      runAction,
      simulateIngest,
      reset,
    }),
    [messages, state, context, panelOpen, send, runAction, simulateIngest, reset],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAssistant(): AssistantApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAssistant must be used inside <AssistantProvider>");
  return ctx;
}

/** Non-throwing variant: returns null when no provider is mounted (e.g. mid hot-reload). */
export function useAssistantOptional(): AssistantApi | null {
  return useContext(Ctx);
}
