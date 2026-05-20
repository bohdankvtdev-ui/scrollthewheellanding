import type { Metadata } from "next";
import Link from "next/link";
import { NeoCard, NeoFeatureChip, NeoKicker, NeoSectionTitle } from "@/components/neo-brutal";
import { APP_NAME, LEGAL_LINKS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: `Get help with ${SITE.name}.`,
};

const FAQ = [
  {
    q: "How do I start a run?",
    a: "Begin with $0 in the bank. Spin wheel 1, swipe up to claim your wedge, and move through nine wheels per cycle. Spend chips in the shop when offers appear.",
  },
  {
    q: "What ends a run?",
    a: "If your bank reaches $0 (and shields or rescue tactics do not save you), the run ends. You can restart and try a new build.",
  },
  {
    q: "What happens after wheel 9?",
    a: "You clear the cycle, collect rewards, pick an optional pit-stop bonus, then continue at wheel 1 of the next cycle with tougher scaling.",
  },
  {
    q: "Are purchases real money?",
    a: "In-game bank and chips are virtual. Any future real-money purchases will be disclosed clearly in the app and store listings.",
  },
  {
    q: "How do I delete my data?",
    a: "Uninstall the app or clear app storage on your device. Email us if you contacted support and want correspondence removed.",
  },
] as const;

export default function SupportPage() {
  return (
    <div className="stw-section-run mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <NeoFeatureChip colorClass="bg-stw-magenta">{APP_NAME}</NeoFeatureChip>
      <NeoKicker className="mt-4">Support</NeoKicker>
      <h1 className="mt-2 font-display text-4xl tracking-wide text-stw-yellow sm:text-5xl">Help & FAQ</h1>
      <p className="mt-4 text-lg text-stw-muted">
        Need help with {APP_NAME}? Check the FAQ below or email us.
      </p>

      <NeoCard tint="cyan" className="mt-8 p-6">
        <h2 className="font-display text-2xl tracking-wide text-stw-ink">Contact</h2>
        <p className="mt-3 text-stw-ink/80">
          Email:{" "}
          <a href={`mailto:${SITE.supportEmail}`} className="font-display tracking-wide underline underline-offset-2">
            {SITE.supportEmail}
          </a>
        </p>
        <p className="mt-2 text-sm text-stw-ink/65">We aim to reply within a few business days.</p>
      </NeoCard>

      <NeoSectionTitle kicker="FAQ" title="Common questions" className="mt-12" />
      <ul className="mt-6 space-y-4">
        {FAQ.map((item) => (
          <li key={item.q}>
            <NeoCard tint="dark" className="p-5">
              <h3 className="font-display text-lg tracking-wide text-stw-cyan">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stw-muted">{item.a}</p>
            </NeoCard>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-sm text-stw-muted">
        Legal:{" "}
        {LEGAL_LINKS.map((link, i) => (
          <span key={link.href}>
            {i > 0 ? " · " : ""}
            <Link href={link.href} className="font-display text-stw-cyan hover:underline">
              {link.label}
            </Link>
          </span>
        ))}
      </p>
    </div>
  );
}
