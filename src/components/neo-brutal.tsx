import Link from "next/link";
import { cn } from "@/lib/utils";

export function NeoKicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-display text-sm uppercase tracking-[0.35em] text-stw-yellow",
        className
      )}
    >
      {children}
    </p>
  );
}

export function NeoSectionTitle({
  kicker,
  title,
  description,
  className,
  onDark = false,
}: {
  kicker: string;
  title: string;
  description?: string;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <NeoKicker className={onDark ? "text-stw-yellow" : "text-stw-cyan"}>{kicker}</NeoKicker>
      <h2
        className={cn(
          "mt-2 font-display text-4xl tracking-wide sm:text-5xl",
          onDark ? "text-stw-text" : "text-stw-yellow"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-stw-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export function NeoFeatureChip({
  children,
  colorClass,
}: {
  children: React.ReactNode;
  colorClass: string;
}) {
  return (
    <span
      className={cn(
        "neo-chip inline-block border-[3px] border-stw-ink px-3 py-1.5 font-display text-sm tracking-wide text-stw-ink shadow-stw-hard",
        colorClass
      )}
    >
      {children}
    </span>
  );
}

export function NeoStatPill({ label, value }: { label: string; value: string }) {
  return (
    <li className="neo-stat-pill min-w-[5.5rem] list-none border-[3px] border-stw-ink bg-stw-yellow px-4 py-2.5 text-center shadow-stw-hard">
      <p className="font-display text-2xl leading-none tracking-wide text-stw-ink">{value}</p>
      <p className="mt-1 font-display text-[11px] uppercase tracking-[0.2em] text-stw-ink/70">{label}</p>
    </li>
  );
}

export function NeoCard({
  children,
  className,
  tint,
}: {
  children: React.ReactNode;
  className?: string;
  tint?: "glass" | "cyan" | "yellow" | "dark";
}) {
  return (
    <div
      className={cn(
        "neo-card border-[5px] border-stw-ink shadow-stw-hard",
        tint === "cyan" && "bg-stw-cyan text-stw-ink",
        tint === "yellow" && "bg-stw-yellow text-stw-ink",
        tint === "dark" && "bg-stw-card text-stw-text",
        (!tint || tint === "glass") && "bg-stw-glass text-stw-text",
        className
      )}
    >
      {children}
    </div>
  );
}

export function NeoBtn({
  href,
  children,
  variant = "accent",
  className,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "accent" | "yellow" | "outline";
  className?: string;
}) {
  const styles = cn(
    "neo-btn inline-flex h-12 items-center justify-center gap-2 border-[5px] border-stw-ink px-7 font-display text-lg tracking-wide shadow-stw-hard transition-transform",
    variant === "accent" && "bg-stw-accent text-stw-text hover:bg-stw-accent/90",
    variant === "yellow" && "bg-stw-yellow text-stw-ink",
    variant === "outline" && "bg-stw-glass text-stw-text hover:bg-white/20",
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }
  return <span className={cn(styles, "cursor-default")}>{children}</span>;
}

/** Decorative shapes like `HomeScreen` deco blobs. */
export function NeoDecoShapes() {
  return (
    <>
      <span
        className="pointer-events-none absolute -left-6 top-10 h-20 w-20 rounded-full border-[3px] border-stw-ink bg-stw-magenta/40 shadow-stw-hard"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute right-4 top-28 h-14 w-14 rotate-12 rounded-lg border-[3px] border-stw-ink bg-stw-cyan/50 shadow-stw-hard"
        aria-hidden
      />
    </>
  );
}
