import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing use of ${SITE.name} and related services.`,
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service">
      <p>
        <strong>Last updated:</strong> {SITE.lastUpdated}
      </p>
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your use of the {SITE.name} mobile
        application, this website, and related services provided by {SITE.legalEntity}. By
        downloading, installing, or using the app, you agree to these Terms.
      </p>

      <h2>License</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable, revocable license to use{" "}
        {SITE.name} for private, non-commercial entertainment. You may not copy, modify,
        reverse-engineer, or redistribute the app except as allowed by law.
      </p>

      <h2>Virtual items &amp; progression</h2>
      <p>
        Bank balance, chips, perks, wheels, and other in-game values are licensed, not sold, and
        have no real-world cash value. We may balance, change, or remove game content at any time.
        Progress may be lost if you delete the app, change devices, or if data is corrupted.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Cheat, exploit bugs for unfair advantage, or interfere with servers or other users.</li>
        <li>Use automated tools to manipulate gameplay without permission.</li>
        <li>Harass others in support channels or submit unlawful content.</li>
      </ul>

      <h2>Disclaimer</h2>
      <p>
        {SITE.name} is provided &quot;as is&quot; without warranties of any kind. We do not
        guarantee uninterrupted service, error-free gameplay, or compatibility with every device.
        Gambling-style visuals do not constitute real-money gambling.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, {SITE.legalEntity} is not liable for indirect,
        incidental, or consequential damages arising from your use of the app or site. Our total
        liability for any claim is limited to the amount you paid us for the app in the twelve
        months before the claim, or zero if the app was free.
      </p>

      <h2>Termination</h2>
      <p>
        We may suspend or terminate access if you breach these Terms. You may stop using the app at
        any time by uninstalling it.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms. Material changes will be reflected by the date above. Continued
        use after updates constitutes acceptance.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws applicable to {SITE.legalEntity}&apos;s place of
        business, without regard to conflict-of-law rules. Courts in that jurisdiction have
        exclusive venue unless local consumer law requires otherwise.
      </p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
      </p>
    </LegalLayout>
  );
}
