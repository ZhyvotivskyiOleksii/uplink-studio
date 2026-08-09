"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Code2,
  FileCheck2,
  Gauge,
  Layers3,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  Workflow,
} from "lucide-react";

type Locale = "en" | "ru" | "uk" | "pl";

const COPY: Record<Locale, {
  heroKicker: string;
  heroTitle: string;
  heroAccent: string;
  heroText: string;
  volume: string;
  volumeSub: string;
  fromBrief: string;
  systemEyebrow: string;
  systemTitle: string;
  systemText: string;
  systemTags: string[];
  channelsEyebrow: string;
  channelsTitle: string;
  channelsText: string;
  channels: Array<{ title: string; text: string; tag: string }>;
  volumeEyebrow: string;
  volumeTitle: string;
  volumeText: string;
  wholesale: string;
  wholesaleText: string;
  safetyNote: string;
  compareTitle: string;
  inhouse: string;
  partner: string;
  faqs: Array<{ q: string; a: string }>;
}> = {
  ru: {
    heroKicker: "Web-production для Google Ads и Meta агентств",
    heroTitle: "САЙТЫ ПОД GOOGLE И META",
    heroAccent: "ОПТОМ ДЛЯ АГЕНТСТВ",
    heroText: "White-label производство лендингов и сайтов для агентств, медиабаинговых команд и performance-маркетологов. От 15 проектов в месяц — оптовая модель, выделенная команда и лучшие условия за единицу.",
    volume: "15+",
    volumeSub: "сайтов в месяц — оптовая ставка",
    fromBrief: "от брифа до готового сайта",
    systemEyebrow: "Не подрядчик, а производственная система",
    systemTitle: "ПРОДАВАЙТЕ БОЛЬШЕ САЙТОВ БЕЗ РОСТА ШТАТА",
    systemText: "Вы управляете рекламой и отношениями с клиентом. Мы незаметно закрываем структуру, дизайн, разработку, адаптацию, аналитику и QA под вашим брендом.",
    systemTags: ["#Google Ads", "#Meta Ads", "#white-label", "#15+ в месяц", "#NDA", "#фиксированный SLA"],
    channelsEyebrow: "Вертикали и рекламные сценарии",
    channelsTitle: "САЙТЫ ПОД КОНКРЕТНЫЙ ТРАФИК, А НЕ УНИВЕРСАЛЬНЫЙ ШАБЛОН",
    channelsText: "Структура, скорость, визуальная подача и аналитика зависят от источника трафика, оффера и уровня риска вертикали.",
    channels: [
      { title: "Google Ads", text: "Быстрые посадочные страницы с ясным intent-match, сильным оффером, формами и аналитикой конверсий.", tag: "Search / PMax" },
      { title: "Meta Ads", text: "Mobile-first страницы для холодной аудитории: эмоциональная подача, social proof и короткий путь к действию.", tag: "Facebook / Instagram" },
      { title: "White-hat ниши", text: "Локальные услуги, медицина, beauty, образование, недвижимость, e-commerce и B2B с устойчивой рекламной инфраструктурой.", tag: "Stable campaigns" },
      { title: "Sensitive verticals", text: "Лендинги, промо-страницы и продуктовые оболочки для чувствительных вертикалей — с отдельным процессом, конфиденциальностью и согласованными требованиями.", tag: "Sensitive verticals" },
    ],
    volumeEyebrow: "Экономика объёма",
    volumeTitle: "ОТ 15 САЙТОВ В МЕСЯЦ — ЦЕНА СТАНОВИТСЯ ОПТОВОЙ",
    volumeText: "Мы заранее резервируем производственную мощность, унифицируем передачу брифов и сокращаем операционные расходы. Поэтому агентство получает более низкую цену за сайт, предсказуемый срок и стабильное качество.",
    wholesale: "15+ / месяц",
    wholesaleText: "Индивидуальная оптовая ставка, приоритетная очередь, выделенный менеджер и единый SLA.",
    safetyNote: "Работаем с high-risk вертикалями только в рамках согласованного задания и применимых требований. Не обещаем и не предоставляем обход модерации рекламных платформ.",
    compareTitle: "СВОЯ КОМАНДА ИЛИ ГОТОВЫЙ WHITE-LABEL ПРОДАКШН?",
    inhouse: "Собственная команда",
    partner: "Uplink Studio",
    faqs: [
      { q: "Почему условия становятся выгоднее от 15 сайтов в месяц?", a: "При подтверждённом объёме мы резервируем команду и планируем загрузку заранее. Меньше времени уходит на продажи, онбординг и переключение между процессами — экономию закладываем в ставку агентства." },
      { q: "Клиент узнает, что сайт делали вы?", a: "Нет. Работаем white-label, подписываем NDA, используем согласованные каналы коммуникации и не размещаем проект в портфолио без разрешения." },
      { q: "Можно заказывать сайты под Google Ads и Meta Ads?", a: "Да. Проектируем страницы с учётом источника трафика, рекламного сообщения, мобильного поведения, аналитики и нужного целевого действия." },
      { q: "Работаете с sensitive verticals?", a: "Да, можем создавать дизайн и разработку для чувствительных направлений. Условия, юрисдикцию, контент и технические требования согласовываем до старта. Обход правил рекламных платформ не предоставляем." },
      { q: "Что происходит, если объём в следующем месяце меняется?", a: "План можно пересмотреть. Для регулярных партнёров фиксируем диапазон мощности и заранее согласовываем резерв на пиковые периоды." },
    ],
  },
  en: {
    heroKicker: "Web production for Google Ads and Meta agencies",
    heroTitle: "WEBSITES FOR GOOGLE ADS AND META ADS",
    heroAccent: "WHOLESALE FOR AGENCIES",
    heroText: "White-label landing page and website production for agencies, media-buying teams and performance marketers. From 15 projects per month: wholesale economics, a dedicated team and the best unit terms.",
    volume: "15+", volumeSub: "sites per month — wholesale rate", fromBrief: "from brief to production-ready site",
    systemEyebrow: "A production system, not another vendor", systemTitle: "SELL MORE WEBSITES WITHOUT GROWING HEADCOUNT", systemText: "You own media and client relationships. We quietly handle structure, design, development, responsiveness, analytics and QA under your brand.", systemTags: ["#Google Ads", "#Meta Ads", "#white-label", "#15+ monthly", "#NDA", "#fixed SLA"],
    channelsEyebrow: "Verticals and media scenarios", channelsTitle: "WEBSITES BUILT FOR THE TRAFFIC — NOT A GENERIC TEMPLATE", channelsText: "Structure, speed, visual language and analytics adapt to the traffic source, offer and vertical risk profile.",
    channels: [
      { title: "Google Ads", text: "Intent-matched landing pages with a focused offer, strong forms and conversion analytics.", tag: "Search / PMax" },
      { title: "Meta Ads", text: "Mobile-first experiences for cold audiences with emotion, proof and a short path to action.", tag: "Facebook / Instagram" },
      { title: "White-hat verticals", text: "Local services, healthcare, beauty, education, property, e-commerce and B2B.", tag: "Stable campaigns" },
      { title: "Sensitive verticals", text: "Landing pages, promos and product shells for sensitive verticals, handled through a separate confidential workflow.", tag: "Sensitive verticals" },
    ],
    volumeEyebrow: "Volume economics", volumeTitle: "FROM 15 SITES PER MONTH, THE RATE BECOMES WHOLESALE", volumeText: "We reserve capacity, standardize briefing and reduce operations. Your agency gets a lower unit price, predictable delivery and consistent quality.", wholesale: "15+ / month", wholesaleText: "Custom wholesale rate, priority queue, dedicated manager and a unified SLA.", safetyNote: "High-risk work is accepted only within an agreed scope and applicable requirements. We do not promise or provide ad-platform moderation bypasses.", compareTitle: "IN-HOUSE TEAM OR READY WHITE-LABEL PRODUCTION?", inhouse: "In-house team", partner: "Uplink Studio",
    faqs: [
      { q: "Why are rates better from 15 sites per month?", a: "Confirmed volume lets us reserve the team and plan capacity. Lower sales, onboarding and context-switching costs are reflected in your agency rate." },
      { q: "Will the client know you built the site?", a: "No. We work white-label, sign an NDA and never publish work without permission." },
      { q: "Can you build for Google Ads and Meta Ads?", a: "Yes. We align the page with the traffic source, ad message, mobile behavior, analytics and target action." },
      { q: "Do you work with sensitive verticals?", a: "Yes, subject to agreed jurisdiction, content and technical requirements. We do not provide platform-rule bypass services." },
      { q: "What if our monthly volume changes?", a: "The capacity plan can be adjusted. Regular partners can reserve a range and pre-book peak periods." },
    ],
  },
  uk: {
    heroKicker: "Web-production для Google Ads і Meta агенцій", heroTitle: "САЙТИ ДЛЯ GOOGLE ADS І META ADS", heroAccent: "ОПТОМ ДЛЯ АГЕНЦІЙ", heroText: "White-label виробництво лендингів і сайтів для агенцій, media-buying команд та performance-маркетологів. Від 15 проєктів на місяць — оптова модель і виділена команда.", volume: "15+", volumeSub: "сайтів на місяць — оптова ставка", fromBrief: "від брифу до готового сайту", systemEyebrow: "Виробнича система, а не підрядник", systemTitle: "ПРОДАВАЙТЕ БІЛЬШЕ САЙТІВ БЕЗ ЗРОСТАННЯ ШТАТУ", systemText: "Ви керуєте рекламою та клієнтом. Ми непомітно закриваємо структуру, дизайн, розробку, адаптацію, аналітику й QA під вашим брендом.", systemTags: ["#Google Ads", "#Meta Ads", "#white-label", "#15+ щомісяця", "#NDA", "#fixed SLA"], channelsEyebrow: "Вертикалі та рекламні сценарії", channelsTitle: "САЙТИ ПІД КОНКРЕТНИЙ ТРАФІК, А НЕ УНІВЕРСАЛЬНИЙ ШАБЛОН", channelsText: "Структура, швидкість, візуальна подача й аналітика залежать від джерела трафіку, оферу та ризику вертикалі.", channels: [
      { title: "Google Ads", text: "Посадкові сторінки з точним intent-match, сильним офером, формами й аналітикою.", tag: "Search / PMax" }, { title: "Meta Ads", text: "Mobile-first сторінки для холодної аудиторії, social proof і короткий шлях до дії.", tag: "Facebook / Instagram" }, { title: "White-hat ніші", text: "Локальні послуги, медицина, beauty, освіта, нерухомість, e-commerce та B2B.", tag: "Stable campaigns" }, { title: "Sensitive verticals", text: "Лендинги й промо для чутливих вертикалей з окремим конфіденційним процесом.", tag: "Sensitive verticals" },
    ], volumeEyebrow: "Економіка обсягу", volumeTitle: "ВІД 15 САЙТІВ НА МІСЯЦЬ — ЦІНА СТАЄ ОПТОВОЮ", volumeText: "Резервуємо потужність, стандартизуємо брифи й скорочуємо операційні витрати. Ви отримуєте нижчу ціну, прогнозований строк і стабільну якість.", wholesale: "15+ / місяць", wholesaleText: "Індивідуальна оптова ставка, пріоритетна черга, менеджер і єдиний SLA.", safetyNote: "High-risk проєкти беремо лише в межах погодженого завдання та чинних вимог. Не надаємо обхід модерації рекламних платформ.", compareTitle: "ВЛАСНА КОМАНДА ЧИ ГОТОВИЙ WHITE-LABEL ПРОДАКШН?", inhouse: "Власна команда", partner: "Uplink Studio", faqs: [
      { q: "Чому від 15 сайтів умови кращі?", a: "Підтверджений обсяг дозволяє резервувати команду й планувати завантаження, а економію закласти у ставку агенції." }, { q: "Клієнт дізнається про вас?", a: "Ні. Працюємо white-label, підписуємо NDA й не публікуємо проєкти без дозволу." }, { q: "Робите сайти під Google і Meta Ads?", a: "Так, враховуємо джерело трафіку, оголошення, mobile UX, аналітику й цільову дію." }, { q: "Працюєте з sensitive verticals?", a: "Так, після погодження юрисдикції, контенту й вимог. Обхід правил платформ не надаємо." }, { q: "Що як обсяг зміниться?", a: "План потужності можна переглянути та зарезервувати діапазон на пікові місяці." },
    ],
  },
  pl: {
    heroKicker: "Web production dla agencji Google Ads i Meta", heroTitle: "STRONY DLA GOOGLE ADS I META ADS", heroAccent: "HURTOWO DLA AGENCJI", heroText: "White-label produkcja landing pages i stron dla agencji, media buyerów i performance marketingu. Od 15 projektów miesięcznie: stawki hurtowe i dedykowany zespół.", volume: "15+", volumeSub: "stron miesięcznie — stawka hurtowa", fromBrief: "od briefu do gotowej strony", systemEyebrow: "System produkcyjny, nie kolejny wykonawca", systemTitle: "SPRZEDAWAJ WIĘCEJ STRON BEZ ROZBUDOWY ZESPOŁU", systemText: "Ty prowadzisz reklamy i klienta. My pod Twoją marką realizujemy strukturę, design, development, mobile, analitykę i QA.", systemTags: ["#Google Ads", "#Meta Ads", "#white-label", "#15+ miesięcznie", "#NDA", "#fixed SLA"], channelsEyebrow: "Branże i scenariusze reklamowe", channelsTitle: "STRONY DOPASOWANE DO RUCHU, NIE UNIWERSALNY SZABLON", channelsText: "Struktura, szybkość, design i analityka zależą od źródła ruchu, oferty i profilu ryzyka.", channels: [
      { title: "Google Ads", text: "Landing pages dopasowane do intencji, z jasną ofertą, formularzami i analityką.", tag: "Search / PMax" }, { title: "Meta Ads", text: "Mobile-first dla zimnego ruchu, z emocją, social proof i krótką ścieżką działania.", tag: "Facebook / Instagram" }, { title: "White-hat", text: "Usługi lokalne, healthcare, beauty, edukacja, nieruchomości, e-commerce i B2B.", tag: "Stable campaigns" }, { title: "Sensitive verticals", text: "Landingi i promo dla wrażliwych branż, w osobnym poufnym procesie.", tag: "Sensitive verticals" },
    ], volumeEyebrow: "Ekonomia skali", volumeTitle: "OD 15 STRON MIESIĘCZNIE STAWKA STAJE SIĘ HURTOWA", volumeText: "Rezerwujemy moce, standaryzujemy briefy i obniżamy koszty operacyjne. Agencja dostaje niższą cenę jednostkową, termin i stałą jakość.", wholesale: "15+ / miesiąc", wholesaleText: "Indywidualna stawka hurtowa, priorytet, dedykowany manager i SLA.", safetyNote: "High-risk realizujemy wyłącznie w uzgodnionym zakresie i zgodnie z właściwymi wymaganiami. Nie oferujemy omijania moderacji platform.", compareTitle: "WŁASNY ZESPÓŁ CZY GOTOWA PRODUKCJA WHITE-LABEL?", inhouse: "Własny zespół", partner: "Uplink Studio", faqs: [
      { q: "Dlaczego od 15 stron cena jest lepsza?", a: "Stały wolumen pozwala rezerwować zespół i planować produkcję, a oszczędność przenosimy do stawki agencji." }, { q: "Czy klient pozna wykonawcę?", a: "Nie. Działamy white-label, podpisujemy NDA i nie publikujemy projektu bez zgody." }, { q: "Budujecie pod Google i Meta Ads?", a: "Tak, dopasowujemy stronę do źródła ruchu, reklamy, mobile UX, analityki i celu." }, { q: "Pracujecie z sensitive verticals?", a: "Tak, po uzgodnieniu jurysdykcji, treści i wymagań. Nie oferujemy obchodzenia zasad platform." }, { q: "Co jeśli wolumen się zmieni?", a: "Plan można zmienić, a regularni partnerzy mogą rezerwować zakres mocy na piki." },
    ],
  },
};

const EASE = [0.22, 1, 0.36, 1] as const;
const SECTION_TITLE = "font-display text-[34px] font-black uppercase leading-[0.94] tracking-tight sm:text-[42px] md:text-[54px]";

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.7, delay, ease: EASE }} className={className}>
      {children}
    </motion.div>
  );
}

function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`mb-4 flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.28em] ${dark ? "text-black/35" : "text-white/35"}`}><span className="h-px w-8 bg-[#CCFF00]/60" />{children}</p>;
}

function Action({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <a href={href} className="group inline-flex items-center gap-2.5">
      <span className={`inline-flex h-14 items-center rounded-full px-7 text-[15px] font-bold ${light ? "bg-white text-black" : "bg-[#CCFF00] text-black"}`}>{children}</span>
      <span className={`grid h-14 w-14 place-items-center rounded-full ${light ? "bg-white text-black" : "bg-[#CCFF00] text-black"}`}><ArrowUpRight size={20} className="transition-transform group-hover:rotate-45" /></span>
    </a>
  );
}

const painIcons = [Clock3, Gauge, UsersRound, FileCheck2, ShieldCheck, BarChart3];
const valueIcons = [ShieldCheck, Clock3, UsersRound, Code2, Layers3, CircleDollarSign];
const channelIcons = [Target, Megaphone, BadgeCheck, Sparkles];

export default function AgenciesPage() {
  const locale = useLocale() as Locale;
  const t = useTranslations("agencies");
  const copy = COPY[locale] ?? COPY.en;
  const contactHref = `/${locale}#contact`;
  const pains = [1, 2, 3, 4, 5, 6].map((n) => ({ title: t(`p${n}Title`), text: t(`p${n}Desc`) }));
  const values = [1, 2, 3, 4, 5, 6].map((n) => ({ title: t(`w${n}Title`), text: t(`w${n}Desc`) }));
  const steps = [1, 2, 3, 4, 5].map((n) => ({ title: t(`step${n}`), text: t(`step${n}Desc`) }));

  return (
    <main className="overflow-x-clip bg-[#07070d] text-white">
      <section className="relative isolate min-h-[900px] overflow-hidden pb-36 pt-36 md:pt-44">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#090a12_0%,#090817_42%,#160734_70%,#32149d_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_38%_55%_at_86%_82%,rgba(207,17,229,0.68),transparent_72%)]" />
        <div className="absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-[#CCFF00]/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-[1450px] items-center gap-16 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative z-10">
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="font-display max-w-[680px] text-[clamp(2.35rem,3.7vw,3.5rem)] font-black uppercase leading-[0.94] tracking-tight">
              {copy.heroTitle}<span className="mt-2 block text-[#CCFF00]">{copy.heroAccent}</span>
            </motion.h1>
            <FadeUp delay={0.12}><p className="mt-7 max-w-[650px] whitespace-pre-line text-[16px] font-semibold leading-[1.7] text-white/58 md:text-[18px]">{copy.heroText}</p></FadeUp>
            <FadeUp delay={0.18} className="mt-7 flex flex-wrap gap-2">
              {["Google Ads", "Meta Ads", "White-label", "NDA", "Sensitive"].map((tag, index) => <span key={tag} className={`rounded-full px-4 py-2 text-[11px] font-black ring-1 ${index === 0 ? "bg-[#CCFF00] text-black ring-[#CCFF00]" : "bg-white/[0.06] text-white/70 ring-white/12"}`}>#{tag}</span>)}
            </FadeUp>
            <FadeUp delay={0.24} className="mt-9"><Action href={contactHref}>{t("cta")}</Action></FadeUp>
          </div>

          <FadeUp delay={0.15} className="relative min-h-[580px]">
            <div className="absolute left-[1%] top-[4%] z-20 -rotate-6 rounded-[18px] bg-white px-5 py-4 text-black shadow-2xl">
              <div className="flex items-center gap-3"><span className="grid grid-cols-2 gap-0.5"><i className="block h-2 w-2 rounded-full bg-[#4285F4]" /><i className="block h-2 w-2 rounded-full bg-[#EA4335]" /><i className="block h-2 w-2 rounded-full bg-[#FBBC05]" /><i className="block h-2 w-2 rounded-full bg-[#34A853]" /></span><b className="text-[14px]">Google Ads</b></div>
              <div className="mt-3 flex items-center gap-3"><span className="grid h-5 w-7 place-items-center rounded-full bg-[#1877F2] text-[12px] font-black text-white">∞</span><b className="text-[14px]">Meta Ads</b></div>
            </div>
            <div className="absolute right-0 top-[8%] w-[92%] rotate-[5deg] overflow-hidden rounded-[38px] border-[13px] border-black bg-black p-1 shadow-[0_40px_120px_rgba(0,0,0,0.62)]">
              <div className="relative aspect-[1.42] overflow-hidden rounded-[24px]">
                <Image src="/image/agencies-ads-production-hero.png" alt="Google Ads and Meta Ads landing page production workflow" fill priority sizes="(max-width: 1023px) 88vw, 48vw" className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(7,7,13,0.55),transparent_45%,rgba(204,255,0,0.18))]" />
                <div className="absolute inset-x-7 bottom-12 rounded-[22px] bg-white/92 p-5 text-black backdrop-blur-xl"><p className="font-display text-[30px] font-black leading-none">{t("processTitle")} {t("processAccent")}</p><p className="mt-2 text-[14px] font-semibold text-black/55">{copy.fromBrief}</p></div>
              </div>
            </div>
            <div className="absolute -bottom-2 left-0 z-20 -rotate-6 rounded-[24px] bg-[#CCFF00] px-6 py-5 text-black shadow-[0_24px_80px_rgba(204,255,0,0.28)] lg:-left-[14%]"><p className="font-display text-[56px] font-black leading-none">{copy.volume}</p><p className="mt-2 max-w-[165px] text-[12px] font-black leading-tight">{copy.volumeSub}</p></div>
            <div className="absolute -bottom-1 right-[-2%] z-20 rounded-[22px] bg-black p-5 text-[#25A7F2] shadow-2xl"><Workflow size={54} strokeWidth={1.7} /></div>
          </FadeUp>
        </div>
        <svg className="absolute bottom-[-1px] left-0 z-30 h-[150px] w-full md:h-[220px]" viewBox="0 0 1440 220" preserveAspectRatio="none"><path d="M0 62 C360 208 1050 208 1440 62 L1440 220 L0 220 Z" fill="white" /></svg>
      </section>

      <section className="relative bg-white pb-24 pt-12 text-black md:pb-36 md:pt-20">
        <div className="absolute inset-x-0 top-0 text-center font-display text-[150px] font-black uppercase leading-none text-black/[0.025]">WHITE LABEL</div>
        <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
          <FadeUp><Label dark>{copy.systemEyebrow}</Label><h2 className={`max-w-[1050px] ${SECTION_TITLE}`}>{copy.systemTitle}</h2></FadeUp>
          <FadeUp delay={0.08}><p className="mt-9 max-w-[1050px] text-[20px] font-semibold leading-[1.75] text-black/68 md:text-[24px]">{copy.systemText}</p></FadeUp>
          <FadeUp delay={0.12} className="mt-9 flex flex-wrap gap-3">
            {copy.systemTags.map((tag, index) => <span key={tag} className={`-rotate-1 rounded-full px-5 py-2.5 text-[12px] font-black shadow-[0_10px_26px_rgba(0,0,0,0.12)] ring-[5px] ring-white ${index % 3 === 0 ? "bg-[#CCFF00]" : index % 3 === 1 ? "bg-[#8b5cf6] text-white" : "bg-[#08080f] text-white"}`}>{tag}</span>)}
          </FadeUp>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {[{ n: "01", v: t("stat1Label"), s: t("stat1Val") }, { n: "02", v: t("stat2Label"), s: t("stat2Val") }, { n: "03", v: t("stat3Label"), s: t("stat3Val") }].map((item, index) => <FadeUp key={item.n} delay={index * 0.06}><div className={`min-h-[210px] rounded-[22px] p-7 ${index === 0 ? "bg-[#CCFF00]" : index === 1 ? "bg-[#08080f] text-white" : "bg-[#f1f2f5]"}`}><span className="text-[12px] font-black opacity-40">{item.n}</span><p className="mt-16 font-display text-[28px] font-black leading-none">{item.v}</p><p className="mt-3 text-[14px] font-semibold opacity-55">{item.s}</p></div></FadeUp>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07070d] py-24 md:py-32">
        <div className="absolute -left-48 top-20 h-[540px] w-[540px] rounded-full bg-[#d97706]/20 blur-[120px]" /><div className="absolute -right-48 top-0 h-[600px] w-[600px] rounded-full bg-[#7c3aed]/25 blur-[130px]" />
        <div className="relative mx-auto max-w-[1380px] px-6 md:px-10">
          <FadeUp><Label>{copy.channelsEyebrow}</Label><h2 className={`max-w-[1050px] ${SECTION_TITLE}`}>{copy.channelsTitle}</h2><p className="mt-6 max-w-[760px] text-[16px] font-semibold leading-relaxed text-white/50 md:text-[18px]">{copy.channelsText}</p></FadeUp>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {copy.channels.map((item, index) => { const Icon = channelIcons[index]; return <FadeUp key={item.title} delay={index * 0.06}><article className={`group relative min-h-[340px] overflow-hidden rounded-[22px] p-6 ring-1 ring-white/10 ${index === 1 ? "bg-[#CCFF00] text-black" : "bg-[#11111c]"}`}><div className={`absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl ${index === 0 ? "bg-[#4285f4]/45" : index === 1 ? "bg-white/35" : index === 2 ? "bg-[#34d399]/30" : "bg-[#8b5cf6]/50"}`} /><div className="relative flex justify-between"><span className="font-display text-[14px] font-black opacity-45">#{index + 1}</span><span className={`grid h-[66px] w-[66px] rotate-6 place-items-center rounded-[16px] ${index === 1 ? "bg-white" : "bg-black/65 text-[#CCFF00]"}`}><Icon size={34} /></span></div><div className="absolute inset-x-6 bottom-6"><span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em]">{item.tag}</span><h3 className="mt-5 font-display text-[27px] font-black leading-none">{item.title}</h3><p className={`mt-4 text-[13px] font-semibold leading-[1.55] ${index === 1 ? "text-black/65" : "text-white/55"}`}>{item.text}</p></div></article></FadeUp>; })}
          </div>
          <p className="mt-8 max-w-[1000px] rounded-[16px] border border-white/10 bg-white/[0.04] p-5 text-[13px] font-semibold leading-relaxed text-white/45"><ShieldCheck className="mr-2 inline text-[#CCFF00]" size={18} />{copy.safetyNote}</p>
        </div>
      </section>

      <section className="bg-white py-24 text-black md:py-32">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10">
          <FadeUp><Label dark>{t("painLabel")}</Label><h2 className={`max-w-[920px] ${SECTION_TITLE}`}>{t("painTitle")} <span className="text-[#7c3aed]">{t("painAccent")}</span></h2></FadeUp>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pains.map((item, index) => { const Icon = painIcons[index]; return <FadeUp key={item.title} delay={index * 0.04}><article className={`min-h-[250px] rounded-[18px] p-6 ${index === 0 ? "bg-[#CCFF00]" : index === 4 ? "bg-[#08080f] text-white" : "bg-[#f1f2f5]"}`}><div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-full bg-white/55"><Icon size={21} /></span><span className="font-display text-[36px] font-black opacity-10">0{index + 1}</span></div><h3 className="mt-8 font-display text-[24px] font-black leading-none">{item.title}</h3><p className="mt-4 text-[14px] font-semibold leading-[1.6] opacity-55">{item.text}</p></article></FadeUp>; })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07070d] py-24 md:py-32">
        <div className="absolute left-[-15%] top-0 h-[620px] w-[620px] rounded-full bg-[#CCFF00]/10 blur-[140px]" />
        <div className="relative mx-auto grid max-w-[1380px] gap-14 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
          <FadeUp><Label>{copy.volumeEyebrow}</Label><h2 className={SECTION_TITLE}>{copy.volumeTitle}</h2><p className="mt-7 text-[16px] font-semibold leading-[1.75] text-white/50 md:text-[18px]">{copy.volumeText}</p><div className="mt-9"><Action href={contactHref}>{t("pricingCta")}</Action></div></FadeUp>
          <FadeUp delay={0.1} className="grid gap-4 sm:grid-cols-2">
            <div className="relative min-h-[370px] overflow-hidden rounded-[28px] bg-[#CCFF00] p-8 text-black"><div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/35 blur-3xl" /><span className="text-[11px] font-black uppercase tracking-[0.2em]">{t("popular")}</span><p className="mt-12 font-display text-[54px] font-black leading-none">{copy.wholesale}</p><p className="mt-6 text-[15px] font-semibold leading-[1.6] text-black/65">{copy.wholesaleText}</p><div className="mt-8 space-y-3">{[t("tier2f2"), t("tier2f3"), t("tier3f2"), t("tier3f3")].map(x => <p key={x} className="flex gap-2 text-[13px] font-bold"><Check size={17} />{x}</p>)}</div></div>
            <div className="min-h-[370px] rounded-[28px] border border-white/10 bg-white/[0.05] p-8"><span className="text-[11px] font-black uppercase tracking-[0.2em] text-white/35">Pilot</span><p className="mt-12 font-display text-[44px] font-black leading-none">1–5</p><p className="mt-6 text-[15px] font-semibold leading-[1.6] text-white/50">{t("tier1Desc")}</p><div className="mt-8 space-y-3">{[t("tier1f1"), t("tier1f2"), t("tier1f3"), t("tier1f4")].map(x => <p key={x} className="flex gap-2 text-[13px] font-bold text-white/65"><Check size={17} className="text-[#CCFF00]" />{x}</p>)}</div></div>
          </FadeUp>
        </div>
      </section>

      <section className="bg-white py-24 text-black md:py-32">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <FadeUp><Label dark>{t("processLabel")}</Label><h2 className={`max-w-[850px] ${SECTION_TITLE}`}>{t("processTitle")} <span className="text-[#7c3aed]">{t("processAccent")}</span></h2></FadeUp>
          <div className="relative mt-14"><div className="absolute bottom-0 left-5 top-0 w-px bg-black/12 md:left-1/2" />{steps.map((step, index) => <FadeUp key={step.title} delay={index * 0.04}><div className={`relative mb-6 ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:ml-auto md:pl-10" : "md:pr-10"}`}><span className={`absolute -left-[35px] top-8 h-4 w-4 rounded-full bg-[#CCFF00] shadow-[0_0_24px_rgba(204,255,0,0.75)] md:left-auto ${index % 2 === 0 ? "md:-left-2" : "md:-right-2"}`} /><article className="rounded-[16px] bg-[#f1f2f5] p-7"><span className="inline-flex -rotate-6 rounded-[8px] bg-white p-2 shadow"><b className="rounded-[6px] bg-[#CCFF00] px-3 py-1">#{index + 1}</b></span><h3 className="mt-6 font-display text-[28px] font-black leading-none">{step.title}</h3><div className="my-4 h-px bg-black/10" /><p className="text-[15px] font-semibold leading-relaxed text-black/50">{step.text}</p></article></div></FadeUp>)}</div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07070d] py-24 md:py-32">
        <div className="absolute -right-52 top-0 h-[650px] w-[650px] rounded-full bg-[#7c3aed]/25 blur-[140px]" />
        <div className="relative mx-auto max-w-[1380px] px-6 md:px-10">
          <FadeUp><Label>{t("whyLabel")}</Label><h2 className={`max-w-[900px] ${SECTION_TITLE}`}>{t("whyTitle")} <span className="text-[#CCFF00]">{t("whyAccent")}</span></h2><p className="mt-6 max-w-[720px] text-[17px] font-semibold leading-relaxed text-white/50">{t("whyDesc")}</p></FadeUp>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{values.map((item, index) => { const Icon = valueIcons[index]; return <FadeUp key={item.title} delay={index * 0.04}><article className="min-h-[230px] rounded-[18px] border border-white/10 bg-white/[0.045] p-6"><span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#CCFF00] text-black"><Icon size={23} /></span><h3 className="mt-7 font-display text-[24px] font-black leading-none">{item.title}</h3><p className="mt-4 text-[14px] font-semibold leading-[1.6] text-white/45">{item.text}</p></article></FadeUp>; })}</div>
        </div>
      </section>

      <section className="bg-white py-24 text-black md:py-32">
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <FadeUp><Label dark>FAQ</Label><h2 className={SECTION_TITLE}>{copy.compareTitle}</h2></FadeUp>
          <div className="mt-12 border-t border-black/10">{copy.faqs.map((item, index) => <details key={item.q} open={index === 0} className="group border-b border-black/10"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-display text-[21px] font-black marker:hidden md:text-[25px]">{item.q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f1f2f5] transition-transform group-open:rotate-180"><ChevronDown size={18} /></span></summary><p className="max-w-[900px] pb-7 text-[15px] font-semibold leading-[1.75] text-black/55 md:text-[17px]">{item.a}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-white px-5 pb-6">
        <div className="relative mx-auto max-w-[1480px] overflow-hidden rounded-[38px] bg-[#07070d] px-6 py-24 text-center md:rounded-[52px] md:py-32">
          <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed]/30 blur-[140px]" />
          <FadeUp className="relative mx-auto max-w-[1000px]"><p className="text-[12px] font-black uppercase tracking-[0.28em] text-[#CCFF00]">{t("ctaLabel")}</p><h2 className={`mt-5 ${SECTION_TITLE}`}>{t("ctaTitle")} <span className="text-[#CCFF00]">{t("ctaAccent")}</span></h2><p className="mx-auto mt-6 max-w-[720px] text-[17px] font-semibold leading-relaxed text-white/50">{t("ctaDesc")}</p><div className="mt-9"><Action href={contactHref} light>{t("ctaBtn")}</Action></div></FadeUp>
        </div>
      </section>
    </main>
  );
}
