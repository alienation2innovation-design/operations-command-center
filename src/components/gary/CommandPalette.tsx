import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Bot, Compass, CornerDownLeft } from "lucide-react";

import { GaryMark } from "@/components/gary/assistant/GaryMark";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { defaultQuickActions } from "@/lib/assistant/adapter";
import { useAssistantOptional } from "@/lib/assistant/store";
import { navItems } from "@/data/navigation";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Ctrl+K is an AI command launcher: anything typed goes to Operations Command Center unless a command matches. */
export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const assistant = useAssistantOptional();
  const navigate = useNavigate();

  const ask = (prompt: string) => {
    onOpenChange(false);
    setQuery("");
    assistant?.setPanelOpen(true);
    assistant?.send(prompt);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex items-center gap-2.5 border-b border-border px-3 py-2">
        <GaryMark state={assistant?.state ?? "idle"} size={22} />
        <span className="label-eyebrow text-[0.55rem]">Operations Command Center launcher</span>
      </div>
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder="Ask Operations Command Center or run a command…"
      />
      <CommandList>
        <CommandEmpty>
          <button
            type="button"
            onClick={() => ask(query)}
            className="inline-flex items-center gap-2 text-sm text-primary-glow"
          >
            <CornerDownLeft className="h-3.5 w-3.5" aria-hidden />
            Ask Operations Command Center: “{query}”
          </button>
        </CommandEmpty>

        {query.trim().length > 0 ? (
          <CommandGroup heading="Ask">
            <CommandItem value={`ask ${query}`} onSelect={() => ask(query)}>
              <Bot className="h-4 w-4 text-domain-ai" aria-hidden />
              <span className="truncate font-medium">Ask Operations Command Center: “{query.trim()}”</span>
              <span className="ml-auto text-xs text-muted-foreground">Enter</span>
            </CommandItem>
          </CommandGroup>
        ) : null}

        <CommandSeparator />
        <CommandGroup heading="Assist">
          {defaultQuickActions.map((action) => (
            <CommandItem
              key={action.id}
              value={`assist ${action.label}`}
              onSelect={() => ask(action.prompt)}
            >
              <Compass className="h-4 w-4 text-primary-glow" aria-hidden />
              <span>{action.label}</span>
            </CommandItem>
          ))}
          <CommandItem
            value="assist open assistant panel"
            onSelect={() => {
              onOpenChange(false);
              assistant?.setPanelOpen(true);
            }}
          >
            <Bot className="h-4 w-4 text-domain-ai" aria-hidden />
            <span>Open assistant panel</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Navigate">
          {navItems.map((item) => (
            <CommandItem
              key={item.path}
              value={`go ${item.label}`}
              onSelect={() => {
                onOpenChange(false);
                void navigate({ to: item.path });
              }}
            >
              <item.icon className="h-4 w-4 text-primary-glow" aria-hidden />
              <span>{item.label}</span>
              <ArrowRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" aria-hidden />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
