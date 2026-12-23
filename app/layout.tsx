import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { AnnouncementBar } from "@/components/sections/announcement-bar";
import { siteUrl } from "@/content/site-url";
import { SchoolJsonLd } from "@/components/seo/school-json-ld";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

// Set to true on launch day, when the school approves going live.
const GO_LIVE = false;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FIA – The Nalanda Campus | CBSE School in Kolhapur",
    template: "%s | The Nalanda Campus, Kolhapur",
  },
  description:
    "FIA – The Nalanda Campus is a CBSE school in Nagala Park, Kolhapur, with Pre-Primary, Primary and Secondary sections. Nurturing the Brain, Body and Soul. Admissions open.",
  keywords: [
    "CBSE school in Kolhapur",
    "best school in Kolhapur",
    "Nalanda Campus Kolhapur",
    "school in Nagala Park Kolhapur",
    "pre-primary school Kolhapur",
    "admissions Kolhapur",
  ],
  applicationName: "The Nalanda Campus",
  alternates: { canonical: "/" },
  robots: GO_LIVE
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "FIA – The Nalanda Campus",
    title: "FIA – The Nalanda Campus | CBSE School in Kolhapur",
    description:
      "A joyful CBSE school in Nagala Park, Kolhapur. Pre-Primary, Primary and Secondary. Nurturing the Brain, Body and Soul.",
    url: "/",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "FIA – The Nalanda Campus, Kolhapur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FIA – The Nalanda Campus | CBSE School in Kolhapur",
    description:
      "A joyful CBSE school in Nagala Park, Kolhapur. Admissions open.",
    images: ["/images/og-image.png"],
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Kolhapur",
    "geo.position": "16.705;74.2433",
    ICBM: "16.705, 74.2433",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SchoolJsonLd />
        <a
          href="#content"
          className="focus:rounded-pill focus:bg-accent focus:text-ink sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <AnnouncementBar />

        <Header />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
