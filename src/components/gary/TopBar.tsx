import { Bell, Menu, RefreshCw, Search, Scale, User } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

interface TopBarProps {
  title: string;
  onOpenCommand: () => void;
  onOpenMobileNav: () => void;
}

export function TopBar({ title, onOpenCommand, onOpenMobileNav }: TopBarProps) {
  const [clock, setClock] = useState<string>("");

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Open navigation"
        onClick={onOpenMobileNav}
      >
        <Menu className="h-5 w-5" aria-hidden />
      </Button>

      <h2 className="min-w-0 truncate font-display text-base font-semibold tracking-tight sm:text-lg">
        {title}
      </h2>

      <span className="hidden items-center gap-2 rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1.5 text-xs xl:inline-flex">
        <Scale className="h-3.5 w-3.5 text-domain-legal" aria-hidden />
        <span className="label-eyebrow text-[0.55rem]">Mission</span>
        <span className="font-semibold tracking-wide text-domain-legal uppercase">Legal</span>
      </span>

      <span className="hidden items-center gap-1.5 text-xs text-muted-foreground 2xl:inline-flex">
        <RefreshCw className="h-3.5 w-3.5" aria-hidden />
        Synthetic demo data
      </span>

      <div className="flex-1" />

      <button
        type="button"
        onClick={onOpenCommand}
        className="hidden h-9 w-64 items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:flex"
      >
        <Search className="h-4 w-4 shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-left">Ask Operations Command Center…</span>
        <kbd className="shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-sans text-[10px] tracking-wide">
          Ctrl K
        </kbd>
      </button>

      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        aria-label="Search Operations Command Center"
        onClick={onOpenCommand}
      >
        <Search className="h-5 w-5" aria-hidden />
      </Button>

      <span className="hidden font-mono text-xs text-muted-foreground tabular-nums sm:inline">
        {clock}
      </span>

      <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
        <Bell className="h-5 w-5" aria-hidden />
        <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-primary-glow" aria-hidden />
      </Button>

      <span className="hidden items-center gap-2 rounded-lg border border-healthy/25 bg-healthy/8 px-2.5 py-1.5 text-xs text-healthy lg:inline-flex">
        <span className="status-dot status-blip" aria-hidden />
        <span className="font-semibold tracking-wide uppercase">Demo mode · offline</span>
      </span>

      <button
        type="button"
        className="flex shrink-0 items-center gap-2 rounded-lg border border-border bg-muted/40 px-2.5 py-1.5 text-sm transition-colors hover:border-border-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <span className="grid h-6 w-6 place-items-center rounded-md bg-primary/25 text-primary-glow">
          <User className="h-3.5 w-3.5" aria-hidden />
        </span>
        <span className="hidden font-medium sm:inline">Operator</span>
      </button>
    </header>
  );
}
