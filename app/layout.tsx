import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import Script from "next/script";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SiteProviders } from "@/components/layout/SiteProviders";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { profile } from "@/lib/data";
import "@/app/globals.css";
import "lenis/dist/lenis.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-editorial",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-q952.onrender.com"),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Ashmeet Singh - Backend & AI Engineer",
    template: "%s | Ashmeet Singh",
  },
  description:
    "Backend & AI Engineer building conversational AI agents, AI security applications, and distributed market-data platforms.",
  keywords: [
    "Ashmeet Singh",
    "Backend & AI Engineer",
    "Python",
    "FastAPI",
    "Rust",
    "Spring Boot",
    "Next.js",
    "LLM Applications",
    "GTBIT",
    "Delhi",
  ],
  openGraph: {
    title: "Ashmeet Singh - Backend & AI Engineer",
    description:
      "CREDGEN, GuardRails 2.0, and STOCK_BROKER — conversational AI, AI security, and distributed market-data systems.",
    url: "https://portfolio-q952.onrender.com",
    siteName: "Ashmeet Singh",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashmeet Singh - Backend & AI Engineer",
    description:
      "Backend & AI Engineer — CREDGEN, GuardRails 2.0, and STOCK_BROKER.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0d0e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.school,
    },
    knowsAbout: [
      "Python",
      "FastAPI",
      "Flask",
      "Rust",
      "Spring Boot",
      "LLM Integration",
      "AI Security",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    sameAs: profile.socials
      .filter((link) => link.href.startsWith("http"))
      .map((link) => link.href),
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SiteProviders>
          <Script id="person-schema" type="application/ld+json">
            {JSON.stringify(personSchema)}
          </Script>
          {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? (
            <Script
              async
              defer
              data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
              src="https://plausible.io/js/script.js"
              strategy="afterInteractive"
            />
          ) : null}
          <ScrollProgress />
          <GrainOverlay />
          <a
            href="#main"
            className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-button border border-accent bg-background px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-accent transition focus:translate-y-0"
          >
            Skip to content
          </a>
          <Navbar />
          <CommandPalette />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </SiteProviders>
      </body>
    </html>
  );
}
