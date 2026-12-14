import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SpaceMS – Premium Office Furniture & Workspace Solutions | Space Management Systems",
    template: "%s | SpaceMS – Space Management Systems",
  },
  description: site.description,
  keywords: [
    "office furniture India",
    "office furniture manufacturer Bangalore",
    "workstations",
    "height adjustable table",
    "executive furniture",
    "conference tables",
    "ergonomic chairs",
    "soft seating",
    "office storage",
    "SpaceMS",
  ],
  openGraph: {
    type: "website",
    siteName: "SpaceMS – Space Management Systems",
    locale: "en_IN",
    url: site.url,
    title: "SpaceMS – Spaces That Inspire. Workplaces That Perform.",
    description: site.description,
    images: [{ url: "/assets/hero/open-office-architectural.webp", width: 2000, height: 1333, alt: "Modern office interior" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#202522",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: ["SpaceMS", "Space Management Systems"],
  url: site.url,
  logo: `${site.url}/assets/logo/spacems-logo.svg`,
  email: site.contact.email,
  telephone: site.contact.phone,
  foundingDate: "2012",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sy. No. 14/2, Bilwardahalli Village, Gottigere, Jigani Hobli, Anekal (TK)",
    addressLocality: "Bangalore",
    postalCode: "560083",
    addressCountry: "IN",
  },
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={montserrat.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
