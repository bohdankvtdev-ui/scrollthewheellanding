import Link from "next/link";
import { APP_NAME, LEGAL_LINKS } from "@/lib/site";
import { NeoFeatureChip, NeoKicker } from "@/components/neo-brutal";

type LegalLayoutProps = {
  title: string;
  children: React.ReactNode;
};

export function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <article className="stw-section-run mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <NeoFeatureChip colorClass="bg-stw-yellow">{APP_NAME}</NeoFeatureChip>
      <NeoKicker className="mt-4 text-stw-cyan">Legal</NeoKicker>
      <h1 className="mt-2 font-display text-4xl tracking-wide text-stw-yellow sm:text-5xl">{title}</h1>
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Legal documents">
        {LEGAL_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="neo-chip border-[3px] border-stw-ink bg-stw-card px-3 py-1 font-display text-xs tracking-wide text-stw-muted shadow-stw-hard-sm transition-colors hover:bg-stw-purple hover:text-stw-text"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="prose-stw mt-10 space-y-6">{children}</div>
    </article>
  );
}
