import Link from "next/link";
import { APP_NAME, LEGAL_LINKS, NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b-[5px] border-stw-ink bg-stw-ink text-stw-text">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`${APP_NAME} — home`}
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-[3px] border-stw-ink bg-stw-yellow font-display text-[9px] leading-[0.95] tracking-wide text-stw-ink shadow-stw-hard-sm transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          >
            STW
          </span>
          <span className="min-w-0 font-display text-lg leading-tight tracking-wide sm:text-2xl">
            <span className="block truncate">{SITE.name}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label={`${APP_NAME} navigation`}>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-sm tracking-wide text-stw-muted-on-dark transition-colors hover:text-stw-cyan"
            >
              {item.label}
            </Link>
          ))}
          {LEGAL_LINKS.slice(0, 1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-xs tracking-wide text-stw-muted-on-dark/80 hover:text-stw-text"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/support"
          className={cn(
            "neo-btn inline-flex h-10 shrink-0 items-center border-[5px] border-stw-ink bg-stw-accent px-5 font-display text-base tracking-wide text-stw-text shadow-stw-hard hover:bg-stw-accent/90"
          )}
        >
          Get help
        </Link>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 border-t-[3px] border-white/10 bg-stw-ink px-4 py-2 md:hidden">
        {[...NAV_LINKS, ...LEGAL_LINKS].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="font-display text-xs tracking-wide text-stw-muted-on-dark hover:text-stw-cyan"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
