import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import Loader from "./components/Loader";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexusai.vercel.app"),
  title: "NexusAI — Advanced AI Data Automation Platform",
  description:
    "Automate your data workflows with NexusAI. Multi-model orchestration, real-time sync, and enterprise-grade security for modern teams.",
  keywords:
    "AI automation, data platform, workflow automation, AI orchestration, enterprise AI",
  openGraph: {
    title: "NexusAI — Advanced AI Data Automation Platform",
    description: "Automate your data workflows with NexusAI.",
    type: "website",
    url: "https://nexusai.vercel.app",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexusAI — Advanced AI Data Automation Platform",
    description: "Automate your data workflows with NexusAI.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://nexusai.vercel.app",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NexusAI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Automate your data workflows with NexusAI. Multi-model orchestration, real-time sync, and enterprise-grade security for modern teams.",
  url: "https://nexusai.vercel.app",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "2500",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${jetbrainsMono.variable} ${inter.variable} font-sans antialiased`}
      >
        <Loader />
        {children}
      </body>
    </html>
  );
}
