import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { site } from "@/config/site";
import { img } from "@/config/images";
import { SmoothScroll } from "@/components/core/SmoothScroll";
import { Preloader } from "@/components/core/Preloader";
import { Cursor } from "@/components/core/Cursor";
import { Reveals } from "@/components/core/Reveals";

const title = "Lamor Office — внешний production-отдел для дизайнеров интерьера";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Lamor Office" },
  description: site.description,
  keywords: [
    "3D-визуализация интерьера",
    "рабочие чертежи",
    "3D-тур",
    "сметы и спецификации",
    "аутсорс для дизайнеров интерьера",
    "визуализация Казахстан",
    "Алматы",
    "Астана",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_KZ",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: `${img.hero.src}&w=1200&h=630`, width: 1200, height: 630, alt: img.hero.alt }],
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1d1c1a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  areaServed: { "@type": "Country", name: "Kazakhstan" },
  ...(site.phone ? { telephone: site.phone } : {}),
  ...(site.email ? { email: site.email } : {}),
  ...(site.instagram ? { sameAs: [site.instagram] } : {}),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Услуги",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D-визуализация интерьеров" }, price: "2500", priceCurrency: "KZT", description: "за м²" },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D-туры" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Рабочие чертежи" }, price: "1500", priceCurrency: "KZT", description: "за м²" },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Сметы и спецификации" } },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Перейти к содержанию
        </a>
        <Preloader />
        <SmoothScroll />
        <Reveals />
        {children}
        <Cursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
