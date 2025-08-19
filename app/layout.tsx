import "../styles/globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "Aurel Transfers | Luxury Chauffeur Services",
    template: "%s | Aurel Transfers",
  },
  description:
    "Premium chauffeur & airport transfers with real-time pricing and luxury fleet.",
  metadataBase: new URL("https://www.aureltransfers.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://www.aureltransfers.com/",
    title: "Aurel Transfers | Luxury Chauffeur Services",
    description:
      "Premium chauffeur & airport transfers with real-time pricing and luxury fleet.",
    siteName: "Aurel Transfers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurel Transfers | Luxury Chauffeur Services",
    description:
      "Premium chauffeur & airport transfers with real-time pricing and luxury fleet.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-brand-black text-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-electric-blue text-white px-4 py-2 rounded"
        >
          Skip to content
        </a>
        <Navbar />
        <Script
          id="org-ld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Aurel Transfers",
              url: "https://www.aureltransfers.com",
              logo: "https://www.aureltransfers.com/logo.png",
              sameAs: [
                "https://www.linkedin.com/company/aurel-transfers",
                "https://x.com/aureltransfers",
              ],
            }),
          }}
        />
        <div id="main" className="pt-20 flex-1 flex flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
