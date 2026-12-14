
import { Manrope, Inter } from "next/font/google";
import "./globals.css"; import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/layout/Scroll";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
;

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://supermarketrack.net"),
  title: "Supermarket Rack Manufacturer in Delhi NCR | Arya Insulation",
  description:
    "Arya Insulation supplies supermarket racks for grocery, hypermarket and departmental stores in Delhi NCR. Request a store layout and installation quote.",
  alternates: {
    canonical: "/",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://supermarketrack.net/#organization",
      name: "Arya Insulation Pvt. Ltd.",
      url: "https://supermarketrack.net/",
      description:
        "Manufacturer and supplier of supermarket racks, grocery racks, retail display racks, departmental store racks, wall display racks and commercial shelving solutions.",
    },
    {
      "@type": "WebSite",
      "@id": "https://supermarketrack.net/#website",
      url: "https://supermarketrack.net/",
      name: "Supermarket Rack Manufacturer",
      publisher: {
        "@id": "https://supermarketrack.net/#organization",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://supermarketrack.net/#webpage",
      url: "https://supermarketrack.net/",
      name: "Supermarket Rack Manufacturer in India",
      description:
        "Explore supermarket racks, grocery racks and retail display shelving solutions for supermarkets, grocery stores and departmental stores.",
      isPartOf: {
        "@id": "https://supermarketrack.net/#website",
      },
      about: {
        "@id": "https://supermarketrack.net/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body
        className={`${manrope.variable} ${inter.variable} antialiased`}
      >
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingContact />
          <MobileBottomNav/>
        </SmoothScroll>
      </body>
    </html>
  );
}
