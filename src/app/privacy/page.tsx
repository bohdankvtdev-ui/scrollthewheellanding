import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, and protects your information.`,
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        <strong>Last updated:</strong> {SITE.lastUpdated}
      </p>
      <p>
        {SITE.legalEntity} (&quot;we&quot;, &quot;us&quot;) operates the {SITE.name} mobile
        application and this website. This Privacy Policy explains what information we collect,
        why we collect it, and the choices you have.
      </p>

      <h2>Information we collect</h2>
      <h3>Information you provide</h3>
      <ul>
        <li>Support requests sent to {SITE.supportEmail} (email address and message content).</li>
        <li>Any details you voluntarily include when contacting us.</li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>
          <strong>Gameplay and progress data</strong> stored locally on your device (run state,
          settings, checkpoints) so the game can resume between sessions.
        </li>
        <li>
          <strong>Device and diagnostic data</strong> such as app version, platform, and crash logs
          if you opt in to analytics or if required to fix critical bugs.
        </li>
        <li>
          <strong>Website usage</strong> on this marketing site (standard server logs, approximate
          region, pages viewed) when you visit our pages.
        </li>
      </ul>
      <p>
        {SITE.name} is designed as a single-player experience. We do not require account
        registration to play.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>Provide, maintain, and improve the game and website.</li>
        <li>Respond to support requests and enforce our terms.</li>
        <li>Detect fraud, abuse, and technical issues.</li>
        <li>Comply with legal obligations where applicable.</li>
      </ul>

      <h2>Legal bases (EEA / UK users)</h2>
      <p>
        Where GDPR or UK GDPR applies, we rely on contract (delivering the app), legitimate
        interests (security, analytics, product improvement), and consent where required (e.g.
        optional cookies on this site).
      </p>

      <h2>Sharing</h2>
      <p>We do not sell your personal information. We may share data with:</p>
      <ul>
        <li>Service providers (hosting, email, analytics) under confidentiality obligations.</li>
        <li>Authorities when required by law or to protect rights and safety.</li>
      </ul>

      <h2>Retention</h2>
      <p>
        Local game data remains on your device until you delete the app or clear app storage.
        Support emails are kept as long as needed to resolve your request and for reasonable
        record-keeping.
      </p>

      <h2>Children</h2>
      <p>
        {SITE.name} is not directed at children under 13 (or the minimum age in your country). We do
        not knowingly collect personal information from children.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on your location, you may have rights to access, correct, delete, or restrict
        processing of your personal data. Contact{" "}
        <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a> to exercise these rights.
      </p>

      <h2>International transfers</h2>
      <p>
        If data is processed outside your country, we use appropriate safeguards where required by
        law.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy. We will post the new date at the top of this page. Continued use
        after changes means you accept the updated policy.
      </p>

      <h2>Contact</h2>
      <p>
        Privacy inquiries:{" "}
        <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a>
        <br />
        General support: <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
      </p>
    </LegalLayout>
  );
}
