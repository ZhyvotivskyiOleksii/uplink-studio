import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import FloatingContactButton from "@/components/FloatingContactButton";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import CookieBanner from "@/components/CookieBannerV2";
import SiteFooter from "@/components/SiteFooter";
import { routing, type AppLocale } from "@/i18n/routing";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";
const defaultOgImage = "/og-uplink-studio.png";
const SHOW_EXIT_INTENT_POPUP = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LocaleLayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "seo" });
  const title = t("title");
  const description = t("description");
  const canonical = `/${locale}`;
  const alternateLanguages: Record<string, string> = Object.fromEntries(
    routing.locales.map((lang) => [lang, `/${lang}`])
  );

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical,
      languages: {
        ...alternateLanguages,
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "Uplink Studio",
      title,
      description,
      locale,
      alternateLocale: routing.locales.filter((lang) => lang !== locale),
      images: [
        {
          url: defaultOgImage,
          width: 1200,
          height: 630,
          alt: "Uplink Studio logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale as AppLocale);

  return (
    <NextIntlClientProvider>
      <div lang={locale} className="min-h-screen bg-[#07070d] text-white">
        <Navbar />
        <AnalyticsEvents />
        {children}
        <SiteFooter locale={locale as AppLocale} />

        <FloatingContactButton />
        <CookieBanner />
        {SHOW_EXIT_INTENT_POPUP && <ExitIntentPopup />}
      </div>
    </NextIntlClientProvider>
  );
}
