import type { Metadata, Viewport } from "next";
import "./globals.css";
import FloatingAccessibility from "@/components/FloatingAccessibility";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieBanner from "@/components/CookieBanner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0E1116",
};

const SITE_URL = "https://www.okonskiperformance.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "09H8Fp9j_pBV_iTESnpnVpzSltRdGzM-1pJWfLb2Cas",
    other: {
      "msvalidate.01": "47FDDCB7AA1717EAF9517BCA1E703027",
    },
  },
  title: "Okonski Performance | ספורטתרפיה, שיקום והתאוששות באזור השרון והמרכז",
  description:
    "Okonski Performance בהובלת אופק אוקונסקי — ספורטתרפיה וטיפול גופני אישי באזור השרון והמרכז: טיפול בכאבים, בעיות אורטופדיות ושריר-שלד, שיקום פציעות ספורט, עיסויים, עיסוי ספורט, דיקור מערבי, כוסות רוח ורפואה משלימה.",
  keywords: [
    "Okonski Performance",
    "אופק אוקונסקי",
    "ספורטתרפיה",
    "ספורטתרפיה בשרון",
    "ספורטתרפיה במרכז",
    "ספורטתרפיסט בשרון",
    "ספורטתרפיסט במרכז",
    "טיפול בכאבים",
    "בעיות אורטופדיות",
    "בעיות שריר שלד",
    "שיקום פציעות ספורט",
    "עיסוי ספורט",
    "עיסויים רפואיים",
    "דיקור מערבי",
    "כוסות רוח",
    "רפואה משלימה",
    "תחזוקה והתאוששות",
    "שיפור תנועה וביצועים",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo-official.png",
    apple: "/logo-official.png",
  },
  openGraph: {
    title: "Okonski Performance | ספורטתרפיה ושיקום באזור השרון והמרכז",
    description:
      "טיפול גופני אישי, שיקום מפציעות וכאבים, תחזוקה והתאוששות ושיפור ביצועים באזור השרון והמרכז בהובלת אופק אוקונסקי.",
    url: SITE_URL,
    siteName: "Okonski Performance",
    locale: "he_IL",
    type: "website",
    images: [
      {
        url: "/method-treatment.jpg",
        width: 1376,
        height: 768,
        alt: "Okonski Performance — ספורטתרפיה ושיקום באזור השרון והמרכז",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Okonski Performance | ספורטתרפיה ושיקום באזור השרון והמרכז",
    description:
      "טיפול גופני אישי לספורטאים, למתאמנים ולאנשי קריירה באזור השרון והמרכז.",
    images: ["/method-treatment.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-heebo bg-[#0E1116] text-[#F4F6F9] antialiased">
        {children}
        <FloatingAccessibility />
        <FloatingWhatsApp />
        <CookieBanner />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
