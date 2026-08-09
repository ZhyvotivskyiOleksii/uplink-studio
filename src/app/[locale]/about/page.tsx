import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import AboutPageClient from "./about-page-client";
import { ABOUT_CONTENT } from "./about-content";

type AboutPageProps = { params: Promise<{ locale: string }> };

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";

function languageAlternates() {
  return Object.fromEntries(
    routing.locales.map((locale) => [locale, `${baseUrl}/${locale}/about`]),
  );
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale as AppLocale;
  const content = ABOUT_CONTENT[locale];
  const canonical = `${baseUrl}/${locale}/about`;
  const image = `${baseUrl}/image/about/studio-team.webp`;

  return {
    title: content.metadataTitle,
    description: content.metadataDescription,
    keywords: content.metadataKeywords,
    alternates: {
      canonical,
      languages: {
        ...languageAlternates(),
        "x-default": `${baseUrl}/${routing.defaultLocale}/about`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: content.metadataTitle,
      description: content.metadataDescription,
      siteName: "Uplink Studio",
      locale,
      images: [{ url: image, width: 1586, height: 992, alt: content.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadataTitle,
      description: content.metadataDescription,
      images: [image],
    },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale as AppLocale;
  const content = ABOUT_CONTENT[locale];
  setRequestLocale(locale);

  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: content.metadataTitle,
    description: content.metadataDescription,
    url: `${baseUrl}/${locale}/about`,
    inLanguage: locale,
    mainEntity: {
      "@type": "Organization",
      name: "Uplink Studio",
      url: baseUrl,
      logo: `${baseUrl}/icon.svg`,
      image: `${baseUrl}/image/about/studio-team.webp`,
      knowsAbout: ["Web design", "Web development", "E-commerce", "SaaS", "SEO", "Digital strategy"],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <AboutPageClient locale={locale} content={content} />
    </>
  );
}
