import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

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
  metadataBase: new URL("https://jmdcaters.com"),
  title: "JMD Events & Caters | Royal Wedding & Event Catering in Jhalawar, Rajasthan",
  description:
    "JMD Events & Caters - Premier luxury wedding catering, grand buffet feasts, authentic Rajasthani Dal Baati Churma, and live food counters in Jhalawar, Kota, and Hadoti region. Managed by Himmat Singh Hada, Vijay Singh Hada & Ajay Singh Khinchi.",
  keywords: [
    "JMD Caters",
    "JMD Events and Caters Jhalawar",
    "Best Caterers in Jhalawar",
    "Wedding Catering Rajasthan",
    "Catering in Kota Rajasthan",
    "Dal Baati Churma Caterer",
    "Live Chaat Counter Rajasthan",
    "Royal Wedding Buffet Caterer",
    "Vijay Singh Hada JMD",
    "Himmat Singh Hada Caters",
  ],
  authors: [{ name: "JMD Events & Caters" }],
  openGraph: {
    title: "JMD Events & Caters | Crafting Royal Celebrations & Flavors",
    description:
      "Premier luxury wedding catering & grand event dining in Jhalawar, Rajasthan. 500+ successful celebrations.",
    url: "https://jmdcaters.com",
    siteName: "JMD Events & Caters",
    images: [
      {
        url: "/images/hero_wedding_catering.jpg",
        width: 1200,
        height: 630,
        alt: "JMD Events and Caters Grand Buffet Setup",
      },
    ],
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
      <body className="min-h-screen flex flex-col antialiased bg-[#FAF6F0] text-[#1E1A1A] selection:bg-[#C9A84C] selection:text-[#3F0B0B]">
        {children}
      </body>
    </html>
  );
}
