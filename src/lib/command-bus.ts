/** Tiny client-side bus so any component can open the command palette. */
const EVENT = "gary-os:open-command-palette";

export function openCommandPalette() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENT));
}

export function onOpenCommandPalette(handler: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
