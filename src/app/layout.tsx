import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const editorial = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apluxuryhomeconcierge.com"),
  title: {
    default: "AP Luxury Home Concierge",
    template: "%s | AP Luxury Home Concierge",
  },
  description:
    "Founder-led white-glove property oversight, home watch, vendor coordination, and readiness support for discerning homeowners across West Los Angeles.",
  openGraph: {
    title: "AP Luxury Home Concierge",
    description:
      "Trusted local oversight for absentee owners, overseas homeowners, second homes, and high-value residential projects in West Los Angeles.",
    siteName: "AP Luxury Home Concierge",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${editorial.variable} ${sans.variable} h-full`}>
      <body className="min-h-full bg-[var(--sand)] text-[var(--ink)] antialiased">
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
