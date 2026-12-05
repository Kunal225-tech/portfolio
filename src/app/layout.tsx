import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kunal Kishore — Full Stack Developer",
  description:
    "Portfolio of Kunal Kishore — Full Stack Developer building scalable web applications.",
  keywords: [
    "Kunal Kishore",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Portfolio",
    "Software Engineer",
  ],
  openGraph: {
    type: "website",
    title: "Kunal Kishore — Full Stack Developer",
    description:
      "Building resilient web systems & thoughtful digital products.",
    siteName: "Kunal Kishore",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kunal Kishore — Full Stack Developer",
    description:
      "Building resilient web systems & thoughtful digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col selection:bg-accent/25 selection:text-fg">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
