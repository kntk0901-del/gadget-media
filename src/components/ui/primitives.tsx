import { cn } from "@/lib/utils";

export function Badge({ children, tone = "default", className }: { children: React.ReactNode; tone?: "default" | "accent" | "warn" | "live" | "pop"; className?: string }) {
  const tones: Record<string, string> = {
    default: "bg-bg-elev text-ink-soft",
    accent:  "bg-accent/10 text-accent",
    warn:    "bg-warn/10 text-warn",
    live:    "bg-live/10 text-live",
    pop:     "bg-pop text-ink",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-bold leading-tight", tones[tone], className)}>
      {children}
    </span>
  );
}

export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full bg-bg-soft px-3 py-1 text-xs text-ink-soft", className)}>
      {children}
    </span>
  );
}

export function Hr({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-ink-line", className)} />;
}

/**
 * Section heading. A heavy top rule marks where a section starts; `tag` is
 * accepted for backwards compatibility but no longer rendered.
 */
export function SectionHeader({
  title, accessory,
}: { tag?: string; title: string; accessory?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4 border-t-2 border-ink pt-3">
      <h2 className="text-lg font-bold leading-snug tracking-tightish sm:text-xl">{title}</h2>
      {accessory ? <div className="shrink-0 text-sm text-ink-muted">{accessory}</div> : null}
    </div>
  );
}

/** Title block at the top of a listing page. */
export function PageHeader({ title, lead, children }: { title: string; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold leading-tight tracking-tightish sm:text-3xl">{title}</h1>
        {lead ? <p className="mt-2 max-w-2xl text-sm text-ink-muted">{lead}</p> : null}
      </div>
      {children}
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg bg-bg-soft p-8 text-center text-sm text-ink-muted">{children}</div>;
}
