import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import NavbarClient from "@/components/navbar-client";
import FloatingContactButton from "@/components/FloatingContactButton";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import { routing, type AppLocale } from "@/i18n/routing";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";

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
  const alternateLanguages: Record<string, string> = Object.fromEntries(
    routing.locales.map((lang) => [lang, `/${lang}`])
  );

  return {
    metadataBase: new URL(baseUrl),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...alternateLanguages,
        "x-default": `/${routing.defaultLocale}`,
      },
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
      <div className="min-h-screen bg-[#07070d] text-white">
        <NavbarClient />
        {children}

        <FloatingContactButton />
        <ExitIntentPopup />
      </div>
    </NextIntlClientProvider>
  );
}
