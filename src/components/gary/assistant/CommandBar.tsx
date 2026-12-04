import { useEffect, useRef, useState } from "react";
import { ArrowUp, Command, Mic, Paperclip, Square } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

interface CommandBarProps {
  onSend: (prompt: string) => void;
  onAttach?: (filename: string) => void;
  onShortcut?: () => void;
  busy?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  size?: "hero" | "compact";
  className?: string;
}

/** Premium command input: send, mic (placeholder), attachment, shortcut hint. */
export function CommandBar({
  onSend,
  onAttach,
  onShortcut,
  busy = false,
  placeholder = "Ask Operations Command Center anything…",
  autoFocus = false,
  size = "hero",
  className,
}: CommandBarProps) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [value]);

  const submit = () => {
    const text = value.trim();
    if (!text || busy) return;
    setValue("");
    onSend(text);
  };

  return (
    <form
      className={cn(
        "group relative rounded-2xl border border-border-strong bg-background/55 backdrop-blur-xl transition-colors focus-within:border-primary/55",
        size === "hero" ? "p-3" : "p-2",
        className,
      )}
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <span
        className="pointer-events-none absolute inset-x-6 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-70"
        aria-hidden
      />
      <label className="block">
        <span className="sr-only">Ask Operations Command Center</span>
        <textarea
          ref={ref}
          rows={1}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              submit();
            }
          }}
          placeholder={placeholder}
          className={cn(
            "w-full resize-none bg-transparent px-2 pt-1 outline-none placeholder:text-muted-foreground",
            size === "hero" ? "text-base" : "text-sm",
          )}
        />
      </label>

      <div className="mt-2 flex items-center gap-1.5">
        <input
          ref={fileRef}
          type="file"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onAttach?.(file.name);
            event.target.value = "";
          }}
        />
        <IconButton
          label="Attach document"
          icon={Paperclip}
          onClick={() => fileRef.current?.click()}
        />
        <IconButton
          label="Voice input (coming soon)"
          icon={Mic}
          onClick={() => toast("Voice capture arrives in a later stage.")}
        />
        <IconButton
          label="Open command launcher"
          icon={Command}
          onClick={onShortcut}
          hint="⌘K"
        />
        <span className="ml-auto hidden text-[11px] text-muted-foreground sm:inline">
          Enter to send · Shift+Enter for a new line
        </span>
        <button
          type="submit"
          disabled={busy || value.trim().length === 0}
          className={cn(
            "ml-2 inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors",
            busy || value.trim().length === 0
              ? "border-border text-muted-foreground"
              : "border-primary/55 bg-primary/20 text-primary-glow shadow-[var(--shadow-glow)] hover:bg-primary/30",
          )}
          aria-label={busy ? "Operations Command Center is working" : "Send"}
        >
          {busy ? <Square className="h-3.5 w-3.5" aria-hidden /> : <ArrowUp className="h-4 w-4" aria-hidden />}
        </button>
      </div>
    </form>
  );
}

function IconButton({
  label,
  icon: Icon,
  onClick,
  hint,
}: {
  label: string;
  icon: typeof Mic;
  onClick?: (() => void) | undefined;
  hint?: string | undefined;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border px-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
    >
      <Icon className="h-4 w-4" aria-hidden />
      {hint ? <span className="font-mono text-[11px]">{hint}</span> : null}
    </button>
  );
}
