"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Lenis from "lenis";
import { motion } from "motion/react";
import { FaSlack, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  ChevronDown,
  Code2,
  CreditCard,
  Database,
  Factory,
  FileSearch,
  Gauge,
  Globe2,
  Handshake,
  LayoutTemplate,
  LifeBuoy,
  ListFilter,
  Megaphone,
  MessagesSquare,
  Monitor,
  MousePointerClick,
  Network,
  PackageCheck,
  PlugZap,
  Rocket,
  SearchCheck,
  Server,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Store,
  Target,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import type { ServiceContent, ServiceSlug } from "../_data/service-content";

const EASE = [0.22, 1, 0.36, 1] as const;
const SECTION_TITLE = "font-display text-[30px] font-black uppercase leading-[0.96] tracking-tight sm:text-[36px] md:text-[46px] lg:text-[54px]";
const SECTION_EYEBROW = "text-[12px] font-black uppercase tracking-[0.28em]";
const BODY_TEXT = "text-[15px] font-semibold leading-relaxed md:text-[17px]";
const CARD_TITLE = "font-display text-[20px] font-black leading-[1.03] tracking-tight md:text-[27px]";
const CARD_TEXT = "text-[13px] font-semibold leading-[1.45] md:text-[14px]";

const serviceIcons = {
  landing: MousePointerClick,
  website: Monitor,
  store: ShoppingBag,
  webapp: Code2,
  support: LifeBuoy,
  integrations: Workflow,
} satisfies Record<ServiceSlug, typeof MousePointerClick>;

const benefitIcons = [TrendingUp, Target, Gauge, SearchCheck, BadgeCheck, ShieldCheck];

const audienceIcons = {
  landing: [Megaphone, Target, MousePointerClick, BadgeCheck],
  website: [BriefcaseBusiness, Users, Factory, Globe2],
  store: [Store, PackageCheck, ListFilter, TrendingUp],
  webapp: [Rocket, Settings, Database, Network],
  support: [Activity, ShoppingBag, Server, Handshake],
  integrations: [Database, MessagesSquare, Workflow, PlugZap],
} satisfies Record<ServiceSlug, Array<typeof MousePointerClick>>;

const serviceThemes = {
  landing: { accent: "#CCFF00", glow: "rgba(204,255,0,0.22)", secondary: "#8b5cf6" },
  website: { accent: "#22d3ee", glow: "rgba(34,211,238,0.24)", secondary: "#8b5cf6" },
  store: { accent: "#f472b6", glow: "rgba(244,114,182,0.24)", secondary: "#fb923c" },
  webapp: { accent: "#a78bfa", glow: "rgba(167,139,250,0.26)", secondary: "#22d3ee" },
  support: { accent: "#34d399", glow: "rgba(52,211,153,0.22)", secondary: "#22d3ee" },
  integrations: { accent: "#22d3ee", glow: "rgba(34,211,238,0.24)", secondary: "#CCFF00" },
} satisfies Record<ServiceSlug, { accent: string; glow: string; secondary: string }>;

function FadeUp({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={`${className} opacity-0`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.72, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function ArrowButton({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5">
      <span className={`inline-flex h-12 items-center rounded-full px-6 text-[15px] font-black transition-transform duration-300 group-hover:-translate-y-1 md:h-14 md:px-7 ${light ? "bg-white text-black" : "bg-[#CCFF00] text-black"}`}>
        {children}
      </span>
      <span className={`grid h-12 w-12 place-items-center rounded-full transition-transform duration-300 group-hover:-translate-y-1 md:h-14 md:w-14 ${light ? "bg-white text-black" : "bg-[#CCFF00] text-black"}`}>
        <ArrowRight size={20} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
      </span>
    </Link>
  );
}

function SectionLabel({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 ${SECTION_EYEBROW} ${dark ? "text-black/35" : "text-white/35"}`}>
      <span className="h-px w-8 bg-[#CCFF00]" />
      {children}
    </p>
  );
}

function HashPill({ children, color, dark = false, soft = false, rotate = -2, className = "" }: { children: ReactNode; color?: string; dark?: boolean; soft?: boolean; rotate?: number; className?: string }) {
  return (
    <motion.span
      className={`relative mx-1 inline-flex translate-y-[-0.08em] items-center whitespace-nowrap rounded-[15px] px-3 py-1 align-middle text-[0.52em] font-black leading-none shadow-[0_10px_28px_rgba(0,0,0,0.14)] ring-4 ring-white sm:mx-1.5 sm:rounded-[18px] sm:px-4 sm:py-1.5 sm:text-[0.56em] md:mx-2 md:rounded-[24px] md:px-5 md:py-2 md:ring-[6px] ${dark ? "bg-[#07070d] text-white" : soft ? "bg-[#eeeeef] text-black" : "text-black"} ${className}`}
      style={{ rotate, ...(!dark && !soft ? { backgroundColor: color ?? "#CCFF00" } : {}) }}
      animate={{ y: ["-0.08em", "-0.18em", "-0.08em"], rotate: [rotate, rotate + 1.6, rotate] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
    >
      #{children}
    </motion.span>
  );
}

function InlineNarrative({ text, tags, colors }: { text: string; tags: string[]; colors: string[] }) {
  const words = text.trim().split(/\s+/);
  const ratios = tags.length === 3 ? [0.23, 0.52, 0.77] : [0.38, 0.72];
  const cuts = ratios.map((ratio, index) => {
    const previous = index === 0 ? 1 : Math.floor(words.length * ratios[index - 1]) + 1;
    return Math.max(previous, Math.floor(words.length * ratio));
  });
  const parts: string[] = [];
  let start = 0;
  cuts.forEach((cut) => {
    parts.push(words.slice(start, cut).join(" "));
    start = cut;
  });
  parts.push(words.slice(start).join(" "));

  return (
    <>
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {part}{index < tags.length && (
            <>
              {" "}<HashPill color={colors[index]} dark={index === 2 && tags.length === 3} soft={index === 0 && tags.length === 2} rotate={index % 2 ? 3 : -4}>{tags[index]}</HashPill>{" "}
            </>
          )}
        </span>
      ))}
    </>
  );
}

function MetricCard({ value, label, accent, rotate, className = "" }: { value: string; label: string; accent: string | null; rotate: number; className?: string }) {
  return (
    <motion.div
      style={{ rotate, ...(accent ? { backgroundColor: accent } : {}) }}
      whileHover={{ y: -10, rotate: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className={`relative overflow-hidden rounded-[20px] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.10)] md:rounded-[24px] md:p-7 ${accent ? "" : "bg-[#f1f2f5]"} ${className}`}
    >
      {accent && <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/25 blur-2xl" />}
      <p className="font-display text-[46px] font-black leading-none tracking-tight text-black md:text-[64px]">{value}</p>
      <p className="mt-2 max-w-[150px] text-[12px] font-semibold leading-snug text-black/50 md:text-[13px]">{label}</p>
    </motion.div>
  );
}

function HeroToolCloud({ service, accent, secondary }: { service: ServiceSlug; accent: string; secondary: string }) {
  const toolSets: Record<ServiceSlug, Array<{ label: string; icon: ReactNode; color: string; background: string }>> = {
    landing: [
      { label: "Ads", icon: <Megaphone size={25} />, color: "#07070d", background: accent },
      { label: "UX", icon: <MousePointerClick size={25} />, color: "#ffffff", background: secondary },
      { label: "SEO", icon: <SearchCheck size={25} />, color: accent, background: "#07070d" },
    ],
    website: [
      { label: "UX", icon: <LayoutTemplate size={25} />, color: "#07070d", background: accent },
      { label: "SEO", icon: <FileSearch size={25} />, color: "#ffffff", background: secondary },
      { label: "RWD", icon: <Monitor size={25} />, color: accent, background: "#07070d" },
    ],
    store: [
      { label: "Shop", icon: <ShoppingBag size={25} />, color: "#07070d", background: accent },
      { label: "Pay", icon: <CreditCard size={25} />, color: "#ffffff", background: secondary },
      { label: "Orders", icon: <PackageCheck size={25} />, color: accent, background: "#07070d" },
    ],
    webapp: [
      { label: "Code", icon: <Code2 size={25} />, color: "#07070d", background: accent },
      { label: "Data", icon: <Database size={25} />, color: "#ffffff", background: secondary },
      { label: "Cloud", icon: <Network size={25} />, color: accent, background: "#07070d" },
    ],
    support: [
      { label: "Live", icon: <Activity size={25} />, color: "#07070d", background: accent },
      { label: "Safe", icon: <ShieldCheck size={25} />, color: "#07070d", background: secondary },
      { label: "Uptime", icon: <Server size={25} />, color: accent, background: "#07070d" },
    ],
    integrations: [
      { label: "Telegram", icon: <FaTelegramPlane size={25} />, color: "#ffffff", background: "#229ED9" },
      { label: "Slack", icon: <FaSlack size={25} />, color: "#ffffff", background: "#4A154B" },
      { label: "WhatsApp", icon: <FaWhatsapp size={27} />, color: "#ffffff", background: "#25D366" },
      { label: "API", icon: <PlugZap size={25} />, color: "#07070d", background: accent },
    ],
  };

  const positions = [
    "right-[1%] top-[2%] rotate-6",
    "right-[-1%] top-[31%] -rotate-3",
    "right-[3%] bottom-[10%] rotate-3",
    "left-[43%] bottom-[1%] -rotate-6",
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true">
      {toolSets[service].map((tool, index) => (
        <motion.div
          key={tool.label}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 + index * 0.09, ease: EASE }}
          className={`absolute items-center gap-1.5 rounded-[12px] px-2.5 py-2 text-[9px] font-black shadow-[0_20px_55px_rgba(0,0,0,0.38)] [&>svg]:h-5 [&>svg]:w-5 sm:gap-2 sm:rounded-[14px] sm:px-3 sm:py-2.5 sm:text-[10px] lg:rounded-[18px] lg:px-4 lg:py-3.5 lg:text-[12px] lg:[&>svg]:h-[25px] lg:[&>svg]:w-[25px] ${index > 1 ? "hidden scale-[0.85] sm:flex lg:scale-100" : "flex scale-[0.76] sm:scale-[0.85] lg:scale-100"} ${positions[index]}`}
          style={{ color: tool.color, backgroundColor: tool.background }}
        >
          {tool.icon}
          <span>{tool.label}</span>
        </motion.div>
      ))}
    </div>
  );
}

function DifferenceBadges({ service, accent }: { service: ServiceSlug; accent: string }) {
  const sets: Record<ServiceSlug, Array<{ label: string; icon: ReactNode; brand?: string }>> = {
    landing: [
      { label: "SEO", icon: <SearchCheck size={27} /> },
      { label: "Ads", icon: <Megaphone size={27} /> },
    ],
    website: [
      { label: "SEO", icon: <FileSearch size={27} /> },
      { label: "UX", icon: <LayoutTemplate size={27} /> },
    ],
    store: [
      { label: "Pay", icon: <CreditCard size={27} /> },
      { label: "Orders", icon: <PackageCheck size={27} /> },
    ],
    webapp: [
      { label: "Modules", icon: <Boxes size={27} /> },
      { label: "Data", icon: <Database size={27} /> },
    ],
    support: [
      { label: "Secure", icon: <ShieldCheck size={27} /> },
      { label: "Online", icon: <Activity size={27} /> },
    ],
    integrations: [
      { label: "Telegram", icon: <FaTelegramPlane size={27} />, brand: "#229ED9" },
      { label: "Slack", icon: <FaSlack size={27} />, brand: "#4A154B" },
      { label: "WhatsApp", icon: <FaWhatsapp size={28} />, brand: "#25D366" },
    ],
  };

  return (
    <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-1.5 sm:gap-2.5" aria-hidden="true">
      {sets[service].map((item, index) => (
        <div
          key={item.label}
          className={`${index % 2 ? "rotate-2" : "-rotate-2"} flex items-center gap-1.5 rounded-[12px] px-2.5 py-2 text-[9px] font-black text-white shadow-[0_18px_55px_rgba(0,0,0,0.45)] [&>svg]:h-[18px] [&>svg]:w-[18px] sm:gap-2 sm:rounded-[14px] sm:px-3 sm:py-2.5 sm:text-[10px] sm:[&>svg]:h-[21px] sm:[&>svg]:w-[21px] lg:px-3.5 lg:py-3 lg:text-[11px]`}
          style={{ backgroundColor: item.brand ?? (index === 0 ? accent : "#11121a") }}
        >
          {item.icon}<span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function ServiceShowcase({
  locale,
  service,
  content,
}: {
  locale: string;
  service: ServiceSlug;
  content: ServiceContent;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [audienceIndicator, setAudienceIndicator] = useState({ left: 0, width: 32 });
  const scrollerRef = useRef<HTMLDivElement>(null);
  const Icon = serviceIcons[service];
  const AudienceIcons = audienceIcons[service];
  const theme = serviceThemes[service];
  const heroRotation = service === "store" ? "-rotate-[4deg]" : service === "webapp" ? "rotate-[2deg]" : service === "support" ? "-rotate-[2deg]" : "rotate-[4deg]";
  const homeHref = `/${locale}`;
  const contactHref = `/${locale}#contact`;
  const pricingHref = `/${locale}#pricing`;

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const updateIndicator = () => {
      const scrollWidth = Math.max(scroller.scrollWidth, 1);
      const maxScroll = Math.max(scrollWidth - scroller.clientWidth, 0);
      const width = Math.min(100, Math.max(22, (scroller.clientWidth / scrollWidth) * 100));
      const left = maxScroll > 0 ? (scroller.scrollLeft / maxScroll) * (100 - width) : 0;
      setAudienceIndicator({ left, width });
    };

    updateIndicator();
    scroller.addEventListener("scroll", updateIndicator, { passive: true });
    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(scroller);

    return () => {
      scroller.removeEventListener("scroll", updateIndicator);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.2,
      wheelMultiplier: 1.25,
      touchMultiplier: 1.2,
      smoothWheel: true,
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  const scrollAudience = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector<HTMLElement>("[data-audience-card]");
    if (!scroller) return;
    const gap = Number.parseFloat(getComputedStyle(scroller).columnGap || getComputedStyle(scroller).gap) || 16;
    scroller.scrollBy({ left: direction * ((card?.offsetWidth ?? 264) + gap), behavior: "smooth" });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#07070d] text-white">
      {/* 01 — Hero */}
      <section className="relative min-h-[920px] overflow-hidden bg-[#07070d] pb-0 pt-24 md:min-h-[1040px] lg:h-[100svh] lg:min-h-[760px] lg:pb-32 lg:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_45%,rgba(151,35,255,0.35),transparent_43%),radial-gradient(ellipse_at_12%_16%,rgba(204,255,0,0.08),transparent_28%),linear-gradient(135deg,#050612_0%,#080820_48%,#16003c_100%)]" />
        <div className="pointer-events-none absolute -right-[12vw] top-[8%] h-[540px] w-[540px] rounded-full blur-[110px] md:h-[760px] md:w-[760px]" style={{ backgroundColor: theme.glow }} />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-start gap-0 px-5 sm:px-6 md:px-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-center lg:gap-6">
          <div className="relative z-30 pt-5 text-center lg:-translate-y-7 lg:pt-0 lg:text-left">
            <FadeUp>
              <nav className="mb-6 flex flex-wrap items-center justify-center gap-2 text-[13px] font-bold text-white/45 sm:gap-3 sm:text-[14px] lg:mb-7 lg:justify-start">
                <Link href={homeHref} className="transition-colors hover:text-white">Uplink Studio</Link>
                <span>/</span><span>{content.ui.services}</span><span>/</span>
                <span className="text-white/70">{content.name}</span>
              </nav>
            </FadeUp>
            <FadeUp delay={0.06}>
              <h1 className="mx-auto max-w-[580px] font-display text-[34px] font-black uppercase leading-[0.94] tracking-tight sm:text-[44px] md:text-[54px] lg:mx-0 lg:max-w-[920px] lg:text-[68px] xl:text-[78px] 2xl:text-[84px]">
                {content.heroTitle.map((line, index) => (
                  <span key={line} className="block [overflow-wrap:anywhere]" style={index === content.heroTitle.length - 1 ? { color: theme.accent } : undefined}>{line}</span>
                ))}
              </h1>
            </FadeUp>
            <FadeUp delay={0.12}>
              <p className="mx-auto mt-5 max-w-[520px] text-[15px] font-semibold leading-relaxed text-white/66 sm:text-[16px] lg:mx-0 lg:mt-6 lg:max-w-[540px] lg:text-[19px]">{content.heroDescription}</p>
            </FadeUp>
            <FadeUp delay={0.17}>
              <div className="mt-5 hidden flex-wrap justify-center gap-2 sm:flex lg:mt-6 lg:justify-start lg:gap-2.5">
                {content.badges.map((badge, index) => (
                  <span key={badge} className={`rounded-full px-3.5 py-1.5 text-[13px] font-black ${index === 0 ? "text-black" : "bg-white/[0.06] text-white/65 ring-1 ring-white/10"}`} style={index === 0 ? { backgroundColor: theme.accent } : undefined}>{badge}</span>
                ))}
              </div>
            </FadeUp>
            <FadeUp delay={0.22}>
              <div className="mt-6 sm:mt-7 lg:mt-8"><ArrowButton href={contactHref} light>{content.ui.startProject}</ArrowButton></div>
            </FadeUp>
          </div>

          <FadeUp delay={0.16} className="relative mt-4 min-h-[400px] sm:min-h-[480px] md:min-h-[560px] lg:mt-0 lg:min-h-[580px]">
            <div className={`absolute left-1/2 top-[13%] w-[86%] -translate-x-1/2 ${heroRotation} overflow-hidden rounded-[24px] border-[7px] border-black bg-black shadow-[0_42px_130px_rgba(0,0,0,0.7)] sm:w-[82%] md:top-[8%] md:w-[78%] md:rounded-[34px] md:border-[10px] lg:top-[7%] lg:w-[86%] lg:rounded-[42px] lg:border-[13px]`}>
              <div className="relative aspect-[1.38] overflow-hidden rounded-[18px] bg-[#111226] md:rounded-[29px]">
                <Image src={content.image} alt={content.imageAlt} fill priority sizes="(max-width: 1023px) 88vw, 48vw" className="object-cover" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(130deg, rgba(7,7,13,0.36), transparent 50%, ${theme.glow})` }} />
                <div className="absolute bottom-3 left-3 right-3 rounded-[14px] bg-white/94 p-3 text-black sm:bottom-4 sm:left-4 sm:right-4 sm:p-4 md:rounded-[20px] lg:bottom-7 lg:left-7 lg:right-7 lg:rounded-[24px] lg:p-5">
                  <p className="font-display text-[18px] font-black leading-[1.02] sm:text-[22px] md:text-[25px] lg:text-[30px]">{content.visualTitle}</p>
                  <p className="mt-1.5 text-[11px] font-bold leading-snug text-black/55 sm:text-[12px] md:text-[14px] lg:mt-2 lg:text-[15px]">{content.visualDescription}</p>
                </div>
              </div>
            </div>
            <motion.div whileHover={{ rotate: 0, y: -6 }} className="absolute left-[3%] top-[4%] z-20 -rotate-6 rounded-[14px] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.35)] [&>svg]:h-7 [&>svg]:w-7 sm:rounded-[16px] sm:p-4 sm:[&>svg]:h-8 sm:[&>svg]:w-8 lg:rounded-[18px] lg:p-6 lg:[&>svg]:h-[42px] lg:[&>svg]:w-[42px]" style={{ backgroundColor: theme.secondary }}>
              <Icon size={42} strokeWidth={1.7} />
            </motion.div>
            <motion.div whileHover={{ rotate: 0, y: -6 }} className="absolute bottom-[6%] left-[6%] z-20 rotate-[-5deg] rounded-[16px] px-4 py-3 text-black shadow-[0_24px_80px_rgba(0,0,0,0.32)] sm:rounded-[18px] sm:px-5 sm:py-4 lg:rounded-[22px] lg:px-7 lg:py-6" style={{ backgroundColor: theme.accent }}>
              <p className="font-display text-[28px] font-black leading-none sm:text-[36px] lg:text-[58px]">{content.heroStat}</p>
              <p className="mt-1 max-w-[145px] text-[9px] font-black sm:max-w-[165px] sm:text-[11px] lg:max-w-[180px] lg:text-[14px]">{content.heroStatLabel}</p>
            </motion.div>
            <HeroToolCloud service={service} accent={theme.accent} secondary={theme.secondary} />
          </FadeUp>
        </div>
        <svg className="pointer-events-none absolute bottom-[-1px] left-0 right-0 z-40 h-[128px] w-full md:h-[230px]" viewBox="0 0 1440 230" preserveAspectRatio="none" aria-hidden="true">
          <path className="md:hidden" d="M0 78 C330 188 1080 188 1440 78 L1440 230 L0 230 Z" fill="white" />
          <path className="hidden md:block" d="M0 70 C360 220 1040 220 1440 70 L1440 230 L0 230 Z" fill="white" />
        </svg>
      </section>

      {/* 02 — Definition */}
      <section className="relative z-[20] -mt-px overflow-visible bg-white pb-0 pt-0 text-black md:pt-28">
        <div className="pointer-events-none absolute left-0 right-0 top-6 hidden text-center font-display text-[120px] font-black uppercase leading-none tracking-tight text-black/[0.03] md:block lg:text-[168px]">{content.shortName}</div>
        <div className="relative mx-auto max-w-[1360px] px-6 text-center md:px-10">
          <FadeUp>
            <p className={`mb-6 text-black/35 ${SECTION_EYEBROW}`}>{content.ui.definition}</p>
            <h2 className={`mx-auto max-w-[1040px] pt-2 ${SECTION_TITLE}`}>{content.definitionTitle}</h2>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="relative mx-auto mt-10 max-w-[1120px] text-[16px] font-semibold leading-[1.76] text-black sm:text-[18px] md:text-[20px] md:leading-[1.68]">
            <p className="[text-wrap:balance]">
              <InlineNarrative
                text={`${content.definitionParagraphs[0]} ${content.differenceDescription}`}
                tags={content.tags.slice(0, 3)}
                colors={[theme.secondary, theme.accent, "#07070d"]}
              />
            </p>
            <p className="mt-8 [text-wrap:balance]">
              <InlineNarrative
                text={`${content.definitionParagraphs[1]} ${content.resultsDescription}`}
                tags={content.tags.slice(3, 5)}
                colors={[theme.accent, "#fff68a"]}
              />
            </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.14}>
            <div className="mx-auto mt-10 grid max-w-[1160px] grid-cols-1 items-start gap-8 text-left md:mt-16 md:grid-cols-2 md:items-center md:gap-12">
              <div className="relative z-[30] grid grid-cols-2 gap-4 md:block md:h-[360px]">
                <MetricCard value={content.metrics[0].value} label={content.metrics[0].label} accent={null} rotate={-2} className="w-full md:absolute md:left-0 md:top-0 md:w-[220px]" />
                <MetricCard value={content.metrics[1].value} label={content.metrics[1].label} accent={theme.accent} rotate={3} className="w-full md:absolute md:bottom-[-135px] md:left-[90px] md:w-[210px]" />
              </div>
              <div className="flex flex-col gap-5">
                <p className={`text-black/60 ${BODY_TEXT}`}>{content.resultsDescription} {content.packageDescription}</p>
                <div className="hidden md:block">
                  <Link href={contactHref} className="inline-flex items-center gap-3 text-[15px] font-black transition-transform hover:translate-x-1">{content.ui.discuss} <ArrowRight size={18} className="-rotate-45" /></Link>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 03 — Audience */}
      <section className="relative overflow-hidden bg-[#07070d] pb-14 pt-28 text-white md:pb-24 md:pt-40">
        <svg className="pointer-events-none absolute left-0 right-0 top-[-1px] z-10 h-[64px] w-full md:h-[128px]" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 H1440 V28 C1080 155 360 155 0 28 Z" fill="white" /></svg>
        <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full blur-[110px]" style={{ backgroundColor: theme.glow }} />
        <div className="relative z-20 mx-auto max-w-[1380px] px-6 md:px-10">
          <FadeUp><SectionLabel>{content.ui.forWhom}</SectionLabel><h2 className={`${SECTION_TITLE} max-w-[900px]`}>{content.audienceTitle}</h2></FadeUp>
          <FadeUp delay={0.08}>
            <div ref={scrollerRef} className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-8 pl-1 pr-6 [scrollbar-width:none] md:mt-12 md:gap-5 md:pl-0 [&::-webkit-scrollbar]:hidden">
              {content.audience.map((item, index) => {
                const AudienceIcon = AudienceIcons[index];
                const active = index === 1;
                return (
                  <motion.article key={item.title} data-audience-card whileHover={{ y: -8, rotate: index === 2 ? -1.2 : 0 }} transition={{ type: "spring", stiffness: 230, damping: 22 }} className={`relative min-h-[248px] w-[66vw] max-w-[264px] shrink-0 snap-center overflow-hidden rounded-[22px] p-5 md:min-h-[304px] md:w-[288px] md:max-w-none md:rounded-[22px] md:p-6 lg:w-[312px] ${active ? "text-black shadow-[0_24px_64px_rgba(0,0,0,0.24)]" : "bg-[#0e0e20] text-white ring-1 ring-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.55)]"} ${index === 2 ? "md:-rotate-[1.2deg]" : ""}`} style={active ? { backgroundColor: theme.accent, boxShadow: `0 24px 64px ${theme.glow}` } : undefined}>
                    {index === 0 && <><div className="absolute -right-20 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_42%_40%,rgba(236,72,153,0.62),rgba(249,115,22,0.58)_38%,rgba(245,158,11,0.45)_58%,rgba(245,158,11,0)_72%)]" /><div className="absolute right-[-72px] top-[110px] h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.58),rgba(245,158,11,0)_68%)]" /></>}
                    {active && <div className="absolute -right-24 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.38),rgba(255,255,255,0)_68%)]" />}
                    {index === 2 && <><div className="absolute -right-24 -top-24 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,232,24,0.92),rgba(255,232,24,0.72)_45%,rgba(255,232,24,0)_70%)]" /><div className="absolute right-[-104px] top-[86px] h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.8),rgba(168,85,247,0.55)_52%,rgba(168,85,247,0)_76%)]" /></>}
                    {index === 3 && <><div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(37,167,242,0.52),rgba(139,92,246,0.34)_48%,rgba(139,92,246,0)_72%)]" /><div className="absolute right-[-74px] bottom-[-60px] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.35),rgba(204,255,0,0)_72%)]" /></>}
                    <div className="relative z-10 flex items-start justify-between gap-6">
                      <span className="font-display text-[15px] font-black">#{index + 1}</span>
                      <div className={`grid h-[58px] w-[58px] rotate-[8deg] place-items-center rounded-[15px] shadow-[0_15px_40px_rgba(0,0,0,0.22)] md:h-[70px] md:w-[70px] ${active ? "bg-white text-black" : "bg-[#0b0b1d]"}`} style={active ? undefined : { color: theme.accent }}><AudienceIcon size={43} strokeWidth={1.7} /></div>
                    </div>
                    <div className="relative z-10 mt-8 md:mt-10"><h3 className={`max-w-[260px] ${CARD_TITLE}`}>{item.title}</h3><p className={`mt-4 max-w-[280px] ${CARD_TEXT} ${active ? "text-black/76" : "text-white/74"}`}>{item.description}</p></div>
                  </motion.article>
                );
              })}
            </div>
          </FadeUp>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex gap-3">
              <button type="button" aria-label={content.ui.previous} onClick={() => scrollAudience(-1)} className="grid h-14 w-14 place-items-center rounded-[8px] border border-white/60 text-white/90 transition-colors hover:bg-white hover:text-black md:h-16 md:w-16"><ArrowRight className="rotate-180" /></button>
              <button type="button" aria-label={content.ui.next} onClick={() => scrollAudience(1)} className="grid h-14 w-14 place-items-center rounded-[8px] border border-white/60 text-white/90 transition-colors hover:bg-white hover:text-black md:h-16 md:w-16"><ArrowRight /></button>
            </div>
            <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/20 md:h-2">
              <div className="absolute inset-y-0 rounded-full transition-[left,width] duration-150 ease-out" style={{ left: `${audienceIndicator.left}%`, width: `${audienceIndicator.width}%`, backgroundColor: theme.accent }} />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Benefits */}
      <section className="bg-[#07070d] pb-14 pt-[72px] text-white md:py-22">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <FadeUp><p className={`mb-3 text-white/30 ${SECTION_EYEBROW}`}>{content.ui.value}</p><h2 className={`mb-10 md:mb-12 ${SECTION_TITLE}`}>{content.benefitsTitle}</h2></FadeUp>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {content.benefits.map((benefit, index) => {
              const BenefitIcon = benefitIcons[index];
              return <motion.article key={benefit} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }} whileHover={{ y: -6, scale: 1.02 }} className={`min-h-[142px] rounded-[14px] p-4 md:min-h-[190px] md:rounded-[16px] md:p-6 ${index === 0 ? "text-black" : "bg-white/[0.06] ring-1 ring-white/10"}`} style={index === 0 ? { backgroundColor: theme.accent } : index === 2 ? { backgroundColor: theme.glow, border: `1px solid ${theme.glow}` } : undefined}><div className="flex items-start justify-between gap-3"><span className={`grid h-8 w-8 place-items-center rounded-full md:h-10 md:w-10 ${index === 0 ? "bg-black/15" : "bg-white/10"}`}><BenefitIcon size={20} /></span><span className={`font-display text-[28px] font-black leading-none md:text-[40px] ${index === 0 ? "text-black/15" : "text-white/10"}`}>0{index + 1}</span></div><p className="mt-5 text-[15px] font-black leading-snug md:text-[17px]">{benefit}</p></motion.article>;
            })}
          </div>
        </div>
      </section>

      {/* 05 — Difference */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-[24px] bg-[#07070d] p-5 text-white shadow-[0_40px_120px_rgba(7,7,13,0.22)] sm:rounded-[32px] sm:p-7 md:rounded-[40px] md:p-10 lg:rounded-[52px] lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[500px] rounded-full blur-[110px]" style={{ backgroundColor: theme.glow }} />
            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
              <FadeUp>
                <SectionLabel>{content.ui.advantage}</SectionLabel><h2 className={SECTION_TITLE}>{content.differenceTitle}</h2>
                <p className={`mt-6 text-white/58 ${BODY_TEXT}`}>{content.differenceDescription}</p>
                <div className="mt-7 grid gap-3">{content.differencePoints.map((point) => <div key={point} className="flex items-center gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-black text-black" style={{ backgroundColor: theme.accent }}>✓</span><span className="font-bold text-white/68">{point}</span></div>)}</div>
                <div className="mt-9"><ArrowButton href={contactHref} light>{content.ui.discuss}</ArrowButton></div>
              </FadeUp>
              <FadeUp delay={0.1}>
                <div className="relative mx-auto min-h-[350px] w-full max-w-[600px] sm:min-h-[430px] md:min-h-[500px] lg:min-h-[520px]">
                  <div className="absolute left-1/2 top-6 w-[90%] -translate-x-1/2 rotate-3 overflow-hidden rounded-[24px] border-[7px] border-black bg-black shadow-[0_35px_100px_rgba(0,0,0,0.65)] sm:w-[86%] sm:rounded-[28px] sm:border-[9px] md:top-7 md:w-[84%] md:rounded-[32px] md:border-[10px]">
                    <div className="relative aspect-[1.25] overflow-hidden"><Image src={content.image} alt={content.imageAlt} fill sizes="(max-width: 1024px) 78vw, 40vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/5 to-transparent" /><p className="absolute bottom-5 left-5 right-5 max-w-[88%] font-display text-[20px] font-black leading-[1.02] sm:text-[23px] md:bottom-6 md:left-6 md:right-6 md:text-[28px] lg:text-[30px]">{content.visualTitle}</p></div>
                  </div>
                  <DifferenceBadges service={service} accent={theme.accent} />
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — Process */}
      <section className="relative overflow-hidden bg-[#07070d] py-16 md:py-24">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-amber-600/20 blur-[110px]" />
        <div className="relative mx-auto max-w-[1180px] px-6 md:px-10">
          <FadeUp><SectionLabel>{content.ui.process}</SectionLabel><h2 className={`${SECTION_TITLE} text-center`}>{content.processTitle}</h2></FadeUp>
          <div className="relative mt-12"><div className="absolute bottom-0 left-4 top-0 w-px bg-[#CCFF00]/45 md:left-1/2" /><div className="grid gap-8">
            {content.process.map((step, index) => <FadeUp key={step.title} delay={index * 0.04}><div className={`relative grid md:grid-cols-2 ${index % 2 === 0 ? "md:[&>*:last-child]:col-start-2" : ""}`}><span className="absolute left-[6px] top-7 h-[18px] w-[18px] rounded-full md:left-1/2 md:-translate-x-1/2" style={{ backgroundColor: theme.accent, boxShadow: `0 0 24px ${theme.glow}` }} /><motion.article whileHover={{ y: -6 }} className="ml-10 rounded-[16px] bg-white/[0.045] p-6 ring-1 ring-white/10 md:ml-0"><span className="inline-flex -rotate-6 rounded-lg px-3 py-2 font-display text-[18px] font-black text-black" style={{ backgroundColor: theme.accent }}>#{index + 1}</span><h3 className="mt-5 font-display text-[25px] font-black md:text-[30px]">{step.title}</h3><p className={`mt-4 text-white/53 ${BODY_TEXT}`}>{step.description}</p><p className="mt-5 text-[13px] font-bold text-white/30">{content.ui.result}: <span className="ml-1 rounded-full px-3 py-1.5" style={{ color: theme.accent, backgroundColor: theme.glow }}>{step.result}</span></p></motion.article></div></FadeUp>)}
          </div></div>
        </div>
      </section>

      {/* 07 — Results */}
      <section className="bg-white py-16 text-black md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <FadeUp><SectionLabel dark>{content.ui.results}</SectionLabel><h2 className={SECTION_TITLE}>{content.resultsTitle}</h2><p className={`mt-5 max-w-[720px] text-black/52 ${BODY_TEXT}`}>{content.resultsDescription}</p></FadeUp>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{content.results.map((result, index) => <motion.article key={result} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }} className={`rounded-[20px] p-6 md:p-7 ${index === 0 ? "bg-[#CCFF00]" : index === 2 ? "bg-[#07070d] text-white" : "bg-[#f1f2f5]"}`}><BarChart3 className="mb-12" /><p className="text-[20px] font-black leading-tight md:text-[23px]">{result}</p></motion.article>)}</div>
        </div>
      </section>

      {/* 08 — Pricing CTA */}
      <section className="relative overflow-hidden bg-[#07070d] py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(204,255,0,0.08),transparent_28%),linear-gradient(120deg,rgba(124,58,237,0.25),transparent_52%)]" />
        <div className="relative mx-auto max-w-[1050px] px-6 text-center md:px-10"><FadeUp><p className={`mb-4 text-[#CCFF00] ${SECTION_EYEBROW}`}>{content.ui.package}</p><h2 className={SECTION_TITLE}>{content.packageTitle}</h2><p className={`mx-auto mt-6 max-w-[720px] text-white/55 ${BODY_TEXT}`}>{content.packageDescription}</p><div className="mt-10"><ArrowButton href={pricingHref}>{content.ui.viewPackages}</ArrowButton></div></FadeUp></div>
      </section>

      {/* 09 — FAQ */}
      <section className="bg-white py-20 text-black md:py-28">
        <div className="mx-auto max-w-[1080px] px-6 md:px-10">
          <FadeUp><SectionLabel dark>FAQ</SectionLabel><h2 className={SECTION_TITLE}>{content.faqTitle}</h2></FadeUp>
          <div className="mt-10 divide-y divide-black/10">{content.faq.map((item, index) => <div key={item.question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-5 py-7 text-left"><span className="text-[21px] font-black leading-tight md:text-[27px]">{item.question}</span><ChevronDown className={`shrink-0 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`} /></button><div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: openFaq === index ? "1fr" : "0fr" }}><div className="overflow-hidden"><p className={`max-w-[800px] pb-7 text-black/58 ${BODY_TEXT}`}>{item.answer}</p></div></div></div>)}</div>
          <FadeUp><div className="mt-12 rounded-[24px] bg-black p-8 text-white md:flex md:items-center md:justify-between md:gap-8 md:p-10"><div><p className="font-display text-[27px] font-black leading-tight md:text-[34px]">{content.ctaTitle}</p><p className={`mt-3 max-w-[640px] text-white/48 ${BODY_TEXT}`}>{content.ctaDescription}</p></div><div className="mt-7 shrink-0 md:mt-0"><ArrowButton href={contactHref}>{content.ui.startProject}</ArrowButton></div></div></FadeUp>
        </div>
      </section>
    </main>
  );
}
