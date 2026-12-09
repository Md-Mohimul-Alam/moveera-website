
import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

import "./globals.css";

// Inter font configuration
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Manrope font configuration
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "MOVEERA Limited | Moving Business Beyond Borders",
    template: "%s | MOVEERA Limited",
  },

  description:
    "MOVEERA Limited provides logistics and transportation solutions connecting China and Bangladesh, alongside domestic door-to-door delivery services.",

  applicationName: "MOVEERA Limited",

  keywords: [
    "MOVEERA Limited",
    "China to Bangladesh shipping",
    "international logistics",
    "cargo transportation",
    "freight forwarding",
    "Bangladesh logistics",
    "door-to-door delivery",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MOVEERA Limited",
    title: "MOVEERA Limited | Moving Business Beyond Borders",
    description:
      "Moving business beyond borders with logistics and transportation solutions.",
    url: siteConfig.url,
  },

  robots: {
    index: true,
    follow: true,
  },
};

// Viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#153B56",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

// Root Layout
export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${manrope.variable} min-h-screen font-sans`}
      >
        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
