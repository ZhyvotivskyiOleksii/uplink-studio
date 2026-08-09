import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceMetadata, ServicePage, serviceSlugs } from "../_components/service-page";
import { isServiceSlug } from "../_data/service-content";

type Props = { params: Promise<{ locale: string; service: string }> };

export function generateStaticParams() {
  return serviceSlugs.filter((service) => service !== "landing").map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, service } = await params;
  if (!isServiceSlug(service) || service === "landing") notFound();
  return getServiceMetadata(locale, service);
}

export default async function DynamicServicePage({ params }: Props) {
  const { locale, service } = await params;
  if (!isServiceSlug(service) || service === "landing") notFound();
  return <ServicePage locale={locale} service={service} />;
}
