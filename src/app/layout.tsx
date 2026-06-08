import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/site";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  applicationName: SITE.name,
  title: {
    default: `${SITE.name} — Roguelike wheel run`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    SITE.name,
    "Scroll The Wheel game",
    "roguelike",
    "wheel game",
    "spin wheel",
    "mobile game",
    "perks",
    "casino game",
    "money game",
    "strategy game",
    "arcade",
    "bankruptcy game",
    "boss wheel",
  ],
  openGraph: {
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.tagline,
    type: "website",
    url: SITE.websiteUrl,
  },
  metadataBase: new URL(SITE.websiteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${dmSans.variable} dark`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
