import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";
import "./preview.css";
import "./products.css";
import "./pricing.css";
import "./faq.css";
import "./explorer.css";
import "./expanded.css";
import "./account.css";
import "./banner.css";

const geist = localFont({ src: "./Geist.woff2", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  title: { default: "SamvaadCRM | CRM & Software for NEET Counselling", template: "%s | SamvaadCRM" },
  description:
    "Manage student leads, compare NEET cutoffs, track counselling rounds and fill college choices on the MCC portal. Choose one Samvaad product or combine all three.",
  icons: { apple: "/Favicon.jpeg", icon: "/Favicon.jpeg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={geist.className}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
