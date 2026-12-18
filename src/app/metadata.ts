import { Metadata } from "next";
import { SITE_URL } from "@/lib/config";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cash 4 Shirts | Sell Vintage Harley & Concert T-Shirts for Cash",
    template: "%s | Cash 4 Shirts",
  },
  description:
    "Sell vintage 1970s–1990s Harley-Davidson, classic rock, metal, and concert t-shirts for direct cash. Fast fair offers, free prepaid shipping nationwide, and cash pickup in Indiana & Florida.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "sell vintage harley davidson shirts",
    "sell vintage concert t-shirts",
    "sell old band tees for cash",
    "3D Emblem Harley shirt value",
    "single-stitch t-shirt buyers",
    "sell vintage t-shirts by mail prepaid shipping",
    "sell vintage shirts Indianapolis",
    "sell vintage Harley shirts Florida",
    "estate vintage t-shirt collection buyers",
  ],
  authors: [{ name: "Cash 4 Shirts" }],
  openGraph: {
    title: "Cash 4 Shirts | Sell Vintage Harley & Concert T-Shirts for Cash",
    description:
      "Turn your vintage 1970s–1990s Harley-Davidson and band t-shirts into fast cash. Free prepaid shipping nationwide plus in-person cash pickup in Indiana & Florida.",
    url: SITE_URL,
    type: "website",
    locale: "en_US",
    siteName: "Cash 4 Shirts",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Cash 4 Shirts - Sell Vintage Harley & Concert T-Shirts for Cash",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cash 4 Shirts | Sell Vintage Harley & Concert T-Shirts",
    description:
      "Direct cash buyouts for 1970s–1990s Harley-Davidson & concert tees. Free prepaid shipping nationwide + cash pickup in Indiana & Florida.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};
