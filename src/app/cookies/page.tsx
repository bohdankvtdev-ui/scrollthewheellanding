import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `How ${SITE.name} uses cookies on this website.`,
};

export default function CookiesPage() {
  return (
    <LegalLayout title="Cookie Policy">
      <p>
        <strong>Last updated:</strong> {SITE.lastUpdated}
      </p>
      <p>
        This policy describes how {SITE.legalEntity} uses cookies and similar technologies on
        the {SITE.name} marketing website. The mobile app may use local storage on your device;
        that is covered in our <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files stored in your browser. They help sites remember preferences
        and understand how pages are used.
      </p>

      <h2>Cookies we use</h2>
      <h3>Strictly necessary</h3>
      <p>
        Required for basic site functionality and security. These cannot be switched off if you want
        to use the site.
      </p>
      <h3>Analytics (optional)</h3>
      <p>
        If enabled, we may use privacy-focused analytics to see aggregate traffic (pages visited,
        approximate region). We do not use this data to identify you personally.
      </p>

      <h2>Your choices</h2>
      <p>
        You can block or delete cookies in your browser settings. Blocking all cookies may affect
        how some parts of the site work.
      </p>

      <h2>Third parties</h2>
      <p>
        Fonts or hosting providers may set technical cookies when you load pages. We choose
        providers with reasonable privacy practices.
      </p>

      <h2>Updates</h2>
      <p>We will update this page when our cookie practices change.</p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a>
      </p>
    </LegalLayout>
  );
}
