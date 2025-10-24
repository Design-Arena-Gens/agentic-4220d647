import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Super Heavy Grok Advantage",
  description:
    "Experience the Super Heavy Grok Advantage — a strategic intelligence layer engineered for extreme cognitive throughput.",
  openGraph: {
    title: "Super Heavy Grok Advantage",
    description:
      "Experience the Super Heavy Grok Advantage — a strategic intelligence layer engineered for extreme cognitive throughput.",
    url: "https://agentic-4220d647.vercel.app",
    siteName: "Super Heavy Grok Advantage",
    images: [
      {
        url: "https://agentic-4220d647.vercel.app/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Super Heavy Grok Advantage"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Super Heavy Grok Advantage",
    description:
      "Experience the Super Heavy Grok Advantage — a strategic intelligence layer engineered for extreme cognitive throughput.",
    images: ["https://agentic-4220d647.vercel.app/og-image.svg"],
    creator: "@grok"
  }
};

export const viewport: Viewport = {
  themeColor: "#101124",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
