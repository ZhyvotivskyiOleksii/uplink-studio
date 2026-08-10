import Link from "next/link";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { SiFacebook, SiInstagram, SiTiktok, SiYoutube } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { FACEBOOK_URL, INSTAGRAM_URL, TELEGRAM_URL } from "@/lib/contact-links";
import type { AppLocale } from "@/i18n/routing";

const COPY = {
  en: {
    tagline: "Premium websites, landing pages, online stores and web applications for businesses that want to grow without looking like everyone else.",
    cta: "Start a project",
    columns: {
      main: "Main",
      services: "Services",
      industries: "Industries",
      company: "Studio",
      contact: "Contact",
    },
    links: {
      home: "Home",
      landing: "Landing Page",
      website: "Corporate website",
      store: "Online store",
      webapp: "Web App / SaaS",
      support: "Technical support",
      integrations: "Integrations & Bots",
      ecommerce: "E-commerce",
      food: "Food & HoReCa",
      beauty: "Beauty & Wellness",
      construction: "Construction & Real Estate",
      education: "Education",
      healthcare: "Healthcare",
      saas: "IT & SaaS",
      finance: "Finance & Consulting",
      about: "About",
      agencies: "For agencies",
      blog: "Blog",
    },
    note: "Design • development • SEO • launch support",
    rights: "All rights reserved.",
    socialTitle: "Follow Uplink Studio",
    socialSoon: "Coming soon",
  },
  ru: {
    tagline: "Премиальные сайты, лендинги, интернет-магазины и веб-приложения для бизнеса, который хочет расти и выглядеть сильнее конкурентов.",
    cta: "Начать проект",
    columns: {
      main: "Главное",
      services: "Услуги",
      industries: "Отрасли",
      company: "Студия",
      contact: "Контакты",
    },
    links: {
      home: "Главная",
      landing: "Лендинг",
      website: "Корпоративный сайт",
      store: "Интернет-магазин",
      webapp: "Web App / SaaS",
      support: "Техподдержка",
      integrations: "Интеграции и боты",
      ecommerce: "E-commerce",
      food: "Рестораны и HoReCa",
      beauty: "Красота и здоровье",
      construction: "Строительство и недвижимость",
      education: "Образование",
      healthcare: "Медицина",
      saas: "IT & SaaS",
      finance: "Финансы и консалтинг",
      about: "О нас",
      agencies: "Для агентств",
      blog: "Блог",
    },
    note: "Дизайн • разработка • SEO • запуск",
    rights: "Все права защищены.",
    socialTitle: "Uplink Studio в соцсетях",
    socialSoon: "Скоро",
  },
  uk: {
    tagline: "Преміальні сайти, лендінги, інтернет-магазини та вебзастосунки для бізнесу, який хоче зростати й виглядати сильніше конкурентів.",
    cta: "Почати проєкт",
    columns: {
      main: "Головне",
      services: "Послуги",
      industries: "Галузі",
      company: "Студія",
      contact: "Контакти",
    },
    links: {
      home: "Головна",
      landing: "Лендінг",
      website: "Корпоративний сайт",
      store: "Інтернет-магазин",
      webapp: "Web App / SaaS",
      support: "Техпідтримка",
      integrations: "Інтеграції та боти",
      ecommerce: "E-commerce",
      food: "Ресторани та HoReCa",
      beauty: "Краса та здоровʼя",
      construction: "Будівництво та нерухомість",
      education: "Освіта",
      healthcare: "Медицина",
      saas: "IT & SaaS",
      finance: "Фінанси та консалтинг",
      about: "Про нас",
      agencies: "Для агенцій",
      blog: "Блог",
    },
    note: "Дизайн • розробка • SEO • запуск",
    rights: "Усі права захищено.",
    socialTitle: "Uplink Studio у соцмережах",
    socialSoon: "Незабаром",
  },
  pl: {
    tagline: "Premium strony internetowe, landing page, sklepy online i aplikacje webowe dla firm, które chcą rosnąć i wyglądać mocniej od konkurencji.",
    cta: "Rozpocznij projekt",
    columns: {
      main: "Główne",
      services: "Usługi",
      industries: "Branże",
      company: "Studio",
      contact: "Kontakt",
    },
    links: {
      home: "Strona główna",
      landing: "Landing Page",
      website: "Strona firmowa",
      store: "Sklep internetowy",
      webapp: "Web App / SaaS",
      support: "Wsparcie techniczne",
      integrations: "Integracje i boty",
      ecommerce: "E-commerce",
      food: "Restauracje i HoReCa",
      beauty: "Beauty & Wellness",
      construction: "Budownictwo i nieruchomości",
      education: "Edukacja",
      healthcare: "Medycyna",
      saas: "IT & SaaS",
      finance: "Finanse i konsulting",
      about: "O nas",
      agencies: "Dla agencji",
      blog: "Blog",
    },
    note: "Projektowanie • tworzenie • SEO • wdrożenie",
    rights: "Wszelkie prawa zastrzeżone.",
    socialTitle: "Uplink Studio w social mediach",
    socialSoon: "Wkrótce",
  },
} satisfies Record<AppLocale, {
  tagline: string;
  cta: string;
  columns: { main: string; services: string; industries: string; company: string; contact: string };
  links: Record<string, string>;
  note: string;
  rights: string;
  socialTitle: string;
  socialSoon: string;
}>;

const SOCIAL_PROFILES = [
  { name: "YouTube", handle: "@uplinkstudio", Icon: SiYoutube, accent: "#ff4d5d" },
  { name: "TikTok", handle: "@uplinkstudio", Icon: SiTiktok, accent: "#74f7ed" },
  { name: "Instagram", handle: "@uplink_webstudio", Icon: SiInstagram, accent: "#d981ff", href: INSTAGRAM_URL },
  { name: "Facebook", handle: "Uplink Studio", Icon: SiFacebook, accent: "#77a7ff", href: FACEBOOK_URL },
  { name: "LinkedIn", handle: "/company/uplink-studio", Icon: FaLinkedinIn, accent: "#68b8ff" },
] as const;

const MAIN_LINKS = [["home", ""]] as const;

const SERVICE_LINKS = [
  ["landing", "/services/landing"],
  ["website", "/services/website"],
  ["store", "/services/store"],
  ["webapp", "/services/webapp"],
  ["support", "/services/support"],
  ["integrations", "/services/integrations"],
] as const;

const INDUSTRY_LINKS = [
  ["ecommerce", "/industries/ecommerce"],
  ["food", "/industries/food-horeca"],
  ["beauty", "/industries/beauty-wellness"],
  ["construction", "/industries/construction-real-estate"],
  ["education", "/industries/education"],
  ["healthcare", "/industries/healthcare"],
  ["saas", "/industries/it-saas"],
  ["finance", "/industries/finance-consulting"],
] as const;

const COMPANY_LINKS = [
  ["about", "/about"],
  ["agencies", "/agencies"],
  ["blog", "/blog"],
] as const;

function LogoMark() {
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.045] shadow-[0_22px_70px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
      <span className="absolute right-[4px] top-[2px] select-none font-display text-[54px] font-black leading-none text-primary drop-shadow-[0_0_18px_rgba(168,85,247,0.5)] [clip-path:polygon(0%_0%,100%_0%,100%_45%,95%_50%,100%_55%,100%_100%,0%_100%,0%_55%,5%_50%,0%_45%)]">
        U
      </span>
      <span className="absolute bottom-[2px] left-[4px] select-none font-display text-[54px] font-black leading-none text-white mix-blend-difference [clip-path:polygon(0%_0%,100%_0%,100%_45%,95%_50%,100%_55%,100%_100%,0%_100%,0%_55%,5%_50%,0%_45%)]">
        S
      </span>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex w-fit items-center gap-2 py-1 text-[15px] font-semibold text-white/48 transition-colors duration-200 hover:text-white"
    >
      <span className="absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#a855f7] opacity-0 shadow-[0_0_16px_rgba(168,85,247,0.8)] transition-opacity duration-200 group-hover:opacity-100" />
      <span>{children}</span>
      <ArrowUpRight size={13} className="text-white/24 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
    </Link>
  );
}

function LinkColumn({
  title,
  links,
  locale,
  copy,
}: {
  title: string;
  links: readonly (readonly [string, string])[];
  locale: AppLocale;
  copy: (typeof COPY)[AppLocale];
}) {
  return (
    <div className="min-w-0">
      <h3 className="mb-5 text-[11px] font-black uppercase tracking-[0.26em] text-white/50">{title}</h3>
      <nav className="flex flex-col gap-2.5">
        {links.map(([key, href]) => (
          <FooterLink key={key} href={`/${locale}${href}`}>
            {copy.links[key as keyof typeof copy.links]}
          </FooterLink>
        ))}
      </nav>
    </div>
  );
}

export default function SiteFooter({ locale }: { locale: AppLocale }) {
  const copy = COPY[locale] ?? COPY.en;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden rounded-t-[2.25rem] border-t border-white/[0.07] bg-[#040409] md:rounded-t-[4rem]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.18),transparent_64%)] blur-2xl" />
        <div className="absolute -right-36 -top-24 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.28),transparent_66%)] blur-2xl" />
        <div className="absolute left-1/2 top-0 h-40 w-[78%] -translate-x-1/2 rounded-b-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.055),transparent_68%)] blur-xl" />
        <div className="absolute bottom-0 left-1/2 h-px w-[82%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/16 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/[0.04] via-[#12091f]/25 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1520px] px-6 py-10 md:px-10 lg:py-14">
        <div className="relative">
          <div className="grid gap-10 border-b border-white/[0.08] py-8 md:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_1fr_1.05fr_0.8fr] lg:gap-12 lg:py-10">
            <div className="min-w-0">
              <Link href={`/${locale}`} className="inline-flex items-center gap-4">
                <LogoMark />
                <span className="flex flex-col">
                  <span className="font-display text-3xl font-black leading-none tracking-[-0.05em] text-white">UPLINK</span>
                  <span className="font-display text-3xl font-black leading-none tracking-[-0.05em] text-white/28">STUDIO</span>
                </span>
              </Link>
              <p className="mt-5 max-w-sm text-sm font-semibold leading-7 text-white/46">{copy.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}#contact`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-black uppercase tracking-[0.1em] text-black shadow-[0_18px_50px_rgba(255,255,255,0.1)] transition-colors duration-200 hover:bg-[#ede9fe]"
                >
                  {copy.cta}
                  <ArrowUpRight size={15} />
                </Link>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-xs font-black uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:border-[#a855f7]/45 hover:bg-[#a855f7]/12"
                >
                  Telegram
                  <Send size={15} />
                </a>
              </div>
            </div>

            <LinkColumn title={copy.columns.main} links={MAIN_LINKS} locale={locale} copy={copy} />
            <LinkColumn title={copy.columns.services} links={SERVICE_LINKS} locale={locale} copy={copy} />
            <LinkColumn title={copy.columns.industries} links={INDUSTRY_LINKS} locale={locale} copy={copy} />

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
              <LinkColumn title={copy.columns.company} links={COMPANY_LINKS} locale={locale} copy={copy} />

              <div>
                <h3 className="mb-5 text-[11px] font-black uppercase tracking-[0.26em] text-white/50">{copy.columns.contact}</h3>
                <div className="flex flex-col gap-3">
                  <a
                    href="mailto:info@uplink-studio.com"
                    className="group inline-flex w-fit items-center gap-3 text-[15px] font-semibold text-white/48 transition-colors duration-200 hover:text-white"
                  >
                    <Mail size={16} className="text-white/30 group-hover:text-[#a855f7]" />
                    info@uplink-studio.com
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-fit items-center gap-3 text-[15px] font-semibold text-white/48 transition-colors duration-200 hover:text-white"
                  >
                    <Send size={16} className="text-white/30 group-hover:text-[#a855f7]" />
                    @up_techsupport
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-white/[0.08] py-7">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.26em] text-white/55">{copy.socialTitle}</h3>
              <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {SOCIAL_PROFILES.map(({ name, handle, Icon, accent, ...profile }) => {
                const content = (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-8 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full opacity-15 blur-2xl"
                      style={{ backgroundColor: accent }}
                    />
                    <span
                      className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-[18px]"
                      style={{ color: accent }}
                      aria-hidden="true"
                    >
                      <Icon />
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span className="block text-[13px] font-black text-white">{name}</span>
                      <span className="mt-0.5 block truncate text-[11px] font-semibold text-white/50">{handle}</span>
                    </span>
                    {"href" in profile ? (
                      <ArrowUpRight className="relative h-4 w-4 shrink-0 text-white/45" aria-hidden="true" />
                    ) : (
                      <span className="relative shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[8px] font-black uppercase tracking-[0.12em] text-white/45">
                        {copy.socialSoon}
                      </span>
                    )}
                  </>
                );

                return "href" in profile ? (
                  <a
                    key={name}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name}: ${handle}`}
                    className="relative flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] transition-colors hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                  key={name}
                  className="relative flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]"
                >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-5 pt-7 text-xs font-semibold text-white/50 md:flex-row md:items-center md:justify-between">
            <p>© {year} Uplink Studio. {copy.rights}</p>
            <p className="uppercase tracking-[0.24em] text-white/50">{copy.note}</p>
            <p className="uppercase tracking-[0.24em] text-white/50">uplink-studio.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
