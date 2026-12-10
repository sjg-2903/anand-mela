import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { PageViewTracker } from "@/components/Tracking";
import { analyticsConfig, eventConfig, siteUrl } from "@/config/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anandmela 2027 – A Celebration of Culture, Joy & Togetherness",
    template: "%s | Anandmela 2027",
  },
  description: eventConfig.description,
  applicationName: "Anandmela 2027",
  keywords: [
    "Anandmela 2027",
    "Anandmela",
    "Social Service Forum",
    "SSF",
    "Ahmedabad University",
    "AMSOM East Campus",
    "social impact",
    "mela",
    "Ahmedabad",
  ],
  authors: [{ name: "Social Service Forum, Ahmedabad University" }],
  openGraph: {
    title: "Anandmela 2027 – A Celebration of Culture, Joy & Togetherness",
    description: eventConfig.description,
    url: "/",
    siteName: "Anandmela 2027",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anandmela 2027 – Where Joy Finds Its Way",
    description: eventConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#254a87",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const ga = analyticsConfig.gaMeasurementId;

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,500;1,600&family=Poppins:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-cream font-sans text-brown antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main" className="min-h-[70vh] overflow-x-clip">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <PageViewTracker />
        {ga ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga)}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(
                ga,
              )},{send_page_view:false});`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
