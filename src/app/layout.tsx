import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://certably.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Certably — Website Accessibility & ADA Compliance Scanner",
    template: "%s | Certably",
  },
  description:
    "Scan any website for ADA & WCAG 2.2 accessibility issues in seconds. Get a compliance score, plain-English fixes, and continuous monitoring — real audits, not a fake widget.",
  keywords: [
    "ADA compliance scanner",
    "website accessibility checker",
    "WCAG audit tool",
    "accessibility testing",
    "Shopify accessibility",
    "ADA compliance",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Certably — Website Accessibility & ADA Compliance Scanner",
    description:
      "Scan any website for ADA & WCAG accessibility issues. Compliance score, plain-English fixes, and monitoring.",
    siteName: "Certably",
  },
  twitter: {
    card: "summary_large_image",
    title: "Certably — ADA & WCAG Accessibility Scanner",
    description:
      "Scan any website for accessibility issues in seconds. Real audits, not a fake widget.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
