import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Instrument_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import LenisProvider from "@/providers/LenisProvider";
import { site, contact, social } from "@/lib/config";

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif-face",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: "Angela Sophia | Psicóloga en Pereira, Risaralda",
  description:
    "Psicóloga en Pereira, Risaralda | Angela Sophia. Terapia individual y online para ansiedad, depresión, autoestima. Especializada en acompañamiento emocional para adultos y adolescentes. ¡Agenda tu cita!",
  keywords: [
    "psicóloga en Pereira",
    "psicología Pereira",
    "terapia psicológica Risaralda",
    "salud mental Pereira",
    "psicoterapia",
    "ansiedad",
    "depresión",
    "autoestima",
    "terapia online",
    "acompañamiento emocional",
    "bienestar mental",
  ],
  authors: [{ name: "Angela Sophia" }],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon.png", type: "image/png" },
    ],
    apple: "/assets/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: "Angela Sophia Psicología",
    title: "Angela Sophia | Psicóloga en Pereira, Risaralda",
    description:
      "Terapia psicológica profesional en Pereira. Especializada en acompañamiento emocional para adultos y adolescentes. Agenda tu cita.",
    images: [{ url: "/assets/profile-image.jpg", width: 700, height: 1225, alt: "Angela Sophia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Angela Sophia | Psicóloga en Pereira, Risaralda",
    description:
      "Terapia psicológica profesional en Pereira. Especializada en acompañamiento emocional para adultos y adolescentes.",
    images: ["/assets/profile-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#eae7e0",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Angela Sophia",
  jobTitle: "Psicóloga",
  description:
    "Psicóloga profesional en Pereira, Risaralda. Especializada en acompañamiento emocional para adultos y adolescentes.",
  url: site.domain,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pereira",
    addressRegion: "Risaralda",
    addressCountry: "CO",
  },
  telephone: contact.phone,
  email: contact.email,
  sameAs: [social.instagram, social.tiktok, social.whatsapp],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${instrument.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider />
        {children}
        <GoogleAnalytics gaId={site.gaId} />
      </body>
    </html>
  );
}
