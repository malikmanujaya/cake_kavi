import type { Metadata, Viewport } from "next";
import { Anton, Noto_Sans_Sinhala, Plus_Jakarta_Sans, Yellowtail } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { shop } from "@/data/shop";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "block" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const yellowtail = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "block" });
const sinhala = Noto_Sans_Sinhala({ subsets: ["sinhala"], weight: ["500", "700"], variable: "--font-sinhala", display: "swap" });

const SITE = "https://cakekavi-codemithuru.flavora-restaurant.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${shop.name} · Cakes delivered in Colombo`, template: `%s · ${shop.name}` },
  description:
    "Birthday, wedding and custom cakes from Nugegoda. Order online, pay on delivery, same-day delivery in Colombo.",
  openGraph: {
    title: `${shop.name} · ${shop.tagline}`,
    description: "Birthday, wedding and custom cakes. Order online, pay on delivery.",
    type: "website",
    images: ["/cakes/rainbow-slice.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#C65A6E", viewportFit: "cover" };

/** Tells search engines (and AI search) what this business is. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: shop.name,
  slogan: shop.tagline,
  url: SITE,
  telephone: "+" + shop.whatsapp,
  servesCuisine: "Cakes",
  priceRange: "Rs. 2,200 – Rs. 49,500",
  address: { "@type": "PostalAddress", streetAddress: "41 High Level Road", addressLocality: "Nugegoda", addressCountry: "LK" },
  openingHours: "Mo-Su 09:00-20:00",
  areaServed: ["Colombo", "Gampaha", "Kalutara", "Kandy", "Galle", "Kurunegala"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${jakarta.variable} ${yellowtail.variable} ${sinhala.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
