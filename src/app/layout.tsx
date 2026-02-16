import type { Metadata } from "next";
import { Cinzel, Noto_Serif_JP, Montserrat, Noto_Sans_JP } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileFixedCTA from "@/components/MobileFixedCTA";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

// フォント設定
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-heading-en",
  display: "swap",
  weight: ["400", "700"],
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  variable: "--font-heading-jp",
  display: "swap",
  weight: ["400", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-body-en",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-body-jp",
  display: "swap",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | カーコーティング専門`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "カーコーティング",
    "カーコーティング 相模原",
    "ガラスコーティング",
    "セラミックコーティング",
    "車 コーティング",
    "カーコーティング おすすめ",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | カーコーティング専門`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | カーコーティング専門`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${cinzel.variable} ${notoSerifJP.variable} ${montserrat.variable} ${notoSansJP.variable}`}
    >
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <MobileFixedCTA />
      </body>
    </html>
  );
}
