import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { seoKeywords } from "@/lib/data";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Solar PV Report Generation Service",
    template: "%s | Solar PV Reports",
  },
  description:
    "Professional Solar PV report generation, PVsyst simulation summaries, generation estimation, loss analysis, PR reports, and downloadable PDF reports for EPCs, installers, and consultants.",
  keywords: seoKeywords,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
