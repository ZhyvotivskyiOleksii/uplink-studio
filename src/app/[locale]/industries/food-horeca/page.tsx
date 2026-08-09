import IndustryPage from "../_components/industry-page";
import { getIndustryMetadata } from "../_components/industry-content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getIndustryMetadata(locale, "food", "food-horeca");
}

export default async function FoodHorecaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <IndustryPage locale={locale} industry="food" />;
}
