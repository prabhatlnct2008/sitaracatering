import type { Metadata, Viewport } from "next";
import { Fraunces, Mukta } from "next/font/google";
import { AREAS, SITE_NAME } from "@/lib/site";
import "./globals.css";

const display = Fraunces({ variable: "--font-display", subsets: ["latin"] });
const body = Mukta({
  variable: "--font-body",
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "700"],
});

const description =
  "Sitara Catering – caterers in South Delhi for weddings, birthday parties, pooja, house parties and corporate events. Serving Saket, Greater Kailash, Hauz Khas, Vasant Kunj, Defence Colony, Lajpat Nagar and nearby. Book on WhatsApp.";

export const metadata: Metadata = {
  title: "Sitara Catering | Caterers in South Delhi – Wedding, Party & Pooja Catering",
  description,
  keywords: [
    "caterers in South Delhi",
    "catering services South Delhi",
    "best caterers in South Delhi",
    "wedding caterers South Delhi",
    "birthday party catering South Delhi",
    "house party caterers South Delhi",
    "pooja catering South Delhi",
    "corporate catering South Delhi",
    "veg caterers South Delhi",
    "bulk food order South Delhi",
    "non veg caterers South Delhi",
    "chicken and mutton catering South Delhi",
    "bartender service South Delhi",
    "bartender for party South Delhi",
    "साउथ दिल्ली कैटरिंग",
    "चिकन मटन कैटरिंग",
    "बारटेंडर सेवा साउथ दिल्ली",
    ...AREAS.flatMap((a) => [`caterers in ${a}`, `catering services in ${a}`]),
  ],
  openGraph: {
    title: "Sitara Catering | Caterers in South Delhi",
    description,
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    images: ["/images/fresh-prep.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#7a1f1f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
