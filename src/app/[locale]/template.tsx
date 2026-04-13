import LocaleTransition from "@/components/locale-transition";

export default function LocaleTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LocaleTransition>{children}</LocaleTransition>;
}
