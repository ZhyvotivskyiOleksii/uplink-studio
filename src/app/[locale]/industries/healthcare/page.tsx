import IndustryPage from "../_components/industry-page";
import { getIndustryMetadata } from "../_components/industry-content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getIndustryMetadata(locale, "healthcare", "healthcare");
}

export default async function HealthcarePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <IndustryPage locale={locale} industry="healthcare" />;
}
