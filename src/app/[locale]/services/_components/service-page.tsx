import type { Metadata } from "next";
import ServiceShowcase from "./service-showcase";
import { getServiceContent, serviceSlugs, type ServiceSlug } from "../_data/service-content";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";
const locales = ["en", "ru", "uk", "pl"] as const;

export function getServiceMetadata(locale: string, service: ServiceSlug): Metadata {
  const content = getServiceContent(locale, service);
  const path = `/${locale}/services/${service}`;

  return {
    metadataBase: new URL(baseUrl),
    title: content.meta.title,
    description: content.meta.description,
    keywords: content.meta.keywords,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((language) => [language, `/${language}/services/${service}`])),
        "x-default": `/en/services/${service}`,
      },
    },
    openGraph: {
      type: "website",
      url: path,
      title: content.meta.title,
      description: content.meta.description,
      siteName: "Uplink Studio",
      locale,
      images: [{ url: content.image, alt: content.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
      images: [content.image],
    },
  };
}

export function ServicePage({ locale, service }: { locale: string; service: ServiceSlug }) {
  const content = getServiceContent(locale, service);
  const url = `${baseUrl}/${locale}/services/${service}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.name,
    description: content.meta.description,
    url,
    provider: {
      "@type": "Organization",
      name: "Uplink Studio",
      url: baseUrl,
    },
    areaServed: ["Europe", "Worldwide"],
    serviceType: content.name,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <ServiceShowcase locale={locale} service={service} content={content} />
    </>
  );
}

export { serviceSlugs };
