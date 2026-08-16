import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import ClickSparkProvider from "@/components/ClickSparkProvider";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { site } from "@/data/site";
import { hasCvPdf } from "@/lib/assets";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["500", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    title: site.title,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const cvAvailable = hasCvPdf();

  return (
    <html lang="en-GB" className={`${sourceSans.variable} ${cormorant.variable} h-full`}>
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd />
        <ClickSparkProvider>
          <Navbar cvAvailable={cvAvailable} />
          {children}
          <Footer />
        </ClickSparkProvider>
      </body>
    </html>
  );
}
