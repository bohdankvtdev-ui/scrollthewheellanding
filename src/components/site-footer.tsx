import Link from "next/link";
import { LEGAL_LINKS, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-[5px] border-stw-yellow bg-stw-ink text-stw-text">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:justify-between">
        <div className="max-w-sm space-y-3">
          <p className="font-display text-2xl tracking-wide">{SITE.name}</p>
          <p className="text-sm text-stw-muted-on-dark">{SITE.tagline}</p>
          <p className="text-xs text-stw-muted-on-dark/80">
            © {new Date().getFullYear()} {SITE.legalEntity}. All rights reserved.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <p className="mb-3 font-display text-sm tracking-widest text-stw-yellow">LEGAL</p>
            <ul className="space-y-2">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-stw-muted-on-dark hover:text-stw-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-display text-sm tracking-widest text-stw-yellow">CONTACT</p>
            <ul className="space-y-2 text-sm text-stw-muted-on-dark">
              <li>
                <a href={`mailto:${SITE.supportEmail}`} className="hover:text-stw-cyan">
                  {SITE.supportEmail}
                </a>
              </li>
              <li>
                <Link href="/support" className="hover:text-stw-cyan">
                  Support center
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="mb-3 font-display text-sm tracking-widest text-stw-yellow">APP</p>
            <p className="text-sm text-stw-muted-on-dark">
              Scroll The Wheel
              <br />
              iOS & Android
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
