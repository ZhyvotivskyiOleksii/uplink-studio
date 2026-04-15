import type { Metadata } from "next";
import Script from "next/script";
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
  weight: ["900"],
  display: "swap",
  preload: true,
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
        <Script
          src="https://uplink-chat.com/widget.js?key=a62922d37a2b41429e8c073d2f61b221722bb569bdcb1ee8635e197cb8d25045"
          data-brand="Uplink Chat"
          data-color="#7c3aed"
          data-position="left"
          data-welcome="Hi! 👋 How can we help?"
          data-subtitle="Ask us anything"
          data-reply-time="Usually replies in minutes"
          data-telegram="https://t.me/your_bot"
          data-whatsapp="https://wa.me/380001234567"
          data-viber="viber://chat?number=380001234567"
          data-instagram="https://instagram.com/your_page"
          data-email="hello@example.com"
          data-lang="auto"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
