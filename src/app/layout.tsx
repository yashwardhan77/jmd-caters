import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site-url";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-royal",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "JMD Events & Caters | Pure veg wedding catering in Jhalawar",
    template: "%s | JMD Events & Caters, Jhalawar",
  },
  description:
    "Pure veg catering for weddings and functions in Jhalawar, Kota, Bundi and Baran. Dal baati churma, live chaat counters and full wedding buffets. Family-run, Housing Board, Jhalawar.",
  keywords: [
    "caterers in Jhalawar",
    "wedding catering Jhalawar",
    "dal baati churma caterer",
    "pure veg caterers Rajasthan",
    "catering Kota Bundi Baran",
    "JMD Caters",
  ],
  openGraph: {
    title: "JMD Events & Caters, Jhalawar",
    description: "Pure veg catering for weddings and functions in Jhalawar and nearby towns.",
    url: SITE_URL,
    siteName: "JMD Events & Caters",
    images: [{ url: "/images/hero_wedding_catering.jpg", width: 1200, height: 630, alt: "JMD Events & Caters" }],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased bg-[#FAF6F0] text-[#1E1A1A]">
        {children}
      </body>
    </html>
  );
}
