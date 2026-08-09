import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Quicksand, Montserrat } from "next/font/google";
import Script from "next/script";
import { LocaleTransitionProvider } from "@/components/locale-transition-provider";
import { GTM_ID } from "@/lib/gtm";
import "./globals.css";

const DEFAULT_OG_IMAGE = "/og-uplink-studio.png";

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
  display: "optional",
  preload: false,
  adjustFontFallback: true,
});


const montserrat = Montserrat({
  variable: "--font-cyrillic-display",
  subsets: ["cyrillic", "latin", "latin-ext"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com"),
  title: "Uplink Studio — Web Design & Development Agency",
  description: "High-converting websites, landing pages, online stores and custom web applications for growing businesses. Design, development, SEO and launch support.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "/en",
    siteName: "Uplink Studio",
    title: "Uplink Studio — Web Design & Development Agency",
    description: "High-converting websites, landing pages, online stores and custom web applications for growing businesses. Design, development, SEO and launch support.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Uplink Studio logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Uplink Studio — Web Design & Development Agency",
    description: "High-converting websites, landing pages, online stores and custom web applications for growing businesses. Design, development, SEO and launch support.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const GTM_CONSENT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted'
});
try {
  var savedConsent = window.localStorage.getItem('cookie-consent');
  if (savedConsent) {
    var consent = JSON.parse(savedConsent);
    var ads = consent && consent.marketing ? 'granted' : 'denied';
    var analytics = consent && consent.statistics ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: ads,
      analytics_storage: analytics,
      ad_user_data: ads,
      ad_personalization: ads,
      functionality_storage: 'granted',
      security_storage: 'granted'
    });
  }
} catch (e) {}
`;

const GTM_SCRIPT = `
(function(w,d,s,l,i){
  var loaded=false;
  function load(){
    if(loaded)return;
    loaded=true;
    w[l]=w[l]||[];
    w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
    var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
    j.async=true;
    j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
    f.parentNode.insertBefore(j,f);
  }
  var timer=w.setTimeout(load,10000);
  function loadOnIntent(){w.clearTimeout(timer);load();}
  w.addEventListener('pointerdown',loadOnIntent,{once:true,passive:true});
  w.addEventListener('keydown',loadOnIntent,{once:true,passive:true});
  w.addEventListener('touchstart',loadOnIntent,{once:true,passive:true});
})(window,document,'script','dataLayer','${GTM_ID}');
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localeFromHeader = (await headers()).get("x-next-intl-locale") ?? "en";

  return (
    <html
      lang={localeFromHeader}
      className={`${quicksand.variable} ${geistSans.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        <Script
          id="gtm-consent-mode"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: GTM_CONSENT_SCRIPT }}
        />
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: GTM_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <LocaleTransitionProvider>{children}</LocaleTransitionProvider>
      </body>
    </html>
  );
}
