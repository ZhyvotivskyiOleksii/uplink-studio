"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Rocket, Zap, Infinity as InfinityIcon, Check, Clock3, ShieldCheck, Info, ChevronDown, ChevronLeft, ChevronRight, Cloud, Globe2, DatabaseBackup, ArrowUpRight } from "lucide-react";
import { SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiStripe, SiPrisma, SiChartdotjs, SiWebrtc, SiTypescript, SiTailwindcss, SiFramer, SiFigma, SiDocker, SiRedis, SiMongodb, SiGraphql, SiVercel, SiGithub, SiMysql, SiSupabase, SiFirebase, SiVuedotjs, SiHtml5, SiCss, SiJavascript } from "react-icons/si";
import { BsShopWindow } from "react-icons/bs";
import { FaTelegram } from "react-icons/fa";
import { TELEGRAM_URL } from "@/lib/contact-links";
import { HiOutlinePaintBrush, HiOutlineDevicePhoneMobile, HiOutlineUserGroup, HiOutlineMagnifyingGlass, HiOutlineShieldCheck, HiOutlineDocumentText, HiOutlineAcademicCap, HiOutlineClipboardDocumentCheck } from "react-icons/hi2";
import { submitContact } from "@/lib/submit-contact";
import { pushToDataLayer } from "@/lib/gtm";
import { reloadPageFromStart } from "@/lib/scroll-to-page-start";
import HeroOrbitVisual from "@/components/HeroOrbitVisual";

const TECH_ICONS: Record<string, React.ReactNode> = {
  "Next.js":      <SiNextdotjs />,
  "Node.js":      <SiNodedotjs />,
  "PostgreSQL":   <SiPostgresql />,
  "React":        <SiReact />,
  "Stripe":       <SiStripe />,
  "Prisma":       <SiPrisma />,
  "Chart.js":     <SiChartdotjs />,
  "WebRTC":       <SiWebrtc />,
  "E-commerce":   <BsShopWindow />,
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";

const HOME_SCHEMA_COPY: Record<string, { name: string; description: string; services: string[] }> = {
  en: {
    name: "Uplink Studio — Web Design & Development Agency",
    description: "High-converting websites, landing pages, online stores and custom web applications for growing businesses. Design, development, SEO and launch support.",
    services: ["Web design", "Website development", "Landing page development", "Online store development", "Custom web application development", "SEO and launch support"],
  },
  pl: {
    name: "Uplink Studio — Projektowanie i tworzenie stron internetowych",
    description: "Tworzymy skuteczne strony internetowe, landing page, sklepy online i aplikacje webowe dla firm. Projektowanie, wdrożenie, SEO i wsparcie przy uruchomieniu.",
    services: ["Projektowanie stron", "Tworzenie stron internetowych", "Landing page", "Sklepy internetowe", "Aplikacje webowe", "SEO i wsparcie wdrożenia"],
  },
  ru: {
    name: "Uplink Studio — разработка сайтов и веб-приложений",
    description: "Создаём продающие сайты, лендинги, интернет-магазины и веб-приложения для бизнеса. Дизайн, разработка, SEO и поддержка запуска.",
    services: ["Веб-дизайн", "Разработка сайтов", "Лендинги", "Интернет-магазины", "Веб-приложения", "SEO и поддержка запуска"],
  },
  uk: {
    name: "Uplink Studio — розробка сайтів і вебзастосунків",
    description: "Створюємо ефективні сайти, лендинги, інтернет-магазини та вебзастосунки для бізнесу. Дизайн, розробка, SEO і підтримка запуску.",
    services: ["Вебдизайн", "Розробка сайтів", "Лендинги", "Інтернет-магазини", "Вебзастосунки", "SEO і підтримка запуску"],
  },
};

/* ── Wave-fill button ── */
const waveBg = {
  rest:  { clipPath: "ellipse(140% 0%   at 50% 100%)" },
  hover: { clipPath: "ellipse(140% 130% at 50% 100%)" },
};
const waveText = {
  rest:  { color: "rgba(255,255,255,0.75)" },
  hover: { color: "#000000" },
};
const waveTextPrimary = {
  rest:  { color: "rgba(255,255,255,0.9)" },
  hover: { color: "#07070d" },
};

function WaveButton({
  children, fillColor = "#ffffff", borderColor = "rgba(255,255,255,0.18)",
  textVariant = waveText, className = "", onClick, href,
}: {
  children: React.ReactNode; fillColor?: string; borderColor?: string;
  textVariant?: typeof waveText; className?: string; onClick?: () => void; href?: string;
}) {
  const inner = (
    <>
      <motion.span
        variants={waveBg}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: fillColor }}
      />
      <motion.span
        variants={textVariant}
        transition={{ duration: 0.28 }}
        className="relative z-10 flex items-center justify-center gap-2.5"
      >
        {children}
      </motion.span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        initial="rest" whileHover="hover" whileTap={{ scale: 0.96 }}
        onClick={onClick}
        className={`relative overflow-hidden rounded-2xl px-7 py-4 text-sm font-bold uppercase tracking-[0.07em] ${className}`}
        style={{ border: `1px solid ${borderColor}` }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      initial="rest" whileHover="hover" whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl px-7 py-4 text-sm font-bold uppercase tracking-[0.07em] ${className}`}
      style={{ border: `1px solid ${borderColor}` }}
    >
      {inner}
    </motion.button>
  );
}

// Scroll reveal helpers
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.0, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideIn({ children, delay = 0, from = "left", className = "" }: { children: React.ReactNode; delay?: number; from?: "left" | "right"; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: from === "left" ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScaleIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const duration = 2000;
    let raf: number;
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const val = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (ref.current) ref.current.textContent = `${val}${suffix}`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 700);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

const LOGO_DEFS = [
  {
    color: "#a855f7",
    icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1L17 16H1L9 1Z" fill="currentColor"/></svg>,
    label: <span className="font-display text-xl font-black uppercase tracking-[0.18em]">Novabuild</span>,
  },
  {
    color: "#22c55e",
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2C6 2 2 6 2 10c0 2.8 1.5 5.2 3.7 6.6.7.5 1.3.1 1.3-.7V8c0-1.2 1-2 2-2s2 .9 2 2v7.9c0 .8.6 1.1 1.3.7C14.5 15.2 18 12.8 18 10c0-4.4-3.6-8-8-8Z" fill="currentColor"/></svg>,
    label: <span className="font-display text-xl font-bold italic">GreenLeaf</span>,
  },
  {
    color: "#06b6d4",
    icon: <svg width="36" height="20" viewBox="0 0 36 20" fill="none"><polyline points="0,10 5,10 7,3 9,17 11,6 13,14 16,10 36,10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    label: <span className="font-display text-xl font-semibold lowercase tracking-widest">pulse</span>,
  },
  {
    color: "#f59e0b",
    icon: <svg width="26" height="20" viewBox="0 0 26 20" fill="none"><rect x="0" y="11" width="6" height="9" fill="currentColor" opacity="0.55"/><rect x="9" y="5" width="8" height="15" fill="currentColor"/><rect x="20" y="8" width="6" height="12" fill="currentColor" opacity="0.55"/></svg>,
    label: <span className="font-display text-xl font-bold tracking-tight">UrbanScale</span>,
  },
  {
    color: "#3b82f6",
    icon: <svg width="24" height="20" viewBox="0 0 24 20" fill="none"><path d="M2 10C2 5.6 5.6 2 10 2h6l-3-2M22 10c0 4.4-3.6 8-8 8H8l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
    label: <span className="font-display text-xl font-black">Flow<span className="font-extralight">Labs</span></span>,
  },
  {
    color: "#10b981",
    icon: <svg width="16" height="20" viewBox="0 0 16 20" fill="none"><path d="M8 1L15 10L8 19L1 10Z" fill="currentColor"/></svg>,
    label: <span className="font-display text-xl font-light tracking-[0.28em] uppercase">Mint</span>,
  },
  {
    color: "#8b5cf6",
    icon: <svg width="14" height="22" viewBox="0 0 14 22" fill="none"><path d="M8.5 1L1 12h5.5L5 21l8-11H7L8.5 1Z" fill="currentColor"/></svg>,
    label: <span className="font-display text-xl font-black uppercase tracking-[0.12em]">SkyForge</span>,
  },
  {
    color: "#ef4444",
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.8"/><circle cx="10" cy="10" r="3" fill="currentColor"/></svg>,
    label: <span className="font-display text-xl font-bold tracking-tight">Red<span className="font-light">Oak</span></span>,
  },
];

function LogoItem({ color, icon, label }: { color: string; icon: React.ReactNode; label: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex shrink-0 items-center gap-3 px-12 transition-all duration-500"
      style={{
        color: hovered ? color : "rgba(255,255,255,0.3)",
        filter: hovered ? `drop-shadow(0 0 10px ${color}88)` : "none",
      }}
    >
      {icon}
      {label}
    </div>
  );
}

function LogoTicker() {
  // 4× duplication guarantees no gap on any screen width
  const items = [...LOGO_DEFS, ...LOGO_DEFS, ...LOGO_DEFS, ...LOGO_DEFS];
  return (
    <FadeIn>
    <div className="relative mt-5 overflow-hidden border-y border-white/[0.06] py-7 lg:mt-0">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#07070d] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#07070d] to-transparent" />
      <div className="animate-marquee flex w-max items-center">
        {items.map((l, i) => (
          <LogoItem key={i} color={l.color} icon={l.icon} label={l.label} />
        ))}
      </div>
    </div>
    </FadeIn>
  );
}

// ── SVG border-trace animation ─────────────────────────────────────────────
const WORM_COLORS = ["#CCFF00", "#fb923c", "#38bdf8"];

function TabConnector({
  cRef,
  bRefs,
}: {
  cRef: React.RefObject<HTMLDivElement | null>;
  bRefs: React.RefObject<(HTMLButtonElement | null)[]>;
}) {
  const svgRef   = useRef<SVGSVGElement>(null);
  const pathRef  = useRef<SVGPathElement>(null);
  const wormRefs = useRef<(SVGPathElement | null)[]>([]);
  const [info, setInfo] = useState({ d: "", w: 0, h: 0 });

  useEffect(() => {
    const container = cRef.current;
    if (!container) return;

    function measure() {
      if (!container) return;
      const cr  = container.getBoundingClientRect();
      const raw = bRefs.current.map(el => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height };
      }).filter(Boolean) as { x: number; y: number; w: number; h: number }[];

      if (raw.length < 2) return;

      // Build one continuous path:
      //  FORWARD: for each pill, go from its left-center → around TOP half → right-center
      //           then straight connector to left-center of next pill
      //  REVERSE: from right-center of last pill → around BOTTOM half → left-center
      //           then straight connector back to right-center of prev pill
      //  CLOSE back to start (left-center of first pill)
      //
      // Each arc is EXACTLY 90°, using confirmed directions:
      //   left-center → top-left:   A r r 0 0 1  (CW in SVG Y-down = goes UP)
      //   top-right   → right-center: A r r 0 0 1
      //   right-center → bottom-right: A r r 0 0 1
      //   bottom-left → left-center: A r r 0 0 1
      // All sweep=1 because in SVG Y-down clockwise, each 90° step moves in the
      // correct direction around the pill.

      const r0 = raw[0].h / 2;
      let d = `M ${raw[0].x} ${raw[0].y + r0} `;

      // Forward — top halves
      for (let i = 0; i < raw.length; i++) {
        const { x, y, w, h } = raw[i];
        const r = h / 2;
        d += `A ${r} ${r} 0 0 1 ${x + r} ${y} `;          // left-center → top-left
        d += `L ${x + w - r} ${y} `;                        // top edge
        d += `A ${r} ${r} 0 0 1 ${x + w} ${y + r} `;       // top-right → right-center
        if (i < raw.length - 1) {
          const n = raw[i + 1];
          const nr = n.h / 2;
          d += `L ${n.x} ${n.y + nr} `;                     // connector → next left-center
        }
      }

      // Reverse — bottom halves
      for (let i = raw.length - 1; i >= 0; i--) {
        const { x, y, w, h } = raw[i];
        const r = h / 2;
        d += `A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} `;   // right-center → bottom-right
        d += `L ${x + r} ${y + h} `;                         // bottom edge
        d += `A ${r} ${r} 0 0 1 ${x} ${y + r} `;            // bottom-left → left-center
        if (i > 0) {
          const p = raw[i - 1];
          const pr = p.h / 2;
          d += `L ${p.x + p.w} ${p.y + pr} `;               // connector → prev right-center
        }
      }

      d += "Z";
      setInfo({ d, w: cr.width, h: cr.height });
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [cRef, bRefs]);

  useEffect(() => {
    if (!info.d || !pathRef.current) return;
    const frame = requestAnimationFrame(() => {
      const len = pathRef.current?.getTotalLength() ?? 0;
      if (!len) return;
      const wormLen = 60;
      const dur = 16000;
      wormRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.strokeDasharray = `${wormLen} ${len}`;
        el.animate(
          [{ strokeDashoffset: "0" }, { strokeDashoffset: `-${len}` }],
          { duration: dur, delay: -(i * dur) / WORM_COLORS.length, iterations: Infinity, easing: "linear" }
        );
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [info.d]);

  if (!info.d) return null;

  return (
    <svg
      ref={svgRef}
      className="pointer-events-none absolute inset-0"
      width={info.w}
      height={info.h}
      fill="none"
    >
      {/* Static base — subtle pill outlines + connectors */}
      <path ref={pathRef} d={info.d} stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      {/* Animated worms */}
      {WORM_COLORS.map((color, i) => (
        <path
          key={color}
          ref={el => { wormRefs.current[i] = el; }}
          d={info.d}
          stroke={color}
          strokeWidth="0.8"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 3px ${color})` }}
        />
      ))}
    </svg>
  );
}

function Pricing() {
  const t = useTranslations("pricing");
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const [mobileCard, setMobileCard] = useState(0);
  const [expandedMobileTier, setExpandedMobileTier] = useState<number | null>(null);
  const cRef  = useRef<HTMLDivElement>(null);
  const bRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardsRef = useRef<HTMLDivElement>(null);

  const SERVICES = [
    {
      key: "landing",
      tiers: [
        { label: t("tiers.starter"), sub: t("tiers.starterSub"), price: "$699",    features: [t("landing_features.s1"), t("landing_features.s2"), t("landing_features.s3"), t("landing_features.s4"), t("landing_features.s5")], popular: false, cta: t("cta") },
        { label: t("tiers.pro"),     sub: t("tiers.proSub"),     price: "$1,200",  features: [t("landing_features.p1"), t("landing_features.p2"), t("landing_features.p3"), t("landing_features.p4"), t("landing_features.p5"), t("landing_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"),  sub: t("tiers.customSub"),  price: null,      features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
    {
      key: "website",
      tiers: [
        { label: t("tiers.starter"), sub: t("websiteCards.starterSub"), price: "$1,500",  features: [t("website_features.s1"), t("website_features.s2"), t("website_features.s3"), t("website_features.s4"), t("website_features.s5")], popular: false, cta: t("cta") },
        { label: t("tiers.pro"),     sub: t("websiteCards.proSub"),     price: "$3,000",  features: [t("website_features.p1"), t("website_features.p2"), t("website_features.p3"), t("website_features.p4"), t("website_features.p5"), t("website_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"),  sub: t("websiteCards.customSub"),  price: null,      features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
    {
      key: "store",
      tiers: [
        { label: t("tiers.starter"), sub: t("storeCards.starterSub"), price: "$2,500",  features: [t("store_features.s1"), t("store_features.s2"), t("store_features.s3"), t("store_features.s4"), t("store_features.s5")], popular: false, cta: t("cta") },
        { label: t("tiers.pro"),     sub: t("storeCards.proSub"),     price: "$5,000",  features: [t("store_features.p1"), t("store_features.p2"), t("store_features.p3"), t("store_features.p4"), t("store_features.p5"), t("store_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"),  sub: t("storeCards.customSub"),  price: null,      features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
    {
      key: "webapp",
      tiers: [
        { label: t("tiers.mvp"),     sub: t("webappCards.mvpSub"),     price: "$6,000",  features: [t("webapp_features.s1"), t("webapp_features.s2"), t("webapp_features.s3"), t("webapp_features.s4"), t("webapp_features.s5")], popular: false, cta: t("cta") },
        { label: t("tiers.pro"),     sub: t("webappCards.proSub"),     price: "$12,000", features: [t("webapp_features.p1"), t("webapp_features.p2"), t("webapp_features.p3"), t("webapp_features.p4"), t("webapp_features.p5"), t("webapp_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"),  sub: t("webappCards.customSub"),  price: null,      features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
    {
      key: "support",
      tiers: [
        { label: "Basic",  sub: t("supportCards.basicSub"), price: "$149/mo", features: [t("support_features.s1"), t("support_features.s2"), t("support_features.s3"), t("support_features.s4"), t("support_features.s5")], popular: false, cta: t("cta") },
        { label: "Growth", sub: t("supportCards.growthSub"), price: "$349/mo", features: [t("support_features.p1"), t("support_features.p2"), t("support_features.p3"), t("support_features.p4"), t("support_features.p5"), t("support_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"), sub: t("supportCards.customSub"), price: null, features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
  ] as const;

  const current = SERVICES[active];
  const isSupport = current.key === "support";

  const ordered = [
    current.tiers.find((tier) => !tier.popular && tier.price),
    current.tiers.find((tier) => tier.popular),
    current.tiers.find((tier) => !tier.popular && !tier.price),
  ].filter((tier): tier is (typeof current.tiers)[number] => Boolean(tier));

  const tiersForRender = ordered.length === 3 ? ordered : [...current.tiers];

  const cardThemes = [
    { light: "#6484f5", dark: "#3b5bdb", darker: "#2a44c4", glow: "rgba(67,97,238,0.32)", icon: <Rocket size={18} strokeWidth={1.8} /> },
    { light: "#CCFF00", dark: "#a3cc00", darker: "#7fa000", glow: "rgba(204,255,0,0.28)", icon: <Zap size={18} strokeWidth={1.8} /> },
    { light: "#a855f7", dark: "#7c3aed", darker: "#5b21b6", glow: "rgba(124,58,237,0.34)", icon: <InfinityIcon size={18} strokeWidth={1.8} /> },
  ];

  const TIMELINES: Record<string, [string, string]> = {
    landing: [t("timeline.landingStarter"), t("timeline.landingPro")],
    website: [t("timeline.websiteStarter"), t("timeline.websitePro")],
    store:   [t("timeline.storeStarter"), t("timeline.storePro")],
    webapp:  [t("timeline.webappStarter"), t("timeline.webappPro")],
  };
  const timelines = TIMELINES[current.key] ?? ["–", "–"];
  const minimums = {
    landing: {
      starter: [t("minimum.landingStarter1"), t("minimum.landingStarter2"), t("minimum.landingStarter3"), t("minimum.landingStarter4")],
      pro: [t("minimum.landingPro1"), t("minimum.landingPro2"), t("minimum.landingPro3"), t("minimum.landingPro4")],
      custom: [t("minimum.custom1"), t("minimum.custom2"), t("minimum.custom3")],
    },
    website: {
      starter: [t("minimum.websiteStarter1"), t("minimum.websiteStarter2"), t("minimum.websiteStarter3"), t("minimum.websiteStarter4"), t("minimum.websiteStarter5")],
      pro: [t("minimum.websitePro1"), t("minimum.websitePro2"), t("minimum.websitePro3"), t("minimum.websitePro4"), t("minimum.websitePro5"), t("minimum.websitePro6")],
      custom: [t("minimum.websiteCustom1"), t("minimum.websiteCustom2"), t("minimum.websiteCustom3"), t("minimum.websiteCustom4"), t("minimum.websiteCustom5")],
    },
    store: {
      starter: [t("minimum.storeStarter1"), t("minimum.storeStarter2"), t("minimum.storeStarter3"), t("minimum.storeStarter4"), t("minimum.storeStarter5")],
      pro: [t("minimum.storePro1"), t("minimum.storePro2"), t("minimum.storePro3"), t("minimum.storePro4"), t("minimum.storePro5"), t("minimum.storePro6")],
      custom: [t("minimum.storeCustom1"), t("minimum.storeCustom2"), t("minimum.storeCustom3"), t("minimum.storeCustom4"), t("minimum.storeCustom5")],
    },
    webapp: {
      starter: [t("minimum.webappStarter1"), t("minimum.webappStarter2"), t("minimum.webappStarter3"), t("minimum.webappStarter4"), t("minimum.webappStarter5"), t("minimum.webappStarter6")],
      pro: [t("minimum.webappPro1"), t("minimum.webappPro2"), t("minimum.webappPro3"), t("minimum.webappPro4"), t("minimum.webappPro5"), t("minimum.webappPro6"), t("minimum.webappPro7")],
      custom: [t("minimum.webappCustom1"), t("minimum.webappCustom2"), t("minimum.webappCustom3"), t("minimum.webappCustom4"), t("minimum.webappCustom5")],
    },
    support: {
      starter: [t("minimum.supportStarter1"), t("minimum.supportStarter2"), t("minimum.supportStarter3"), t("minimum.supportStarter4"), t("minimum.supportStarter5")],
      pro: [t("minimum.supportPro1"), t("minimum.supportPro2"), t("minimum.supportPro3"), t("minimum.supportPro4"), t("minimum.supportPro5"), t("minimum.supportPro6")],
      custom: [t("minimum.supportCustom1"), t("minimum.supportCustom2"), t("minimum.supportCustom3"), t("minimum.supportCustom4"), t("minimum.supportCustom5")],
    },
  } as const;

  function selectService(index: number, target?: HTMLButtonElement | null) {
    setActive(index);
    setMobileCard(0);
    setExpandedMobileTier(null);
    target?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  function scrollMobileCard(index: number) {
    const container = cardsRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-pricing-card]"));
    const target = cards[index];
    if (!target) return;

    const left = target.offsetLeft - (container.clientWidth - target.clientWidth) / 2;
    container.scrollTo({ left, behavior: "smooth" });
    setMobileCard(index);
  }

  function syncMobileCardFromScroll() {
    const container = cardsRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-pricing-card]"));
    if (!cards.length) return;

    const viewportCenter = container.scrollLeft + container.clientWidth / 2;
    const closest = cards.reduce(
      (best, card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        return distance < best.distance ? { index, distance } : best;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY }
    ).index;

    if (closest !== mobileCard) setMobileCard(closest);
  }

  return (
    <section id="pricing" className="relative scroll-mt-24 pb-20 pt-6 md:pb-28 md:pt-10">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        {/* Header */}
        <FadeUp>
        <div className="mb-12 flex flex-col items-start gap-3">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
            <span className="h-px w-6 bg-white/20" />
            {t("label")}
          </p>
          <h2 className="font-display text-[40px] font-black uppercase leading-none tracking-tight sm:text-[52px] md:text-[60px]">
            <span className="heading-stroke">{t("title")}</span>
            {" "}
            <span className="text-[#CCFF00]">{t("titleAccent")}</span>
          </h2>
        </div>
        </FadeUp>

        {/* Service tabs */}
        <FadeUp delay={0.1}>
        <div className="mb-6 md:mb-10">
          {/* Desktop: SVG border-trace worms travel pill borders + connectors */}
          <LayoutGroup>
            <div ref={cRef} className="relative hidden lg:inline-flex lg:items-center lg:gap-2">
              {/* SVG worm animation overlay */}
              <TabConnector cRef={cRef} bRefs={bRefs} />

              {SERVICES.map((s, i) => (
                <motion.button
                  key={s.key}
                  ref={el => { bRefs.current[i] = el; }}
                  onClick={(event) => selectService(i, event.currentTarget)}
                  whileTap={{ scale: 0.96 }}
                  className="relative rounded-full px-5 py-2 outline-none"
                  aria-pressed={active === i}
                  style={{ border: "1px solid transparent" }}
                >
                  {active === i && (
                    <motion.div
                      layoutId="pricing-tab-bg"
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "radial-gradient(ellipse at center, rgba(204,255,0,0.13) 0%, rgba(204,255,0,0.04) 100%)",
                        border: "1.5px solid rgba(204,255,0,0.55)",
                        boxShadow: "0 0 12px 2px rgba(204,255,0,0.25), inset 0 0 10px rgba(204,255,0,0.08)",
                      }}
                      transition={{ type: "spring", bounce: 0.16, duration: 0.48 }}
                    />
                  )}
                  <motion.span
                    className="relative z-10 block text-[14px] font-bold"
                    animate={{
                      filter: active === i
                        ? "drop-shadow(0 0 6px #CCFF00) drop-shadow(0 0 16px rgba(204,255,0,0.7))"
                        : "drop-shadow(0 0 0px transparent)",
                      color: active === i ? "#CCFF00" : "rgba(255,255,255,0.4)",
                    }}
                    whileHover={{ y: -1, color: active === i ? "#CCFF00" : "rgba(255,255,255,0.68)" }}
                    transition={{ duration: 0.3 }}
                  >
                    {t(`services.${s.key}` as Parameters<typeof t>[0])}
                  </motion.span>
                </motion.button>
              ))}
            </div>
          </LayoutGroup>

          {/* Mobile: centered animated pills */}
          <LayoutGroup>
            <div className="relative -mx-6 lg:hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#07070d] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#07070d] to-transparent" />

              <div className="flex snap-x gap-2 overflow-x-auto px-6 pb-2 [scroll-padding-inline:1.5rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {SERVICES.map((s, i) => (
                  <motion.button
                    key={s.key}
                    onClick={(event) => selectService(i, event.currentTarget)}
                    whileTap={{ scale: 0.96 }}
                    className="relative h-11 shrink-0 snap-start rounded-full px-4 outline-none"
                    aria-pressed={active === i}
                  >
                    <span className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.025]" />
                    {active === i && (
                      <motion.span
                        layoutId="pricing-mobile-tab-bg"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: "radial-gradient(ellipse at center, rgba(204,255,0,0.13) 0%, rgba(204,255,0,0.04) 100%)",
                          border: "1.5px solid rgba(204,255,0,0.5)",
                          boxShadow: "0 0 10px rgba(204,255,0,0.2), inset 0 0 10px rgba(204,255,0,0.08)",
                        }}
                        transition={{ type: "spring", bounce: 0.18, duration: 0.44 }}
                      />
                    )}
                    <motion.span
                      className="relative z-10 block whitespace-nowrap text-[14px] font-black"
                      animate={{
                        color: active === i ? "#CCFF00" : "rgba(255,255,255,0.4)",
                        filter: active === i ? "drop-shadow(0 0 7px rgba(204,255,0,0.55))" : "drop-shadow(0 0 0 transparent)",
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      {t(`services.${s.key}` as Parameters<typeof t>[0])}
                    </motion.span>
                  </motion.button>
                ))}
              </div>
            </div>
          </LayoutGroup>
        </div>
        </FadeUp>

        <div className="mb-1 flex items-center justify-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => scrollMobileCard(Math.max(0, mobileCard - 1))}
            disabled={mobileCard === 0}
            aria-label="Previous pricing card"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/55 transition-all disabled:opacity-30"
          >
            <ChevronLeft size={18} strokeWidth={2.4} />
          </button>

          <div className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3">
            {tiersForRender.map((tier, idx) => (
              <button
                key={`${tier.label}-dot`}
                type="button"
                onClick={() => scrollMobileCard(idx)}
                aria-label={`Show ${tier.label} pricing card`}
                aria-current={mobileCard === idx}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    mobileCard === idx ? "h-2.5 w-5 bg-[#CCFF00]" : "h-2 w-2 bg-white/20"
                  }`}
                />
              </button>
            ))}
            <span className="min-w-8 text-center text-[11px] font-black tabular-nums text-white/55">
              {mobileCard + 1}/{tiersForRender.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollMobileCard(Math.min(tiersForRender.length - 1, mobileCard + 1))}
            disabled={mobileCard === tiersForRender.length - 1}
            aria-label="Next pricing card"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/55 transition-all disabled:opacity-30"
          >
            <ChevronRight size={18} strokeWidth={2.4} />
          </button>
        </div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            ref={cardsRef}
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onScroll={syncMobileCardFromScroll}
            className="-mx-6 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-6 pb-6 pr-[18vw] pt-2 [scroll-padding-inline:1.5rem] lg:mx-0 lg:grid lg:grid-cols-3 lg:items-stretch lg:justify-center lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0 lg:pr-0 lg:pt-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tiersForRender.map((tier, idx) => {
              const theme = cardThemes[idx] ?? cardThemes[1];
              const isCenter = idx === 1;
              const isCustom = !tier.price;
              const tl = idx === 0 ? timelines[0] : timelines[1];
              const ribbonLabel = tier.price ?? t("custom");
              const minimumKey = isCustom ? "custom" : tier.popular ? "pro" : "starter";
              const minimumList = minimums[current.key][minimumKey].slice(0, 6);
              const serviceHref = `/${locale}/services/${current.key}`;
              const isMobileExpanded = expandedMobileTier === idx;

              return (
                <motion.article
                  key={`${tier.label}-${active}`}
                  data-pricing-card
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative flex w-[82vw] max-w-[350px] shrink-0 snap-center flex-col sm:w-[340px] lg:w-[340px] lg:max-w-none xl:w-[360px] ${isCenter ? "lg:-mt-3" : ""}`}
	                  style={{
	                    transform: isCenter ? "scale(1.02)" : "none",
	                    transformOrigin: "center top",
	                  }}
	                >
	                  <div
	                    className="relative flex flex-1 flex-col overflow-hidden rounded-[18px] bg-white shadow-[0_20px_44px_rgba(0,0,0,0.38)] ring-1 ring-white/10 lg:hidden"
	                  >
	                    <div
	                      className="relative overflow-hidden px-5 pb-6 pt-5"
	                      style={{
	                        background: `radial-gradient(circle at 84% 8%, ${theme.glow} 0%, transparent 42%), linear-gradient(145deg, #151d3d 0%, #090d1d 72%)`,
	                      }}
	                    >
	                      <div
	                        className="pointer-events-none absolute inset-0 opacity-35"
	                        style={{
	                          backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
	                          backgroundSize: "24px 24px",
	                          WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 82%)",
	                          maskImage: "linear-gradient(to bottom, #000, transparent 82%)",
	                        }}
	                      />
	                      <div
	                        className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full blur-3xl"
	                        style={{ backgroundColor: theme.light, opacity: 0.14 }}
	                      />
	                      <div
	                        className="absolute inset-x-0 top-0 h-[3px]"
	                        style={{ background: `linear-gradient(90deg, ${theme.light}, ${theme.dark})` }}
	                      />

	                      <div className="relative flex items-center justify-between gap-3">
	                        <div className="flex min-w-0 items-center gap-3">
	                          <span
	                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-white/10 backdrop-blur-md"
	                            style={{ background: `${theme.light}18`, color: theme.light, boxShadow: `0 8px 24px ${theme.glow}` }}
	                          >
	                            {theme.icon}
	                          </span>
	                          <div className="min-w-0">
	                            <p className="font-display truncate text-[20px] font-black uppercase leading-none text-white">{tier.label}</p>
	                            <p className="mt-1.5 text-[10px] font-black uppercase tracking-[0.17em] text-white/40">
	                              {isCustom ? t("customSub") : isSupport ? t("perMonth") : t("perProject")}
	                            </p>
	                          </div>
	                        </div>
	                        <Link
	                          href={serviceHref}
	                          aria-label={t("details")}
	                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/50 backdrop-blur-md transition-colors active:bg-white/10 active:text-white"
	                        >
	                          <Info size={16} strokeWidth={2.1} />
	                        </Link>
	                      </div>

	                      <div className="relative mt-8">
	                        <div className="flex items-center gap-2">
	                          <span className="h-px w-5" style={{ backgroundColor: theme.light }} />
	                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/42">
	                            {isCustom ? t("individual") : t("from")}
	                          </span>
	                        </div>
	                        <div className="mt-2 flex items-end justify-between gap-3">
	                          <p
	                            className={`font-display font-black leading-none tracking-[-0.03em] ${isCustom ? "text-[34px]" : "text-[48px]"}`}
	                            style={{ color: theme.light === "#CCFF00" ? "#CCFF00" : "#ffffff", textShadow: `0 10px 32px ${theme.glow}` }}
	                          >
	                            {ribbonLabel}
	                          </p>
	                          {isCenter && (
	                            <span
	                              className="mb-1 rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em]"
	                              style={{ background: `${theme.light}14`, borderColor: `${theme.light}38`, color: theme.light }}
	                            >
	                              {t("popular")}
	                            </span>
	                          )}
	                        </div>
	                        <div className="mt-5 flex items-center gap-2">
	                          <span className="h-1 w-12 rounded-full" style={{ backgroundColor: theme.light }} />
	                          <span className="h-px flex-1 bg-white/10" />
	                          <span className="h-1 w-1 rounded-full bg-white/25" />
	                        </div>
	                      </div>
	                    </div>

	                    <div className="flex flex-col bg-white text-[#182033]">
	                      <motion.button
	                        layout
	                        type="button"
	                        aria-expanded={isMobileExpanded}
	                        aria-controls={`pricing-details-${active}-${idx}`}
	                        onClick={() => setExpandedMobileTier(isMobileExpanded ? null : idx)}
	                        className="flex items-end justify-between gap-3 px-5 pb-3 pt-4 text-left"
	                      >
	                        <span className="min-w-0 flex-1">
	                          <AnimatePresence initial={false}>
	                            {!isMobileExpanded && (
	                              <motion.span
	                                initial={{ opacity: 0, height: 0 }}
	                                animate={{ opacity: 1, height: "auto" }}
	                                exit={{ opacity: 0, height: 0 }}
	                                transition={{ duration: 0.25 }}
	                                className="mb-2 block overflow-hidden whitespace-nowrap text-[13px] font-semibold text-[#626b7d]"
	                                style={{
	                                  WebkitMaskImage: "linear-gradient(to right, #000 0%, #000 58%, transparent 92%)",
	                                  maskImage: "linear-gradient(to right, #000 0%, #000 58%, transparent 92%)",
	                                }}
	                              >
	                                {tier.sub}
	                              </motion.span>
	                            )}
	                          </AnimatePresence>
	                          <span className="block text-[12px] font-black uppercase tracking-[0.12em] text-[#687080]">
	                            {isMobileExpanded ? t("collapse") : t("expand")}
	                          </span>
	                        </span>
	                        <motion.span
	                          animate={{ rotate: isMobileExpanded ? 180 : 0 }}
	                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
	                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0f2f7]"
	                          style={{ color: theme.dark }}
	                        >
	                          <ChevronDown size={17} strokeWidth={2.6} />
	                        </motion.span>
	                      </motion.button>

	                      <AnimatePresence initial={false}>
	                        {isMobileExpanded && (
	                          <motion.div
	                            id={`pricing-details-${active}-${idx}`}
	                            initial={{ height: 0, opacity: 0 }}
	                            animate={{ height: "auto", opacity: 1 }}
	                            exit={{ height: 0, opacity: 0 }}
	                            transition={{ height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.22 } }}
	                            className="overflow-hidden"
	                          >
	                            <div className="px-5 pb-1 pt-5">
	                              <p className="mb-4 text-[14px] font-semibold leading-snug text-[#687080]">{tier.sub}</p>

	                              <div className="mb-4 flex items-center justify-between gap-3 rounded-[14px] bg-[#f2f4f8] px-3.5 py-3">
	                                <span className="flex items-center gap-1.5 text-[13px] font-bold text-[#7b8190]">
	                                  <Clock3 size={13} strokeWidth={2.2} />
	                                  {t("delivery")}
	                                </span>
	                                <span className="text-[13px] font-black" style={{ color: theme.dark }}>
	                                  {isCustom ? t("flexible") : tl}
	                                </span>
	                              </div>

	                              <div className="mb-5">
	                                <span
	                                  className="mb-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.12em]"
	                                  style={{ background: `${theme.light}1f`, color: theme.dark }}
	                                >
	                                  <ShieldCheck size={12} strokeWidth={2.5} />
	                                  {t("minimumLabel")}
	                                </span>
	                                <ul className="flex flex-col gap-2.5">
	                                  {minimumList.slice(0, 4).map((f, fi) => (
	                                    <li key={fi} className="flex items-start gap-2.5">
	                                      <span
	                                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
	                                        style={{ background: `${theme.light}26`, color: theme.dark }}
	                                      >
	                                        <Check size={11} strokeWidth={3} />
	                                      </span>
	                                      <span className="text-[14px] font-semibold leading-snug text-[#687080]">{f}</span>
	                                    </li>
	                                  ))}
	                                </ul>
	                              </div>
	                            </div>
	                          </motion.div>
	                        )}
	                      </AnimatePresence>

	                      <div className="px-5 pb-5 pt-3">
	                        <Link
	                          href={serviceHref}
	                          className="flex h-12 items-center justify-between gap-3 rounded-[14px] px-4 text-[13px] font-black uppercase tracking-[0.08em] transition-all duration-300 active:scale-[0.98]"
	                          style={{
	                            background: `linear-gradient(135deg, ${theme.light} 0%, ${theme.dark} 100%)`,
	                            color: theme.light === "#CCFF00" ? "#111827" : "#fff",
	                            boxShadow: `0 12px 24px ${theme.glow}`,
	                          }}
	                        >
	                          <span className="truncate">{tier.cta}</span>
	                          <span
	                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
	                            style={{ background: theme.light === "#CCFF00" ? "rgba(17,24,39,0.12)" : "rgba(255,255,255,0.18)" }}
	                          >
	                            <ChevronRight size={17} strokeWidth={2.6} />
	                          </span>
	                        </Link>
	                      </div>
	                    </div>
	                  </div>

	                  <div
	                    className="relative hidden flex-1 flex-col overflow-visible rounded-[18px] pt-[76px] lg:flex lg:pt-[86px] lg:[filter:var(--pricing-card-filter)]"
	                    style={{
	                      "--pricing-card-filter": isCenter ? `drop-shadow(0 28px 38px ${theme.glow})` : "drop-shadow(0 18px 28px rgba(0,0,0,0.34))",
	                    } as React.CSSProperties}
                  >
                    <div className="absolute left-0 right-0 top-0 z-20 flex h-[76px] flex-col items-center justify-start rounded-t-[12px] bg-[#17224f] px-4 pt-5 shadow-[0_14px_28px_rgba(0,0,0,0.22)] md:h-[86px] md:pt-5">
                      <Link
                        href={serviceHref}
                        aria-label={t("details")}
                        className="group/info absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white/45 transition-all duration-200 hover:border-white/25 hover:bg-white/14 hover:text-white md:h-7 md:w-7"
                      >
                        <Info size={12} strokeWidth={2.2} className="md:h-[14px] md:w-[14px]" />
                        <span className="pointer-events-none absolute right-0 top-full z-20 mt-2 whitespace-nowrap rounded-full bg-[#07070d] px-3 py-1.5 text-[14px] font-bold normal-case tracking-normal text-white opacity-0 shadow-[0_10px_24px_rgba(0,0,0,0.35)] ring-1 ring-white/10 transition-opacity duration-150 group-hover/info:opacity-100">
                          {t("details")}
                        </span>
                      </Link>
                      <p className="font-display text-[17px] font-black uppercase leading-none tracking-[0.03em] text-white md:text-[20px]">{tier.label}</p>
                      <p className="mt-1 text-[14px] font-bold uppercase tracking-[0.1em] text-white/45 md:tracking-[0.12em]">
                        {isCenter ? t("popular") : isCustom ? t("customSub") : isSupport ? t("perMonth") : t("perProject")}
                      </p>
                    </div>

                    <div className="relative z-30 h-[56px] md:h-[64px]">
                      <div
                        className="absolute inset-y-0 -left-5 -right-5 flex items-center justify-center"
                        style={{ background: `linear-gradient(90deg, ${theme.dark} 0%, ${theme.light} 100%)` }}
                      >
                        <div className="absolute bottom-[-18px] left-0 h-[18px] w-5"
                          style={{ background: theme.darker, clipPath: "polygon(0 0, 100% 0, 100% 100%)" }} />
                        <div className="absolute right-0 top-[-28px] h-7 w-5"
                          style={{ background: theme.darker, clipPath: "polygon(0 0, 100% 100%, 0 100%)" }} />
                        <p
                          className="font-display text-[26px] font-black leading-none text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.16)] md:text-[34px]"
                          style={{ color: theme.light === "#CCFF00" ? "#111827" : "#fff" }}
                        >
                          {ribbonLabel}
                        </p>
                        {!isCustom && (
                          <span
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] font-black uppercase tracking-[0.1em] md:left-6 md:tracking-[0.12em]"
                            style={{ color: theme.light === "#CCFF00" ? "rgba(17,24,39,0.55)" : "rgba(255,255,255,0.62)" }}
                          >
                            {t("from")}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col rounded-b-[18px] bg-white px-5 pb-5 pt-6 text-[#182033] md:px-6 md:pb-5 md:pt-7">
                      <p className="mb-4 min-h-[34px] text-[13px] font-semibold leading-snug text-[#6d7483] sm:text-[14px]">{tier.sub}</p>

                      <div className="mb-3 flex items-center justify-between gap-3 rounded-full bg-[#f2f4f8] px-3 py-2 md:mb-4 md:px-3.5">
                        <span className="flex items-center gap-1.5 text-[14px] font-bold text-[#7b8190]">
                          <Clock3 size={12} strokeWidth={2.2} />
                          {t("delivery")}
                        </span>
                        <span className="text-[14px] font-black" style={{ color: theme.dark }}>
                          {isCustom ? t("flexible") : tl}
                        </span>
                      </div>

                      <div className="mb-5">
                        <div className="mb-3 flex items-center gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[14px] font-black uppercase tracking-[0.08em] md:tracking-[0.12em]"
                            style={{ background: `${theme.light}22`, color: theme.dark }}
                          >
                            <ShieldCheck size={12} strokeWidth={2.5} />
                            {t("minimumLabel")}
                          </span>
                        </div>
                        <ul className="flex flex-col gap-2 md:gap-2.5">
                          {minimumList.map((f, fi) => (
                            <li key={fi} className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                                style={{ background: `${theme.light}2e`, color: theme.dark }}>
                                <Check size={10} strokeWidth={3} />
                              </span>
                              <span className="text-[14px] font-semibold leading-snug text-[#687080]">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className="group/cta mt-auto flex justify-center gap-3"
                        role="group"
                        aria-label={tier.cta}
                      >
                        <Link
                          href={serviceHref}
                          className="h-10 rounded-full px-3 text-[14px] font-black uppercase tracking-[0.03em] transition-all duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:brightness-105 md:h-12 md:px-6 md:tracking-[0.12em]"
                          style={{
                            background: `linear-gradient(135deg, ${theme.light} 0%, ${theme.dark} 100%)`,
                            color: theme.light === "#CCFF00" ? "#111827" : "#fff",
                            boxShadow: `0 10px 22px ${theme.glow}`,
                          }}
                        >
                          <span className="flex h-full items-center text-center leading-tight">{tier.cta}</span>
                        </Link>
                        <Link
                          href={serviceHref}
                          aria-label={tier.cta}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:brightness-105 md:h-12 md:w-12"
                          style={{
                            background: `linear-gradient(135deg, ${theme.light} 0%, ${theme.dark} 100%)`,
                            color: theme.light === "#CCFF00" ? "#111827" : "#fff",
                            boxShadow: `0 10px 22px ${theme.glow}`,
                          }}
                        >
                          <svg
                            width="17" height="17" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5"
                            strokeLinecap="round" strokeLinejoin="round"
                            className="-rotate-45 transition-transform duration-300 group-hover/cta:rotate-0"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}

function BentoCard({ color, img, idx, name, tag, href, mobilePresentation = false, className = "", style, textSize = "text-xl md:text-2xl", pos = "center center" }: {
  color: string; img: string; idx: number; name: string; tag: string;
  href: string; mobilePresentation?: boolean; className?: string; style?: React.CSSProperties; textSize?: string; pos?: string;
}) {
  return (
    <Link href={href} className={`block ${className}`}>
      <motion.div
        whileHover={mobilePresentation ? undefined : "hovered"}
        initial="idle"
        className="group relative cursor-pointer overflow-hidden rounded-2xl"
        style={style}
      >
      {/* Photo */}
      <Image
        src={img}
        alt={name}
        fill
        loading="lazy"
        quality={75}
        sizes={mobilePresentation ? "(max-width: 1023px) 76vw, 1px" : "(min-width: 1024px) 32vw, 1px"}
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${mobilePresentation ? "" : "group-hover:scale-110"}`}
        style={{ objectPosition: pos }}
      />

      {/* Slight darkening on hover keeps text readable */}
      <div className={`absolute inset-0 bg-black/5 transition-colors duration-500 ${mobilePresentation ? "" : "group-hover:bg-black/35"}`} />

      {/* Color tint on hover */}
      <div
        className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${mobilePresentation ? "" : "group-hover:opacity-10"}`}
        style={{ background: color }}
      />

      {/* Gradient bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />

      {/* Index */}
      <div className="absolute right-3.5 top-3.5 font-mono text-[14px] font-bold text-white/25">
        {String(idx).padStart(2, "0")}
      </div>

      {/* Hover border */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        variants={{
          idle:    { boxShadow: mobilePresentation ? "none" : "inset 0 0 0 1px rgba(255,255,255,0.07)" },
          hovered: { boxShadow: mobilePresentation ? "none" : `inset 0 0 0 1.5px ${color}90, 0 16px 56px ${color}28` },
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Top line */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        variants={{ idle: { scaleX: 0 }, hovered: { scaleX: mobilePresentation ? 0 : 1 } }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Hover tag stays independent from the title, so long translations cannot push it away */}
      <motion.span
        className="absolute left-5 right-14 top-4 max-h-[2.5em] overflow-hidden text-[10px] font-black uppercase leading-[1.25] tracking-[0.14em]"
        style={{ color }}
        variants={{ idle: { opacity: mobilePresentation ? 1 : 0 }, hovered: { opacity: 1 } }}
        transition={{ duration: 0.25 }}
      >
        {tag}
      </motion.span>

      {/* Title remains fixed at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className={`font-black leading-tight text-white ${textSize}`}>{name}</p>
      </div>
      </motion.div>
    </Link>
  );
}





function Industries() {
  const t = useTranslations("industries");
  const locale = useLocale();
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [mobileIndustryIndex, setMobileIndustryIndex] = useState(0);

  const CARDS = [
    { key: "ecommerce",    slug: "ecommerce",    color: "#CCFF00", img: "/image/industries/ecommerce.webp",    pos: "center 50%" },
    { key: "food",         slug: "food-horeca",   color: "#f59e0b", img: "/image/industries/food.webp",         pos: "center 50%" },
    { key: "beauty",       slug: "beauty-wellness", color: "#f472b6", img: "/image/industries/beauty.webp",     pos: "center 50%" },
    { key: "construction", slug: "construction-real-estate", color: "#fb923c", img: "/image/industries/construction.webp", pos: "center 50%" },
    { key: "education",    slug: "education",    color: "#60a5fa", img: "/image/industries/education.webp",    pos: "center 50%" },
    { key: "healthcare",   slug: "healthcare",   color: "#34d399", img: "/image/industries/healthcare.webp",   pos: "center 50%" },
    { key: "saas",         slug: "it-saas",      color: "#a78bfa", img: "/image/industries/saas.webp",         pos: "center 50%" },
    { key: "finance",      slug: "finance-consulting", color: "#fbbf24", img: "/image/industries/finance.webp", pos: "center 50%" },
  ] as const;

  const scrollToMobileIndustry = (index: number) => {
    const track = mobileTrackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const updateMobileIndustryIndex = () => {
    const track = mobileTrackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      const card = child as HTMLElement;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - trackCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setMobileIndustryIndex((current) => current === closestIndex ? current : closestIndex);
  };

  return (
    <section id="industries" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header */}
        <FadeUp>
        <div className="mb-12 flex flex-col items-start gap-3">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
            <span className="h-px w-6 bg-white/20" />
            {t("label")}
          </p>
          <h2 className="font-display text-[40px] font-black uppercase leading-none tracking-tight sm:text-[52px] md:text-[60px]">
            <span className="heading-stroke">{t("title")}</span>
            {" "}
            <span className="text-[#CCFF00]">{t("titleAccent")}</span>
          </h2>
        </div>
        </FadeUp>

        {/* Mobile swipe carousel */}
        <div className="-mx-6 lg:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={updateMobileIndustryIndex}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-5 pr-[14vw] [scroll-padding-inline:1.5rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CARDS.map((card, index) => (
              <div
                key={card.key}
                className="w-[76vw] max-w-[320px] shrink-0 snap-center [scroll-snap-stop:always]"
              >
                <BentoCard
                  href={`/${locale}/industries/${card.slug}`}
                  mobilePresentation
                  style={{ height: 280 }}
                  color={card.color}
                  img={card.img}
                  idx={index + 1}
                  pos={card.pos}
                  name={t(card.key as Parameters<typeof t>[0])}
                  tag={t(`${card.key}Tag` as Parameters<typeof t>[0])}
                  textSize="text-xl"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between px-6">
            <div className="flex gap-0.5">
                {CARDS.map((card, index) => (
                  <button
                    key={card.key}
                    type="button"
                    aria-label={`${index + 1} / ${CARDS.length}`}
                    onClick={() => scrollToMobileIndustry(index)}
                    className="grid h-6 min-w-6 place-items-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-full transition-all duration-300 ${index === mobileIndustryIndex ? "w-5 bg-[#CCFF00]" : "w-1.5 bg-white/35"}`}
                    />
                  </button>
                ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                aria-label={t("previous")}
                disabled={mobileIndustryIndex === 0}
                onClick={() => scrollToMobileIndustry(Math.max(0, mobileIndustryIndex - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-[#CCFF00]/50 hover:text-[#CCFF00] disabled:opacity-25"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                aria-label={t("next")}
                disabled={mobileIndustryIndex === CARDS.length - 1}
                onClick={() => scrollToMobileIndustry(Math.min(CARDS.length - 1, mobileIndustryIndex + 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-[#CCFF00]/50 hover:text-[#CCFF00] disabled:opacity-25"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop bento grid */}
        <div className="hidden flex-col gap-3 lg:flex">

          {/* ROW 1: big left + 2x2 right */}
          <div className="flex flex-col gap-3 lg:flex-row">
            {/* E-commerce — tall dominant card */}
            <SlideIn from="left" className="lg:w-[42%]">
              <BentoCard style={{ height: 260 }}
                href={`/${locale}/industries/${CARDS[0].slug}`}
                color={CARDS[0].color} img={CARDS[0].img} idx={1} pos={CARDS[0].pos}
                name={t(CARDS[0].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[0].key}Tag` as Parameters<typeof t>[0])}
                textSize="text-2xl md:text-3xl"
              />
            </SlideIn>
            {/* Right: 2x2 grid */}
            <SlideIn from="right" delay={0.1} className="grid grid-cols-2 gap-3 lg:flex-1">
              <BentoCard style={{ height: 124 }}
                href={`/${locale}/industries/${CARDS[1].slug}`}
                color={CARDS[1].color} img={CARDS[1].img} idx={2} pos={CARDS[1].pos}
                name={t(CARDS[1].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[1].key}Tag` as Parameters<typeof t>[0])}
              />
              <BentoCard style={{ height: 124 }}
                href={`/${locale}/industries/${CARDS[2].slug}`}
                color={CARDS[2].color} img={CARDS[2].img} idx={3} pos={CARDS[2].pos}
                name={t(CARDS[2].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[2].key}Tag` as Parameters<typeof t>[0])}
              />
              <BentoCard style={{ height: 124 }}
                href={`/${locale}/industries/${CARDS[3].slug}`}
                color={CARDS[3].color} img={CARDS[3].img} idx={4} pos={CARDS[3].pos}
                name={t(CARDS[3].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[3].key}Tag` as Parameters<typeof t>[0])}
              />
              <BentoCard style={{ height: 124 }}
                href={`/${locale}/industries/${CARDS[4].slug}`}
                color={CARDS[4].color} img={CARDS[4].img} idx={5} pos={CARDS[4].pos}
                name={t(CARDS[4].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[4].key}Tag` as Parameters<typeof t>[0])}
              />
            </SlideIn>
          </div>

          {/* ROW 2: 3 equal */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <ScaleIn delay={0}>
              <BentoCard style={{ height: 180 }}
                href={`/${locale}/industries/${CARDS[5].slug}`}
                color={CARDS[5].color} img={CARDS[5].img} idx={6} pos={CARDS[5].pos}
                name={t(CARDS[5].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[5].key}Tag` as Parameters<typeof t>[0])}
              />
            </ScaleIn>
            <ScaleIn delay={0.1}>
              <BentoCard style={{ height: 180 }}
                href={`/${locale}/industries/${CARDS[6].slug}`}
                color={CARDS[6].color} img={CARDS[6].img} idx={7} pos={CARDS[6].pos}
                name={t(CARDS[6].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[6].key}Tag` as Parameters<typeof t>[0])}
              />
            </ScaleIn>
            <ScaleIn delay={0.2}>
              <BentoCard style={{ height: 180 }}
                href={`/${locale}/industries/${CARDS[7].slug}`}
                color={CARDS[7].color} img={CARDS[7].img} idx={8} pos={CARDS[7].pos}
                name={t(CARDS[7].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[7].key}Tag` as Parameters<typeof t>[0])}
              />
            </ScaleIn>
          </div>

        </div>
      </div>
    </section>
  );
}

function Included() {
  const t = useTranslations("included");

  const items = [
    { icon: <HiOutlinePaintBrush />, text: t("i1") },
    { icon: <HiOutlineDevicePhoneMobile />, text: t("i2") },
    { icon: <HiOutlineUserGroup />, text: t("i3") },
    { icon: <HiOutlineMagnifyingGlass />, text: t("i4") },
    { icon: <HiOutlineShieldCheck />, text: t("i5") },
    { icon: <HiOutlineDocumentText />, text: t("i6") },
    { icon: <HiOutlineAcademicCap />, text: t("i7") },
    { icon: <HiOutlineClipboardDocumentCheck />, text: t("i8") },
  ];

  return (
    <section className="relative overflow-hidden bg-[#07070d]">

      {/* Amber line + glow */}
      <div className="relative">
        <div className="h-[1.5px] w-full" style={{ background: "linear-gradient(90deg, transparent 5%, rgba(245,158,11,0.35) 30%, rgba(245,158,11,0.65) 50%, rgba(245,158,11,0.35) 70%, transparent 95%)" }} />
        <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d97706] opacity-10 blur-[60px]" />
      </div>

      {/* Title + Grid together */}
      <div className="mx-auto max-w-[1400px] px-6 pb-16 md:px-10">
        <FadeUp>
          <h2 className="py-10 font-display text-[28px] font-black uppercase leading-none tracking-tight sm:text-[36px] md:text-[44px]">
            <span className="heading-stroke">{t("title")}</span>
          </h2>
        </FadeUp>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {items.map((item, i) => (
            <FadeUp key={i} delay={i * 0.05}>
              <div className={`flex items-center gap-3 px-8 py-8 ${i % 4 !== 3 ? "border-r border-white/[0.07]" : ""} ${i < 4 ? "border-b border-white/[0.07]" : ""}`}>
                <span className="shrink-0 text-[22px] text-[#f59e0b]">{item.icon}</span>
                <p className="text-[14px] font-medium leading-snug text-white/60">{item.text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function CloudInfrastructure() {
  const t = useTranslations("cloudSection");

  const benefits = [
    { icon: <Globe2 />, badge: "EDGE CDN", title: t("benefit1Title"), description: t("benefit1Description"), tone: "bg-[#78d8ff] text-[#06101c]" },
    { icon: <DatabaseBackup />, badge: "AUTO BACKUP", title: t("benefit2Title"), description: t("benefit2Description"), tone: "bg-white/[0.055] text-white ring-1 ring-white/10" },
    { icon: <ShieldCheck />, badge: "SSL + WAF", title: t("benefit3Title"), description: t("benefit3Description"), tone: "bg-[#ccff00] text-[#07070d]" },
    { icon: <InfinityIcon />, badge: "99.9%", title: t("benefit4Title"), description: t("benefit4Description"), tone: "bg-[#151623] text-white ring-1 ring-white/10" },
    { icon: <Rocket />, badge: "AUTO SCALE", title: t("benefit5Title"), description: t("benefit5Description"), tone: "bg-[#241244] text-white ring-1 ring-[#9d6cff]/25" },
    { icon: <Zap />, badge: "24 / 7", title: t("benefit6Title"), description: t("benefit6Description"), tone: "bg-white text-[#07070d]" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#07070d] px-4 py-12 sm:px-6 md:py-20 lg:px-10">
      <div className="relative mx-auto max-w-[1400px]">
        <div className="relative z-20 grid grid-cols-1 items-center lg:grid-cols-[0.88fr_1.12fr]">
          <div className="px-2 pb-4 pt-4 text-center sm:px-6 lg:px-8 lg:py-14 lg:text-left xl:px-14">
            <FadeUp>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#9ee3ff]/20 bg-white/[0.055] px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#b7eaff] backdrop-blur-md">
                <Cloud size={16} />
                {t("label")}
              </div>

              <h2 className="font-display text-[38px] font-black uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-[50px] md:text-[58px] lg:text-[62px] xl:text-[70px]">
                <span className="block">{t("title")}</span>
                <span className="block text-[#78d8ff]">{t("titleAccent")}</span>
              </h2>

              <p className="mx-auto mt-6 max-w-[580px] text-[15px] font-medium leading-7 text-white/55 sm:text-[17px] lg:mx-0">
                {t("description")}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {[t("tag1"), t("tag2"), t("tag3")].map((tag, index) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-3.5 py-2 text-[11px] font-black shadow-[0_10px_28px_rgba(0,0,0,0.24)] ${
                      index === 0
                        ? "border-[#ccff00] bg-[#ccff00] text-[#07070d]"
                        : index === 1
                          ? "border-[#78d8ff] bg-[#78d8ff] text-[#06101c]"
                          : "border-white bg-white text-[#07070d]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </FadeUp>
          </div>

          <div className="relative min-h-[390px] sm:min-h-[460px] lg:min-h-[560px]">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-2 bottom-0 aspect-[2400/1587] sm:inset-x-8 lg:-left-[4%] lg:right-[1%] lg:bottom-0"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full"
              >
                <Image
                  src="/3D/cumulus-cloud.webp"
                  alt={t("imageAlt")}
                  fill
                  sizes="(max-width: 1024px) 94vw, 58vw"
                  className="object-contain drop-shadow-[0_35px_55px_rgba(25,117,171,0.38)]"
                />
              </motion.div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-3 top-5 z-30 rounded-2xl border border-white/15 bg-[#07111f]/78 px-4 py-3 text-left shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:left-12 sm:top-10 lg:left-[5%] lg:top-[14%]"
            >
              <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-white/60">
                <span className="h-2 w-2 rounded-full bg-[#ccff00] shadow-[0_0_16px_#ccff00]" />
                {t("statusLabel")}
              </p>
              <p className="mt-1.5 font-display text-[18px] font-black text-white sm:text-[21px]">{t("status")}</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute right-3 top-28 z-30 rounded-2xl bg-[#91ddff] px-4 py-3 text-[#06101c] shadow-[0_18px_55px_rgba(63,180,235,0.28)] sm:right-12 sm:top-16 lg:right-[8%] lg:top-[24%]"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.16em] opacity-80">{t("responseLabel")}</p>
              <p className="mt-1 font-display text-[22px] font-black">&lt; 200 ms</p>
            </motion.div>
          </div>
        </div>

        <div className="relative z-30 mx-auto mt-5 grid max-w-[1240px] gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.article
              key={benefit.badge}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className={`group relative min-h-[168px] overflow-hidden rounded-[21px] p-4 shadow-[0_22px_65px_rgba(0,0,0,0.2)] sm:p-5 ${benefit.tone}`}
            >
              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[15px] bg-current/10 [&>svg]:h-[22px] [&>svg]:w-[22px]">
                  {benefit.icon}
                </span>
                <span className="rounded-full border border-current/15 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.16em] opacity-65">
                  {benefit.badge}
                </span>
              </div>
              <h3 className="relative z-10 mt-5 max-w-[300px] font-display text-[18px] font-black leading-[1.05] sm:text-[20px]">
                {benefit.title}
              </h3>
              <p className="relative z-10 mt-2.5 max-w-[330px] pr-5 text-[12px] font-semibold leading-relaxed opacity-[0.58] sm:text-[13px]">
                {benefit.description}
              </p>
              <span className="pointer-events-none absolute bottom-2 right-4 font-display text-[58px] font-black leading-none opacity-[0.065] sm:text-[64px]">
                0{index + 1}
              </span>
            </motion.article>
          ))}
        </div>

        <FadeUp className="relative z-30 mt-8 flex justify-center md:mt-10">
          <Link
            href="#contact"
            className="group inline-flex min-h-12 items-center gap-3 rounded-2xl bg-white px-5 py-3.5 text-center text-[13px] font-black uppercase tracking-[0.08em] text-[#07101c] transition-transform duration-300 hover:-translate-y-1"
          >
            {t("cta")}
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#07101c] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={17} />
            </span>
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}

const CASES_META = [
  { img: "/image/portfolio/big-dream.webp", url: "bigdreamsbait.com/en/catalog/carp-reels", href: "https://bigdreamsbait.com/en", accent: "#f59e0b", gradient: "radial-gradient(ellipse 70% 90% at 85% 50%, rgba(245,158,11,0.52) 0%, rgba(217,119,6,0.28) 40%, transparent 72%)", fadeColor: "#0a0a10" },
  { img: "/image/cases/healthtrack-dashboard.webp", url: "healthtrackpro.app/dashboard", href: null, accent: "#10b981", gradient: "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(16,185,129,0.28) 0%, rgba(5,150,105,0.12) 40%, transparent 72%)", fadeColor: "#07110f" },
  { img: "/image/cases/finflow-dashboard.webp", url: "finflow.io/analytics", href: null, accent: "#6366f1", gradient: "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(99,102,241,0.28) 0%, rgba(79,70,229,0.12) 40%, transparent 72%)", fadeColor: "#080812" },
];

function Cases() {
  const t = useTranslations("cases");
  const [active, setActive] = useState(0);
  const m = CASES_META[active];

  const cases = [
    { name: t("c1Name"), desc: t("c1Desc"), stats: [{ value: t("c1S1Val"), label: t("c1S1Label") }, { value: t("c1S2Val"), label: t("c1S2Label") }], tags: t("c1Tags").split(",") },
    { name: t("c2Name"), desc: t("c2Desc"), stats: [{ value: t("c2S1Val"), label: t("c2S1Label") }, { value: t("c2S2Val"), label: t("c2S2Label") }], tags: t("c2Tags").split(",") },
    { name: t("c3Name"), desc: t("c3Desc"), stats: [{ value: t("c3S1Val"), label: t("c3S1Label") }, { value: t("c3S2Val"), label: t("c3S2Label") }], tags: t("c3Tags").split(",") },
  ];
  const c = cases[active];

  return (
    <section className="relative overflow-hidden bg-[#07070d] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Header */}
        <FadeUp>
          <div className="mb-8 flex items-start justify-between gap-3 md:mb-12 md:items-end">
            <div className="flex flex-col items-start gap-2">
              <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <span className="h-px w-6 bg-white/20" />
                {t("label")}
              </p>
              <h2 className="font-display text-[28px] font-black uppercase leading-none tracking-tight sm:text-[40px] md:text-[60px]">
                <span className="heading-stroke">{t("title")}</span>
                {" "}
                <span className="text-[#CCFF00]">{t("titleAccent")}</span>
              </h2>
            </div>

            {/* Prev / Next arrows */}
            <div className="flex shrink-0 items-center gap-2 pt-1 md:gap-3 md:pb-1 md:pt-0">
              <motion.button
                aria-label="Previous case"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setActive((active - 1 + CASES_META.length) % CASES_META.length)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/50 transition-colors hover:border-white/30 hover:text-white md:h-12 md:w-12"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </motion.button>
              <motion.button
                aria-label="Next case"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setActive((active + 1) % CASES_META.length)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/50 transition-colors hover:border-white/30 hover:text-white md:h-12 md:w-12"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </motion.button>
            </div>
          </div>
        </FadeUp>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl md:rounded-3xl"
            style={{
              background: "linear-gradient(135deg, #0d0d14 0%, #08080f 100%) padding-box, linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%) border-box",
              border: "1px solid transparent",
              WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
            }}
          >
            <div className="pointer-events-none absolute inset-0" style={{ background: m.gradient }} />

            <div className="relative min-h-[480px] lg:min-h-[520px]">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[250px] w-full sm:h-[310px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[58%]"
                style={{
                  WebkitMaskImage: "linear-gradient(90deg, #000 0%, #000 82%, rgba(0,0,0,0.72) 91%, transparent 100%)",
                  maskImage: "linear-gradient(90deg, #000 0%, #000 82%, rgba(0,0,0,0.72) 91%, transparent 100%)",
                }}
              >
                <div className="absolute inset-x-0 top-0 z-10 flex h-12 items-center gap-1.5 border-b border-white/[0.06] bg-[#171720]/95 px-4 backdrop-blur-md sm:h-14 sm:px-5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <div className="ml-2 flex min-w-0 flex-1 items-center rounded-md bg-white/[0.06] px-3 py-1.5 text-[12px] text-white/35 sm:ml-3 sm:text-[14px]">
                    <span className="truncate">https://{m.url}</span>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 top-12 sm:top-14" style={{ backgroundColor: m.fadeColor }}>
                  <Image
                    src={m.img}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-contain object-top"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%]"
                  style={{ background: `linear-gradient(to bottom, transparent, ${m.fadeColor})` }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-col px-5 pb-14 pt-0 sm:px-8 lg:ml-[58%] lg:min-h-[520px] lg:justify-center lg:px-10 lg:py-10 xl:px-12"
              >
                <div className="mb-5 flex justify-between gap-4 md:mb-8">
                  {c.stats.map((s: { value: string; label: string }, i: number) => (
                    <div key={i} className={i === 1 ? "text-right" : ""}>
                      <p className="font-display text-3xl font-black text-white md:text-5xl">{s.value}</p>
                      <p className="mt-1 text-[14px] font-semibold uppercase tracking-[0.18em] text-white/35 md:text-[14px]">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-4 flex flex-wrap gap-1.5 md:mb-6 md:gap-2">
                  {c.tags.map((tag: string) => (
                    <span key={tag} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[14px] font-semibold text-white/60 md:px-3.5 md:py-1.5 md:text-[14px]">
                      {TECH_ICONS[tag] && <span className="text-[14px] text-white/40">{TECH_ICONS[tag]}</span>}
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mb-2 font-display text-xl font-black md:mb-3 md:text-3xl" style={{ color: m.accent }}>{c.name}</h3>
                <p className="mb-5 text-[14px] leading-relaxed text-white/50 md:mb-8 md:text-[14px]">{c.desc}</p>

                <div className="flex items-center gap-4">
                  {m.href ? (
                    <motion.a
                      href={m.href}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      aria-label={`${t("viewCase")}: ${c.name}`}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-all hover:bg-white/90 md:h-14 md:w-14"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </motion.a>
                  ) : (
                    <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/25 md:h-14 md:w-14">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </span>
                  )}
                  <span className="text-[14px] font-semibold uppercase tracking-[0.18em] text-white/30">{t("viewCase")}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-1">
          {CASES_META.map((cs: { accent: string }, i: number) => (
            <button
              key={i}
              type="button"
              aria-label={`${t("viewCase")} ${i + 1}`}
              onClick={() => setActive(i)}
              className="grid h-7 min-w-7 place-items-center rounded-full"
            >
              <span
                aria-hidden="true"
                className="block h-1.5 rounded-full transition-all duration-300"
                style={{ width: active === i ? 28 : 8, background: active === i ? cs.accent : "rgba(255,255,255,0.35)" }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Fade to site background */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16" style={{ background: "linear-gradient(to bottom, transparent, #07070d)" }} />
    </section>
  );
}

function FAQ() {
  const t = useTranslations("faq");
  const [open, setOpen] = useState<number | null>(0);

  const items = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
    { q: t("q4"), a: t("a4") },
    { q: t("q5"), a: t("a5") },
    { q: t("q6"), a: t("a6") },
  ];

  return (
    <section className="relative overflow-hidden bg-[#07070d] py-20 md:py-32">
      {/* static aurora background — no animation */}
      <div className="pointer-events-none absolute inset-0">
        {/* purple left — smaller on mobile */}
        <div className="absolute -left-[5%] top-[20%] h-[200px] w-[280px] rounded-full bg-[#6b1fd0] opacity-[0.28] blur-[60px] md:h-[400px] md:w-[600px] md:blur-[90px]" />
        {/* blue right — desktop only */}
        <div className="absolute -right-[8%] top-[25%] hidden h-[380px] w-[550px] rounded-full bg-[#2338d4] opacity-[0.25] blur-[90px] md:block" />
        {/* cyan bottom — desktop only */}
        <div className="absolute bottom-0 left-[30%] hidden h-[340px] w-[520px] rounded-full bg-[#0a82c8] opacity-[0.20] blur-[80px] md:block" />
        {/* orange warmth — smaller on mobile */}
        <div className="absolute bottom-[-5%] right-[5%] h-[260px] w-[340px] rounded-full bg-[#d97706] opacity-[0.35] blur-[60px] md:h-[600px] md:w-[800px] md:opacity-[0.42] md:blur-[90px]" />
        {/* orange detail — desktop only */}
        <div className="absolute bottom-[-10%] right-[18%] hidden h-[380px] w-[500px] rounded-full bg-[#f59e0b] opacity-[0.32] blur-[65px] md:block" />
        {/* bright punch — desktop only */}
        <div className="absolute bottom-[5%] right-[25%] hidden h-[200px] w-[280px] rounded-full bg-[#fbbf24] opacity-[0.22] blur-[50px] md:block" />
        <div className="absolute inset-0 bg-[#07070d]/55" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07070d] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07070d] to-transparent" />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header */}
        <FadeUp>
          <div className="mb-12 flex flex-col gap-3 md:mb-20">
            <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
              <span className="h-px w-6 bg-white/20" />
              {t("label")}
            </p>
            <h2 className="font-display text-[36px] font-black uppercase leading-none tracking-tight sm:text-[52px] md:text-[64px]">
              <span className="heading-stroke">{t("title")}</span>
              {" "}
              <span className="text-[#CCFF00]">{t("titleAccent")}</span>
            </h2>
          </div>
        </FadeUp>

        {/* Items — no per-item FadeUp to avoid re-mount glitches */}
        <div className="flex flex-col">
          {items.map((item, i) => {
            const isOpen = open === i;
            const num = String(i + 1).padStart(2, "0");

            return (
              <div key={i}>
                <div className="h-px w-full bg-white/[0.07]" />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="relative w-full text-left"
                >
                  {/* active left bar — CSS transition, no Framer Motion */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full transition-all duration-300"
                    style={{
                      background: "#CCFF00",
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? "scaleY(1)" : "scaleY(0)",
                      transformOrigin: "top",
                    }}
                  />

                  <div className="flex items-start gap-6 py-4 pl-4 md:gap-10 md:py-5 md:pl-5">
                    <span
                      className="shrink-0 font-display text-[14px] font-black tabular-nums transition-colors duration-300"
                      style={{ color: isOpen ? "#CCFF00" : "rgba(255,255,255,0.5)" }}
                    >
                      {num}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className="font-display text-[16px] font-bold leading-snug transition-colors duration-300 sm:text-[18px] md:text-[20px]"
                          style={{ color: isOpen ? "#fff" : "rgba(255,255,255,0.7)" }}
                        >
                          {item.q}
                        </span>
                        <span
                          className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300"
                          style={{
                            borderColor: isOpen ? "rgba(204,255,0,0.4)" : "rgba(255,255,255,0.12)",
                            background: isOpen ? "rgba(204,255,0,0.06)" : "transparent",
                            color: isOpen ? "#CCFF00" : "rgba(255,255,255,0.3)",
                          }}
                        >
                          <svg
                            width="13" height="13" viewBox="0 0 14 14" fill="none"
                            style={{
                              transition: "transform 0.3s ease",
                              transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                            }}
                          >
                            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                          </svg>
                        </span>
                      </div>

                      {/* answer — CSS grid trick, no AnimatePresence */}
                      <div
                        className="grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                      >
                        <div className="overflow-hidden">
                          <p className="mt-3 max-w-2xl pb-1 text-[14px] leading-relaxed text-white/45 md:text-[14px]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
          <div className="h-px w-full bg-white/[0.07]" />
        </div>
      </div>
    </section>
  );
}

const STACK_TRACKS = [
  {
    label: "Frontend",
    color: "#6484f5",
    reverse: false,
    tools: [
      { name: "HTML5",      icon: <SiHtml5 />,      color: "#e34f26" },
      { name: "CSS",        icon: <SiCss />,        color: "#264de4" },
      { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
      { name: "React",      icon: <SiReact />,      color: "#61dafb" },
      { name: "Next.js",    icon: <SiNextdotjs />,  color: "#fff" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178c6" },
      { name: "Tailwind",   icon: <SiTailwindcss />,color: "#38bdf8" },
      { name: "Framer",     icon: <SiFramer />,     color: "#fff" },
      { name: "Vue.js",     icon: <SiVuedotjs />,   color: "#42b883" },
    ],
  },
  {
    label: "Backend",
    color: "#CCFF00",
    reverse: true,
    tools: [
      { name: "Node.js",  icon: <SiNodedotjs />,  color: "#8cc84b" },
      { name: "GraphQL",  icon: <SiGraphql />,    color: "#e535ab" },
      { name: "Stripe",   icon: <SiStripe />,     color: "#635bff" },
      { name: "Prisma",   icon: <SiPrisma />,     color: "#a3b8ff" },
      { name: "Docker",   icon: <SiDocker />,     color: "#2496ed" },
      { name: "Vercel",   icon: <SiVercel />,     color: "#fff" },
    ],
  },
  {
    label: "Databases",
    color: "#e879f9",
    reverse: false,
    tools: [
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791" },
      { name: "MySQL",      icon: <SiMysql />,      color: "#4479a1" },
      { name: "MongoDB",    icon: <SiMongodb />,    color: "#47a248" },
      { name: "Redis",      icon: <SiRedis />,      color: "#dc382d" },
      { name: "Supabase",   icon: <SiSupabase />,   color: "#3ecf8e" },
      { name: "Firebase",   icon: <SiFirebase />,   color: "#ffca28" },
    ],
  },
  {
    label: "Design & DevOps",
    color: "#fb923c",
    reverse: true,
    tools: [
      { name: "Figma",    icon: <SiFigma />,      color: "#f24e1e" },
      { name: "GitHub",   icon: <SiGithub />,     color: "#fff" },
      { name: "Chart.js", icon: <SiChartdotjs />, color: "#ff6384" },
      { name: "WebRTC",   icon: <SiWebrtc />,     color: "#aaa" },
      { name: "Figma",    icon: <SiFigma />,      color: "#f24e1e" },
      { name: "GitHub",   icon: <SiGithub />,     color: "#fff" },
    ],
  },
];

function TechStack() {
  const t = useTranslations("stack");
  const [activeTab, setActiveTab] = React.useState(0);
  const active = STACK_TRACKS[activeTab];

  return (
    <section className="relative overflow-hidden bg-[#07070d] py-16 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Header */}
        <FadeUp>
          <div className="mb-8 flex flex-col gap-3 md:mb-14">
            <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
              <span className="h-px w-6 bg-white/20" />
              {t("label")}
            </p>
            <h2 className="font-display text-[28px] font-black uppercase leading-[1.05] tracking-tight sm:text-[44px] md:text-[60px] md:leading-none">
              <span className="heading-stroke">{t("title")}</span>
              {" "}
              <span className="text-[#CCFF00]">{t("titleAccent")}</span>
            </h2>
          </div>
        </FadeUp>

        {/* Tabs + grid layout */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-12">

          {/* Left — horizontal scrollable tabs on mobile, vertical on desktop */}
          <div className="flex overflow-x-auto gap-2 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:overflow-x-visible lg:w-52 lg:shrink-0 lg:gap-1 lg:pb-0">
            {STACK_TRACKS.map((track, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveTab(i)}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-2.5 text-left transition-all duration-200 lg:py-3.5 ${
                  activeTab === i
                    ? "bg-white/[0.07] border border-white/[0.12]"
                    : "border border-white/[0.05] hover:bg-white/[0.03]"
                }`}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full transition-all duration-200"
                  style={{ background: activeTab === i ? track.color : "rgba(255,255,255,0.15)", boxShadow: activeTab === i ? `0 0 8px ${track.color}88` : "none" }}
                />
                <span
                  className="font-display text-[14px] font-black uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-200"
                  style={{ color: activeTab === i ? track.color : "rgba(255,255,255,0.6)" }}
                >
                  {track.label}
                </span>
              </button>
            ))}
          </div>

          {/* Right — card grid */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4"
            >
              {active.tools.map((tool, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: i * 0.035 }}
                  className="flex flex-col items-center justify-center gap-2.5 rounded-xl px-2 py-5 text-center border border-white/[0.07] sm:rounded-2xl sm:py-6 sm:gap-3"
                >
                  <span className="text-[28px] leading-none sm:text-[36px]" style={{ color: tool.color }}>{tool.icon}</span>
                  <span className="text-[14px] font-semibold text-white/60 leading-tight sm:text-[14px]">{tool.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <p className="mt-10 text-[14px] text-white/50">{t("tagline")}</p>
      </div>
    </section>
  );
}

function CustomSelect({ value, onChange, placeholder, options }: {
  value: string; onChange: (v: string) => void; placeholder: string; options: string[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="flex w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.05] px-5 py-4 text-[14px] outline-none transition-all duration-200 hover:border-white/[0.15]"
        style={{ color: value ? "white" : "rgba(255,255,255,0.25)" }}
      >
        <span>{value || placeholder}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 transition-transform duration-200" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", color: "rgba(255,255,255,0.3)" }}>
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0e18] shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
          >
            {options.map(o => (
              <button
                key={o} type="button"
                onClick={() => { onChange(o); setOpen(false); }}
                className="flex w-full items-center gap-2.5 px-5 py-3 text-left text-[14px] transition-colors duration-150 hover:bg-white/[0.06]"
                style={{ color: o === value ? "#CCFF00" : "rgba(255,255,255,0.7)" }}
              >
                {o === value
                  ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#CCFF00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                  : <span className="w-[13px]" />
                }
                {o}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [projectType, setProjectType] = useState("");
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formStartedAtRef = useRef(0);
  const options = t.raw("typeOptions") as string[];

  useEffect(() => {
    formStartedAtRef.current = Date.now();
    return () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    };
  }, []);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!projectType) {
      setStatus("error");
      return;
    }
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    setStatus("sending");
    try {
      await submitContact({
        name: String(form.get("name") || ""),
        email: String(form.get("email") || ""),
        messenger: String(form.get("messenger") || ""),
        projectType: String(form.get("type") || ""),
        message: String(form.get("message") || ""),
        source: "main-contact-form",
        locale,
        website: String(form.get("website") || ""),
        formStartedAt: formStartedAtRef.current,
        consent,
      });
      pushToDataLayer("generate_lead", {
        form_name: "main_contact_form",
        locale,
        project_type: String(form.get("type") || ""),
      });
      formElement.reset();
      setProjectType("");
      setConsent(false);
      setStatus("success");
      successTimerRef.current = setTimeout(reloadPageFromStart, 8000);
    } catch {
      setStatus("error");
    }
  }

  const inputCls = "w-full rounded-2xl bg-white/[0.05] border border-white/[0.08] px-5 py-4 text-[14px] text-white placeholder-white/25 outline-none transition-all duration-200 focus:border-[#CCFF00]/40 focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(204,255,0,0.06)]";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-[#07070d] py-24 md:py-32">
      {/* dramatic amber soul — like reference */}
      <div className="pointer-events-none absolute inset-0">
        {/* main central bloom — smaller on mobile */}
        <div className="absolute bottom-[-10%] left-1/2 h-[280px] w-[380px] -translate-x-1/2 rounded-full bg-[#d97706] opacity-[0.26] blur-[60px] md:h-[650px] md:w-[1000px] md:blur-[100px]" />
        {/* inner hot core — desktop only */}
        <div className="absolute bottom-[-20%] left-1/2 hidden h-[420px] w-[550px] -translate-x-1/2 rounded-full bg-[#f59e0b] opacity-[0.20] blur-[70px] md:block" />
        {/* bright center punch — desktop only */}
        <div className="absolute bottom-[-15%] left-1/2 hidden h-[220px] w-[280px] -translate-x-1/2 rounded-full bg-[#fbbf24] opacity-[0.14] blur-[50px] md:block" />
        {/* top dark fade */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#07070d] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[860px] px-5 md:px-10">
        {/* Header */}
        <FadeUp>
          <div className="mb-12 text-center">
            <p className="mb-4 flex items-center justify-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
              <span className="h-px w-6 bg-white/20" />{t("label")}<span className="h-px w-6 bg-white/20" />
            </p>
            <h2 className="font-display text-[32px] font-black uppercase leading-[0.9] tracking-tight sm:text-[48px] md:text-[60px]">
              <span className="text-[#CCFF00]">{t("title")}</span>
              <br />
              <span className="text-white">{t("titleAccent")}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-white/35">{t("subtitle")}</p>
          </div>
        </FadeUp>

        {/* Form */}
        <FadeUp delay={0.1}>
          {status === "success" ? (
            <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-[#CCFF00]/70 bg-[#CCFF00]/10 px-6 py-16 text-center shadow-[0_0_0_6px_rgba(204,255,0,0.06),0_22px_70px_rgba(204,255,0,0.12)]" role="status" aria-live="polite">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#CCFF00]/10 text-[#CCFF00]">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <p className="text-[18px] font-bold text-white">{t("success")}</p>
              <div className="w-full max-w-[620px] rounded-2xl border-[3px] border-[#CCFF00] bg-white px-5 py-5 text-left shadow-[0_12px_45px_rgba(204,255,0,0.24)] sm:px-6">
                <span className="inline-flex rounded-full bg-[#CCFF00] px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-black">
                  {t("successEmailTitle")}
                </span>
                <p className="mt-3 text-[15px] font-bold leading-relaxed text-black sm:text-[16px]">{t("successEmailHint")}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} data-contact-form="main_contact_form" className="flex flex-col gap-3">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="pointer-events-none absolute -left-[10000px] h-px w-px opacity-0"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input required minLength={2} maxLength={120} name="name" placeholder={t("name")} className={inputCls} />
                <input required maxLength={120} name="messenger" placeholder={t("messenger")} className={inputCls} />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input required maxLength={190} name="email" type="email" autoComplete="email" placeholder={t("email")} className={inputCls} />
                <CustomSelect
                  value={projectType}
                  onChange={setProjectType}
                  placeholder={t("type")}
                  options={options}
                />
                <input type="hidden" name="type" value={projectType} />
              </div>
              <textarea required minLength={10} maxLength={4000} name="message" placeholder={t("message")} rows={4}
                className={`${inputCls} resize-none`} />

              {/* Consent */}
              <label className="flex w-full cursor-pointer select-none items-start gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-white/[0.025]">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#CCFF00] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#07070d]"
                  style={{ borderColor: consent ? "#CCFF00" : "rgba(255,255,255,0.15)", background: consent ? "rgba(204,255,0,0.12)" : "transparent" }}
                >
                  {consent && <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#CCFF00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </span>
                <span className="text-[14px] leading-snug text-white/30">{t("consent")}</span>
              </label>

              <button
                type="submit"
                disabled={!consent || !projectType || status === "sending"}
                className="mt-2 w-full rounded-2xl py-4 text-[14px] font-black uppercase tracking-[0.16em] transition-all duration-300 disabled:opacity-40"
                style={{ background: "linear-gradient(135deg, #CCFF00 0%, #a3cc00 100%)", color: "#000", boxShadow: "0 8px 32px rgba(204,255,0,0.25)" }}
              >
                {status === "sending" ? t("sending") : t("submit")}
              </button>

              {status === "error" && (
                <p className="text-center text-[14px] text-red-400">{t("error")}</p>
              )}
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}

export default function LocalizedHomePage() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isCyrillicLocale = locale === "ru" || locale === "uk";
  const schemaCopy = HOME_SCHEMA_COPY[locale] ?? HOME_SCHEMA_COPY.en;
  const pageUrl = `${SITE_URL}/${locale}`;
  const homepageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: "Uplink Studio",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        description: schemaCopy.description,
        areaServed: ["Poland", "Europe", "Worldwide"],
        knowsAbout: schemaCopy.services,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Uplink Studio",
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: locale,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: schemaCopy.name,
        description: schemaCopy.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: locale,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema).replace(/</g, "\\u003c") }}
      />
      <main className="home-page">
      <div className="relative flex flex-col overflow-hidden pb-0 lg:min-h-screen">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[#07070d]" />
          {/* Amber left */}
          <div className="absolute -left-[10%] top-[20%] h-[280px] w-[280px] rounded-full bg-[#d97706] blur-[50px] opacity-35 lg:-left-[5%] lg:top-[25%] lg:h-[700px] lg:w-[700px] lg:blur-[100px] lg:opacity-40" />
          {/* Amber bottom-left — desktop only */}
          <div className="absolute -left-[8%] bottom-[5%] hidden h-[450px] w-[450px] rounded-full bg-[#f59e0b] blur-[90px] opacity-25 lg:block" />
          {/* Purple right */}
          <div className="absolute right-[-20%] top-[5%] h-[260px] w-[260px] rounded-full bg-[#7c3aed] blur-[45px] opacity-35 lg:right-[-5%] lg:top-[15%] lg:h-[650px] lg:w-[650px] lg:blur-[100px] lg:opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_15%_55%,rgba(217,119,6,0.12)_0%,transparent_55%)]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2020/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundSize: "200px 200px",
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 hidden h-40 bg-gradient-to-t from-[#07070d] to-transparent lg:block" />
        </div>

        {/* Main grid */}
        <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-0 px-6 pb-0 pt-28 sm:pt-32 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:pt-28">
          {/* LEFT */}
          <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
            <h1
              className={`font-display mb-6 font-black uppercase leading-[0.98] tracking-[-0.02em] sm:leading-[0.96] lg:mb-8 lg:leading-[0.96] xl:leading-[0.94] ${
                isCyrillicLocale
                  ? "text-[40px] sm:text-[48px] md:text-[58px] lg:text-[70px] xl:text-[78px]"
                  : "text-[42px] sm:text-[52px] md:text-[64px] lg:text-[82px] xl:text-[92px]"
              }`}
            >
              <span className="heading-stroke block">
                {t("titleTop")}
              </span>
              <span className="block text-[#CCFF00]">{t("titleAccentStatic")}</span>
              <span className="block text-white">{t("titleBottomSuffix")}</span>
            </h1>

            <p
              className="mb-8 max-w-md text-sm leading-relaxed text-white/40 md:text-base lg:mb-10"
            >
              {t("description")}
            </p>

            <div
              className="flex w-full gap-3 lg:w-auto"
            >
              <WaveButton
                fillColor="#ffffff"
                borderColor="rgba(255,255,255,0.22)"
                textVariant={waveTextPrimary}
                className="min-w-0 flex-1 px-4 text-center lg:flex-none lg:px-9 lg:py-4"
                href={`/${locale}#contact`}
              >
                <span className="leading-tight">{t("startProject")}</span>
              </WaveButton>
              <motion.a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                initial="rest"
                whileHover="hover"
                whileTap={{ scale: 0.96 }}
                className="relative flex h-[54px] w-[54px] shrink-0 overflow-hidden rounded-2xl lg:h-[56px] lg:w-[56px]"
                style={{ border: "1px solid rgba(255,255,255,0.22)" }}
              >
                <motion.span
                  variants={waveBg}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0 rounded-[inherit] bg-white"
                />
                <motion.span
                  variants={waveTextPrimary}
                  transition={{ duration: 0.28 }}
                  className="relative z-10 flex h-full w-full items-center justify-center"
                >
                  <FaTelegram size={20} />
                </motion.span>
              </motion.a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative mb-0 mt-4 h-[360px] min-w-0 sm:mt-6 sm:h-[420px] lg:mt-0 lg:h-[480px]">
            <HeroOrbitVisual />
          </div>

          {/* MOBILE stats preview — visible only on small screens */}
          <div className="grid w-full grid-cols-3 items-stretch lg:hidden">
            {[
              { value: "200+", label: t("stat1Label") },
              { value: "3+", label: t("stat2Label") },
              { value: "100%", label: t("stat3Label") },
            ].map((s, i) => (
              <div key={i} className={`flex min-w-0 flex-col items-center px-2 text-center ${i > 0 ? "border-l border-white/15" : ""}`}>
                <span className="font-display text-[27px] font-black text-white sm:text-3xl">{s.value}</span>
                <span className="text-[9px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/35 sm:text-[11px] sm:tracking-[0.16em]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="relative ml-auto hidden w-full max-w-7xl px-6 pb-10 md:px-10 lg:block"
        >
          <div className="ml-auto flex w-fit items-center border-t border-white/[0.07] pt-7">
            {[
              { to: 200, suffix: "+", label: t("stat1Label"), w: "w-32" },
              { to: 3, suffix: "+", label: t("stat2Label"), w: "w-20" },
              { to: 100, suffix: "%", label: t("stat3Label"), w: "w-36" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-start gap-1 px-8">
                  <div className={`font-display text-4xl font-black text-white tabular-nums md:text-5xl ${stat.w}`}>
                    <CountUp to={stat.to} suffix={stat.suffix} />
                  </div>
                  <span className="text-[14px] font-semibold uppercase tracking-[0.22em] text-white/30">
                    {stat.label}
                  </span>
                </div>
                {i < 2 && <div className="h-10 w-px bg-white/40" />}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <LogoTicker />
      <Industries />
      <Pricing />
      <Included />
      <CloudInfrastructure />
      <Cases />
      <FAQ />
      <TechStack />
      <Contact />
      </main>
    </>
  );
}
