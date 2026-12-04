export function AmbientBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* violet illumination */}
      <div
        className="absolute -top-[22%] -left-[10%] h-[70vh] w-[70vw] rounded-full opacity-55 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--primary) 32%, transparent), transparent 70%)",
        }}
      />
      {/* cyan system illumination */}
      <div
        className="absolute top-[38%] -right-[14%] h-[55vh] w-[55vw] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--teal) 26%, transparent), transparent 70%)",
        }}
      />
      {/* slow bloom */}
      <div
        className="breathe absolute bottom-[-18%] left-[38%] h-[45vh] w-[45vw] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--primary-glow) 30%, transparent), transparent 70%)",
        }}
      />
      {/* circuit grid */}
      <div className="grid-texture absolute inset-0 opacity-[0.5]" />
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 30%, transparent 40%, oklch(0.08 0.01 285 / 65%) 100%)",
        }}
      />
      {/* grain */}
      <div className="noise-texture absolute inset-0 opacity-[0.028] mix-blend-overlay" />
    </div>
  );
}
