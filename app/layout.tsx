import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexark | AI Automation for Women-Owned Small Businesses",
  description:
    "Simple, reliable AI automations and growth systems for SMBs. Save 20+ hours/month, capture every lead, and grow with clarity. Book a free discovery call.",
  keywords: [
    "AI automation",
    "small business automation",
    "women-owned business",
    "lead capture automation",
    "appointment booking",
    "no-code automation",
  ],
  authors: [{ name: "Nexark" }],
  openGraph: {
    title: "Nexark | AI Automation for Women-Owned Small Businesses",
    description:
      "Simple, reliable AI automations and growth systems for SMBs. Save 20+ hours/month, capture every lead, and grow with clarity.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexark | AI Automation for Women-Owned Small Businesses",
    description:
      "Simple, reliable AI automations and growth systems for SMBs. Save 20+ hours/month, capture every lead, and grow with clarity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
