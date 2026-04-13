import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono, Quicksand, Montserrat } from "next/font/google";
import { LocaleTransitionProvider } from "@/components/locale-transition-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

// Кириличний шрифт для uk/ru локалей — повна підтримка Cyrillic + Black вага
const montserrat = Montserrat({
  variable: "--font-cyrillic-display",
  subsets: ["cyrillic", "latin"],
  weight: ["700", "800", "900"],
  display: "optional",
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Uplink Studio",
  description: "iGaming web development and marketing studio",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localeFromHeader = (await headers()).get("x-next-intl-locale") ?? "en";

  return (
    <html
      lang={localeFromHeader}
      className={`${quicksand.variable} ${geistSans.variable} ${geistMono.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocaleTransitionProvider>{children}</LocaleTransitionProvider>
      </body>
    </html>
  );
}
