"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { routing, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useLocaleTransition } from "@/components/locale-transition-provider";

const languageLabels: Record<AppLocale, string> = {
  en: "EN",
  uk: "UA",
  ru: "RU",
  pl: "PL",
};

function buildLocalizedPath(pathname: string, nextLocale: AppLocale) {
  const segments = pathname.split("/").filter(Boolean);
  const maybeLocale = segments[0] as AppLocale | undefined;

  if (maybeLocale && routing.locales.includes(maybeLocale)) {
    segments[0] = nextLocale;
  } else {
    segments.unshift(nextLocale);
  }

  return `/${segments.join("/")}`;
}

interface LanguageSwitcherProps {
  compact?: boolean;
}

export default function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const currentLocale = useLocale() as AppLocale;
  const { navigate } = useLocaleTransition();
  const pathname = usePathname();

  const onLanguageChange = (nextLocale: AppLocale) => {
    const nextPath = buildLocalizedPath(pathname, nextLocale);
    navigate(nextPath);
  };

  return (
    <div
      className={
        compact
          ? "flex items-center gap-3"
          : "ml-4 flex min-w-[170px] items-center gap-3 border-l border-white/10 pl-5"
      }
    >
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full border border-white/20 text-white/75",
          compact ? "h-6 w-6" : "h-7 w-7 bg-white/[0.03]"
        )}
      >
        <Globe size={compact ? 12 : 14} />
      </span>
      {routing.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => onLanguageChange(locale)}
          className={cn(
            "cursor-pointer rounded-full px-2.5 py-1 text-sm font-bold tracking-wide transition-all focus:outline-none",
            currentLocale === locale
              ? "bg-primary/15 text-primary shadow-[0_0_14px_rgba(168,85,247,0.3)]"
              : "text-white/55 hover:bg-white/[0.05] hover:text-white"
          )}
        >
          {languageLabels[locale]}
        </button>
      ))}
    </div>
  );
}
