import type { Metadata } from "next";
import { headers } from "next/headers";
import { Playfair_Display, Inter, Prompt, Sarabun } from "next/font/google";
import { BUSINESS } from "@/lib/constants";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Thai display + body fonts. Playfair Display has NO Thai glyphs, so every
// Thai headline was silently falling back to the system font. Prompt carries
// the display weight for Thai; Sarabun handles Thai body text.
const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mylashhouse.com"),
  title: "Eyelash Extensions Chiang Mai · 100% Handmade · My Lash House",
  description:
    "Eyelash extensions in Chiang Mai from ฿590: 100% handmade fans by a certified artist with 7+ years, and a 3-day retouch guarantee. Open daily.",
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "lash extensions chiang mai",
    "eyelash extensions chiang mai",
    "lashes chiang mai",
    "lash lift chiang mai",
    "eyelash salon chiang mai",
    "san kamphaeng lash",
    "my lash house cnx",
    "ต่อขนตา",
    "ต่อขนตา เชียงใหม่",
    "ร้านต่อขนตา",
    "ลิฟติ้งขนตา",
    "ต่อขนตาแบบธรรมชาติ",
    "ต่อขนตาทรงบาร์บี้",
    "ทรงต่อขนตา",
    "handmade fan lashes",
  ],
  openGraph: {
    title: "Lash Extensions Chiang Mai · My Lash House",
    description:
      "Premium eyelash extensions in Chiang Mai, near Payap University. 100% handmade fans · Certified artist · 7+ years experience.",
    url: "https://mylashhouse.com",
    siteName: BUSINESS.fullName,
    locale: "en_TH",
    type: "website",
    images: [
      {
        url: "/images/service-mega.jpg",
        width: 1200,
        height: 1200,
        alt: "Mega volume lash extensions by My Lash House Chiang Mai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lash Extensions Chiang Mai · My Lash House",
    description:
      "Premium handmade lash extensions in Chiang Mai, near Payap University. Certified artist · 7+ yrs experience.",
    images: ["/images/service-mega.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://mylashhouse.com",
    languages: {
      en: "https://mylashhouse.com",
      th: "https://mylashhouse.com/th",
      "x-default": "https://mylashhouse.com",
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const pathname = hdrs.get("x-pathname") ?? "/";
  const htmlLang = pathname === "/th" || pathname.startsWith("/th/") ? "th" : "en";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": "https://mylashhouse.com/#business",
    name: BUSINESS.fullName,
    alternateName: ["My Lash House", "My Lash House ต่อขนตา เชียงใหม่", "My Lash House CNX", "ต่อขนตา My Lash House"],
    description: BUSINESS.description,
    url: "https://mylashhouse.com",
    telephone: BUSINESS.phoneTel,
    knowsLanguage: ["en", "th"],
    areaServed: {
      "@type": "City",
      name: "Chiang Mai",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "89/117 Pruksa Ville, San Klang",
      addressLocality: "San Kamphaeng",
      addressRegion: "Chiang Mai",
      postalCode: "50130",
      addressCountry: "TH",
    },
    geo: {
      "@type": "GeoCoordinates",
      // Pulled directly from the Google Business Profile URL (Plus code Q2QW+4F San Klang).
      latitude: 18.7877843,
      longitude: 99.0435952,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "19:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating,
      reviewCount: BUSINESS.reviewCount,
      bestRating: 5,
    },
    priceRange: "฿590–฿1,590",
    image: "https://mylashhouse.com/images/service-wispy.jpg",
    logo: "https://mylashhouse.com/icon-512.png",
    founder: { "@id": "https://mylashhouse.com/#ying" },
    sameAs: [
      BUSINESS.instagramUrl,
      BUSINESS.facebookUrl,
      BUSINESS.tiktokUrl,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Lash Extension Services",
      itemListElement: [
        { name: "Classic 1:1", price: 590 },
        { name: "Natural Look", price: 790 },
        { name: "Hybrid", price: 990 },
        { name: "Classic Volume", price: 990 },
        { name: "Light Volume", price: 1090 },
        { name: "Mega Volume", price: 1190 },
        { name: "Wet Look", price: 1290 },
        { name: "Russian Volume", price: 1390 },
        { name: "Wispy Volume", price: 1490 },
        { name: "Strip Lash", price: 1590 },
      ].map(({ name, price }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "THB",
          price,
        },
      })),
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does My Lash House offer a guarantee on lash extensions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, every set comes with a 3-day retouch guarantee. If lashes show abnormal shedding within 3 days due to glue failure, retouching is free. The guarantee does not cover loss caused by rubbing the lashes, getting them wet within the first 2 hours, or using oil-based cleansers (use water-based only).",
        },
      },
      {
        "@type": "Question",
        name: "How much do lash extensions cost at My Lash House Chiang Mai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Lash extension prices range from 590 THB for Classic 1:1 to 1,590 THB for Strip Lash. Color lashes add-on available for 150–300 THB. Each set is custom designed during your appointment.",
        },
      },
      {
        "@type": "Question",
        name: "Where is My Lash House located in Chiang Mai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "My Lash House is a private studio in San Klang, near Payap University in Chiang Mai, about 10 minutes from the city center. Official address: 89/117 Pruksa Ville, San Klang, San Kamphaeng District, Chiang Mai 50130, Thailand.",
        },
      },
      {
        "@type": "Question",
        name: "Does My Lash House use premade or handmade fans?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "My Lash House exclusively uses 100% handmade fans. Every set is custom-crafted by a certified eyelash artist with 7+ years of experience.",
        },
      },
      {
        "@type": "Question",
        name: "How do I book an appointment at My Lash House?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can book via Instagram DM (@my_lash_house.cnx), WhatsApp (+66 85 474 7314), or call 085-474-7314. The studio is open daily from 10 AM to 7 PM.",
        },
      },
      {
        "@type": "Question",
        name: "What lash styles are available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Available styles include Classic 1:1, Natural Look, Hybrid, Classic Volume, Light Volume, Mega Volume, Wet Look, Russian Volume, Wispy Volume, and Strip Lash. Color lashes can be added to any set as an accent.",
        },
      },
    ],
  };

  return (
    <html
      lang={htmlLang}
      className={`${playfair.variable} ${inter.variable} ${prompt.variable} ${sarabun.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        {children}
      </body>
    </html>
  );
}
