import type { Metadata } from "next";
import { Geist_Mono, Literata, Public_Sans } from "next/font/google";
import { AppShell } from "@/components/app-shell";
import { DecisionOutcomesProvider } from "@/components/decision-outcomes-provider";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ecodesign Compliance Radar",
    template: "%s · Ecodesign Compliance Radar",
  },
  description:
    "A portfolio-level NPI compliance workbench that turns ecodesign law into gate decisions, owner assignments, and executive trade-offs.",
  applicationName: "Ecodesign Compliance Radar",
  authors: [{ name: "Raka Adrianto" }],
  keywords: [
    "ecodesign",
    "ESPR",
    "digital product passport",
    "battery regulation",
    "repairability",
    "hardware NPI",
    "product environmental compliance",
  ],
  openGraph: {
    title: "Ecodesign Compliance Radar",
    description:
      "A portfolio-level NPI compliance workbench for ecodesign, batteries, repairability, and DPP readiness.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} ${literata.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">
        <DecisionOutcomesProvider>
          <AppShell>{children}</AppShell>
        </DecisionOutcomesProvider>
      </body>
    </html>
  );
}
