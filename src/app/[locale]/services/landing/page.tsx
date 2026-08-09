"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { motion, useInView } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  ChevronDown,
  CircleDot,
  Code2,
  Clock3,
  Megaphone,
  MousePointerClick,
  SearchCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { getLandingCopy } from "./landing-copy";

const EASE = [0.22, 1, 0.36, 1] as const;
const waveBg = {
  rest: { clipPath: "ellipse(140% 0% at 50% 100%)" },
  hover: { clipPath: "ellipse(140% 130% at 50% 100%)" },
};
const waveTextPrimary = {
  rest: { color: "rgba(255,255,255,0.92)" },
  hover: { color: "#07070d" },
};
const SECTION_TITLE = "font-display text-[34px] font-black uppercase leading-[0.94] tracking-tight sm:text-[42px] md:text-[54px]";
const SECTION_EYEBROW = "text-[12px] font-black uppercase tracking-[0.28em]";
const BODY_TEXT = "text-[15px] font-semibold leading-relaxed md:text-[17px]";
const CARD_TITLE = "font-display text-[24px] font-black leading-[1.03] tracking-tight md:text-[34px]";
const CARD_TEXT = "text-[15px] font-semibold leading-[1.45] md:text-[17px]";
const BUTTON_TEXT = "text-[15px] font-bold leading-none md:text-[16px]";

function CountCard({ value, suffix = "", label, accent = false, rotate = 0, className = "" }: {
  value: number; suffix?: string; label: string; accent?: boolean; rotate?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * value));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      style={{ rotate }}
      whileHover={{ y: -10, rotate: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className={`relative overflow-hidden rounded-[20px] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.10)] md:rounded-[24px] md:p-7 ${accent ? "bg-[#CCFF00]" : "bg-[#f1f2f5]"} ${className}`}
    >
      {accent && (
        <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/25 blur-2xl" />
      )}
      <p className="font-display text-[46px] font-black leading-none tracking-tight text-black md:text-[64px]">
        {count}{suffix}
      </p>
      <p className="mt-2 max-w-[130px] text-[12px] font-semibold leading-snug text-black/50 md:text-[13px]">{label}</p>
    </motion.div>
  );
}

function FadeUp({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={`${className ?? ""} opacity-0`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.72, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function InlineTag({
  children,
  tone = "lime",
  rotate = -2,
  className = "",
}: {
  children: ReactNode;
  tone?: "lime" | "purple" | "cream" | "dark" | "soft";
  rotate?: number;
  className?: string;
}) {
  const tones = {
    lime: "bg-[#CCFF00] text-black",
    purple: "bg-[#8b5cf6] text-white",
    cream: "bg-[#fff68a] text-black",
    dark: "bg-[#07070d] text-white",
    soft: "bg-[#eeeeef] text-black",
  };

  return (
    <motion.span
      className={`relative mx-1.5 inline-flex translate-y-[-0.08em] items-center whitespace-nowrap rounded-[18px] px-4 py-1.5 align-middle text-[0.56em] font-black leading-none shadow-[0_10px_28px_rgba(0,0,0,0.14)] ring-[6px] ring-white md:mx-2 md:rounded-[24px] md:px-5 md:py-2 ${tones[tone]} ${className}`}
      style={{ rotate }}
      animate={{ y: ["-0.08em", "-0.18em", "-0.08em"], rotate: [rotate, rotate + 1.6, rotate] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}

const audienceIcons = [
  <Megaphone key="ads" size={43} strokeWidth={1.7} />,
  <Target key="service" size={43} strokeWidth={1.7} />,
  <MousePointerClick key="local" size={43} strokeWidth={1.7} />,
  <BadgeCheck key="offer" size={43} strokeWidth={1.7} />,
];

const benefitIcons = [
  <TrendingUp key="enquiries" size={20} />,
  <Megaphone key="advertising" size={20} />,
  <Target key="conversion" size={20} />,
  <MousePointerClick key="message" size={20} />,
  <Clock3 key="launch" size={20} />,
  <BarChart3 key="results" size={20} />,
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[13px] font-black uppercase tracking-[0.28em] text-white/35">
      <span className="h-px w-8 bg-[#CCFF00]/55" />
      {children}
    </p>
  );
}

function ArrowButton({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5 md:gap-3">
      <span
        className={`inline-flex h-12 items-center justify-center rounded-full px-6 transition-transform duration-300 group-hover:-translate-y-0.5 md:h-14 md:px-7 ${BUTTON_TEXT} ${
          dark ? "bg-white text-black" : "bg-[#CCFF00] text-black"
        }`}
      >
        {children}
      </span>
      <span
        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-0.5 md:h-14 md:w-14 ${
          dark ? "bg-white text-black" : "bg-[#CCFF00] text-black"
        }`}
      >
        <ArrowRight size={20} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
      </span>
    </Link>
  );
}

export default function LandingServicePage() {
  const locale = useLocale();
  const copy = getLandingCopy(locale);
  const audience = copy.audience.cards.map((item, index) => ({ ...item, icon: audienceIcons[index] }));
  const benefits = copy.benefits.items.map((title, index) => ({ title, icon: benefitIcons[index] }));
  const process = copy.process.steps;
  const effects = copy.results.items;
  const faqs = copy.faq.items;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [audienceIndicator, setAudienceIndicator] = useState({ left: 0, width: 42 });
  const heroRef = useRef<HTMLElement | null>(null);
  const audienceScrollerRef = useRef<HTMLDivElement | null>(null);
  const homeHref = `/${locale}`;
  const pricingHref = `/${locale}#pricing`;
  const contactHref = `/${locale}#contact`;

  const scrollAudience = (direction: -1 | 1) => {
    const scroller = audienceScrollerRef.current;
    if (!scroller) return;

    const card = scroller.querySelector<HTMLElement>("[data-audience-card]");
    const gap = Number.parseFloat(getComputedStyle(scroller).columnGap || getComputedStyle(scroller).gap) || 16;
    const amount = (card?.offsetWidth ?? 264) + gap;
    scroller.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  useEffect(() => {
    const scroller = audienceScrollerRef.current;
    if (!scroller) return;

    const updateIndicator = () => {
      const maxScroll = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
      const width = Math.min(100, Math.max(22, (scroller.clientWidth / scroller.scrollWidth) * 100));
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
      lerp: 0.24,
      wheelMultiplier: 1.7,
      touchMultiplier: 1.55,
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

  return (
    <main className="min-h-screen overflow-hidden bg-[#07070d] text-white">
      <section ref={heroRef} className="relative min-h-[850px] overflow-hidden bg-[#07070d] pb-0 pt-24 lg:h-[100svh] lg:min-h-[760px] lg:pb-32 lg:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_48%,rgba(169,0,255,0.32),transparent_42%),radial-gradient(ellipse_at_20%_16%,rgba(204,255,0,0.07),transparent_25%),linear-gradient(135deg,#050612_0%,#080820_48%,#16003c_100%)]" />
        <div className="pointer-events-none absolute bottom-[38px] left-[-16vw] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_56%_42%,rgba(83,45,232,0.9)_0%,rgba(51,18,151,0.68)_46%,rgba(18,9,69,0.3)_72%,rgba(18,9,69,0)_100%)] lg:bottom-auto lg:left-auto lg:right-[-9vw] lg:top-[-7vh] lg:h-[86vh] lg:min-h-[710px] lg:w-[86vh] lg:min-w-[710px]" />
        <div className="pointer-events-none absolute bottom-[66px] right-[-220px] h-[330px] w-[330px] rounded-full bg-[radial-gradient(circle_at_48%_50%,rgba(218,0,255,0.82)_0%,rgba(151,24,220,0.62)_50%,rgba(80,12,144,0.26)_74%,rgba(80,12,144,0)_100%)] lg:bottom-[5vh] lg:right-[-14vw] lg:h-[55vh] lg:min-h-[460px] lg:w-[55vh] lg:min-w-[460px]" />
        <div
          className="absolute left-[8%] top-[18%] hidden h-24 w-24 rounded-full bg-[#CCFF00]/20 blur-2xl md:block"
        />
        <div
          className="absolute bottom-[24%] right-[38%] hidden h-32 w-32 rounded-full bg-[#8b5cf6]/22 blur-3xl md:block"
        />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-start gap-0 px-6 md:px-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-center lg:gap-6">
          <div className="relative z-30 pt-5 text-center lg:-translate-y-7 lg:pt-0 lg:text-left">
            <FadeUp>
              <nav className="mb-7 flex flex-wrap items-center justify-center gap-3 text-[17px] font-bold text-white/80 lg:mb-8 lg:justify-start lg:text-[14px] lg:text-white/32">
                <span className="text-[24px] leading-none lg:hidden">‹</span>
                <Link href={homeHref} className="hidden transition-colors hover:text-white/65 lg:inline">Uplink Studio</Link>
                <span className="hidden text-white/18 lg:inline">/</span>
                <span>{copy.services}</span>
                <span className="hidden text-white/18 lg:inline">/</span>
                <span className="hidden text-white/70 lg:inline">{copy.pageName}</span>
              </nav>
            </FadeUp>

            <FadeUp delay={0.06}>
              <h1 className="mx-auto max-w-[720px] font-display text-[38px] font-black uppercase leading-[0.94] tracking-tight sm:text-[48px] md:text-[58px] lg:mx-0 lg:max-w-[920px] lg:text-[76px] xl:text-[84px]">
                {copy.hero.title.map((line) => (
                  <span key={line} className="block [overflow-wrap:anywhere]">{line}</span>
                ))}
              </h1>
            </FadeUp>

            <FadeUp delay={0.14}>
              <p className="mx-auto mt-5 max-w-[560px] text-[16px] font-semibold leading-relaxed text-white/66 md:text-[18px] lg:mx-0 lg:mt-6 lg:max-w-[540px] lg:text-[19px]">
                {copy.hero.description}
              </p>
            </FadeUp>

            <FadeUp delay={0.18}>
              <div className="mt-6 hidden flex-wrap justify-center gap-2.5 md:flex lg:justify-start">
                {[
                  { label: copy.hero.badges[0], icon: <Clock3 size={14} /> },
                  { label: copy.hero.badges[1], icon: <Megaphone size={14} /> },
                  { label: copy.hero.badges[2], icon: <MousePointerClick size={14} /> },
                ].map((item, i) => (
                  <motion.span
                    key={item.label}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-black ${i === 0 ? "bg-[#CCFF00] text-black" : "bg-white/[0.06] text-white/62 ring-1 ring-white/10"}`}
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    {item.icon}
                    {item.label}
                  </motion.span>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.22}>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2 pb-0 lg:mt-8 lg:justify-start lg:gap-5">
                <motion.div className="w-auto" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                  <Link href={contactHref} className="group inline-flex w-auto items-center gap-2">
                    <motion.span
                      initial="rest"
                      whileHover="hover"
                      className={`relative inline-flex h-[46px] justify-center overflow-hidden rounded-[18px] border border-white/75 px-6 text-white md:h-14 md:justify-start md:rounded-[22px] md:px-7 ${BUTTON_TEXT}`}
                    >
                      <motion.span
                        variants={waveBg}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-white"
                      />
                      <motion.span variants={waveTextPrimary} transition={{ duration: 0.28 }} className="relative z-10 inline-flex items-center">
                      {copy.hero.cta}
                      </motion.span>
                    </motion.span>
                    <motion.span
                      initial="rest"
                      whileHover="hover"
                      className="relative inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[17px] border border-white/75 text-white md:h-14 md:w-14 md:rounded-[18px]"
                    >
                      <motion.span
                        variants={waveBg}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-white"
                      />
                      <motion.span variants={waveTextPrimary} transition={{ duration: 0.28 }} className="relative z-10 inline-flex">
                      <ArrowRight size={20} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                      </motion.span>
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.18} className="relative -mx-6 mt-3 min-h-[400px] overflow-hidden md:min-h-[500px] lg:mx-0 lg:mt-0 lg:min-h-[580px] lg:overflow-visible lg:-translate-y-14">
            <div
              className="absolute left-[22%] top-[12%] z-20 rotate-[-12deg] rounded-[12px] bg-[linear-gradient(135deg,#a855f7,#6d28d9)] px-3.5 py-2.5 shadow-[0_24px_70px_rgba(139,92,246,0.28)] lg:left-[8%] lg:top-[5%] lg:rounded-[18px] lg:px-5 lg:py-4"
            >
              <p className="font-display text-[25px] font-black leading-none lg:text-[36px]">+42%</p>
              <p className="mt-1 hidden text-[10px] font-black uppercase tracking-[0.12em] text-white/70 lg:block">{copy.hero.uplift}</p>
            </div>
            <div
              className="absolute left-1/2 top-[22%] z-10 w-[82%] -translate-x-1/2 rotate-[-8deg] overflow-hidden rounded-[20px] border-[7px] border-black bg-black p-1 shadow-[0_34px_120px_rgba(0,0,0,0.62),inset_0_0_0_1px_rgba(255,255,255,0.18)] md:top-[16%] md:w-[76%] lg:left-auto lg:right-[-4%] lg:top-[4%] lg:w-[86%] lg:translate-x-0 lg:rotate-[7deg] lg:rounded-[38px] lg:border-[13px]"
            >
              <div className="relative aspect-[1.5] overflow-hidden rounded-[24px] bg-[#111226]">
                <Image src="/image/industries/beauty.webp" alt={copy.hero.imageAlt} fill sizes="(max-width: 1023px) 88vw, 48vw" className="object-cover opacity-85" priority />
                <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/0 to-[#CCFF00]/22" />
                <span className="absolute right-2 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white/28 shadow-[0_0_0_2px_rgba(0,0,0,0.22)]" />
                <div className="absolute bottom-3 left-3 right-3 rounded-[14px] bg-white/92 p-3 text-black shadow-[0_18px_60px_rgba(0,0,0,0.22)] lg:bottom-8 lg:left-8 lg:right-8 lg:rounded-[20px] lg:p-5">
                  <p className="font-display text-[19px] font-black leading-none lg:text-[42px]">{copy.hero.visualTitle}</p>
                  <p className="mt-1 text-[12px] font-bold text-black/58 lg:mt-2 lg:text-[16px]">{copy.hero.visualDescription}</p>
                </div>
              </div>
            </div>
            <div
              className="absolute bottom-[16%] left-[8%] z-50 min-w-[128px] -rotate-[8deg] rounded-[16px] bg-[#CCFF00] px-4 py-3 text-black shadow-[0_18px_70px_rgba(204,255,0,0.3)] lg:bottom-[0%] lg:left-[4%] lg:z-20 lg:min-w-[260px] lg:-rotate-[7deg] lg:rounded-[28px] lg:px-7 lg:py-6"
            >
              <p className="whitespace-nowrap font-display text-[31px] font-black leading-none lg:text-[70px]">{copy.hero.days}</p>
              <p className="mt-0.5 whitespace-nowrap text-[9px] font-black lg:text-[17px]">{copy.hero.daysLabel}</p>
            </div>
            <div
              className="absolute bottom-[14%] right-[8%] z-30 hidden rounded-[24px] bg-black p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] lg:bottom-[18%] lg:right-[-2%] lg:block"
            >
              <SearchCheck size={56} className="text-[#CCFF00]" strokeWidth={1.7} />
            </div>
            <div
              className="absolute bottom-[11%] right-[24%] z-20 rounded-[14px] bg-black p-3 shadow-[0_24px_80px_rgba(0,0,0,0.5)] lg:bottom-[2%] lg:right-[18%] lg:rounded-[28px] lg:p-7"
            >
              <Code2 size={32} className="text-[#25A7F2] lg:h-[74px] lg:w-[74px]" strokeWidth={1.8} />
            </div>
          </FadeUp>
        </div>
        <svg
          className="pointer-events-none absolute bottom-[-1px] left-0 right-0 z-40 h-[128px] w-full md:h-[230px]"
          viewBox="0 0 1440 230"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="md:hidden" d="M0 78 C330 188 1080 188 1440 78 L1440 230 L0 230 Z" fill="white" />
          <path className="hidden md:block" d="M0 70 C360 220 1040 220 1440 70 L1440 230 L0 230 Z" fill="white" />
        </svg>
      </section>

      <section id="czym-jest" className="relative z-[20] -mt-px overflow-visible bg-white pt-0 pb-0 text-black md:pt-28">
        <div className="pointer-events-none absolute top-6 left-0 right-0 hidden text-center font-display text-[120px] font-black uppercase leading-none tracking-tight text-black/[0.03] md:block lg:text-[168px]">
          {copy.definition.backgroundWord}
        </div>
        <div className="relative mx-auto max-w-[1360px] px-6 text-center md:px-10">
          <FadeUp>
            <p className={`mb-6 text-black/35 ${SECTION_EYEBROW}`}>{copy.definition.eyebrow}</p>
            <h2 className={`mx-auto max-w-[900px] pt-2 ${SECTION_TITLE}`}>
              {copy.definition.title}
            </h2>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="relative mx-auto mt-10 max-w-[1120px] text-[16px] font-semibold leading-[1.76] text-black sm:text-[18px] md:text-[20px] md:leading-[1.68]">
              <p className="[text-wrap:balance]">
                {copy.definition.first[0]}{" "}
                <InlineTag tone="purple" rotate={-6} className="md:-top-2 md:mx-2.5 md:scale-[0.92]">{copy.definition.tags[0]}</InlineTag>{" "}
                {copy.definition.first[1]}{" "}
                <InlineTag tone="lime" rotate={3} className="md:top-2 md:mx-3">{copy.definition.tags[1]}</InlineTag>{" "}
                {copy.definition.first[2]}{" "}
                <InlineTag tone="cream" rotate={-4} className="md:-top-2 md:ml-3">{copy.definition.tags[2]}</InlineTag>{" "}
                {copy.definition.first[3]}{" "}
                <InlineTag tone="dark" rotate={4} className="md:top-3 md:mx-3">{copy.definition.tags[3]}</InlineTag>{" "}
                {copy.definition.first[4]}
              </p>
              <p className="mt-8 [text-wrap:balance]">
                {copy.definition.second[0]}{" "}
                <InlineTag tone="soft" rotate={2} className="md:top-1 md:mx-3">{copy.definition.tags[4]}</InlineTag>{" "}
                {copy.definition.second[1]}{" "}
                <InlineTag tone="lime" rotate={-3} className="md:-top-1 md:mx-3">{copy.definition.tags[5]}</InlineTag>{" "}
                {copy.definition.second[2]}
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.14}>
            <div className="mx-auto mt-10 grid max-w-[1160px] grid-cols-1 items-start gap-8 text-left md:mt-16 md:grid-cols-2 md:items-center md:gap-12">
              {/* Cards: staggered, second overlaps into dark section */}
              <div className="relative z-[30] grid grid-cols-2 gap-4 md:block md:h-[360px]">
                <CountCard
                  value={3} suffix="×"
                  label={copy.definition.conversionMetric}
                  accent={false} rotate={-2}
                  className="w-full md:absolute md:left-0 md:top-0 md:w-[220px]"
                />
                <CountCard
                  value={7} suffix={copy.definition.timeSuffix}
                  label={copy.definition.timeMetric}
                  accent={true} rotate={3}
                  className="w-full md:absolute md:bottom-[-135px] md:left-[90px] md:w-[210px]"
                />
              </div>
              {/* Text + CTA */}
              <div className="flex flex-col gap-5">
                <p className={`text-black/60 ${BODY_TEXT}`}>
                  {copy.definition.summary}
                </p>
                <div className="hidden md:block">
                  <ArrowButton href={contactHref} dark>{copy.definition.cta}</ArrowButton>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07070d] pb-14 pt-28 text-white md:pb-24 md:pt-40">
        <svg className="pointer-events-none absolute left-0 right-0 top-[-1px] z-10 h-[64px] w-full md:h-[128px]" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 H1440 V28 C1080 155 360 155 0 28 Z" fill="white" />
        </svg>
        <div className="relative z-20 mx-auto max-w-[1380px] px-6 md:px-10">
          <FadeUp>
            <SectionLabel>{copy.audience.eyebrow}</SectionLabel>
            <h2 className={`max-w-[880px] ${SECTION_TITLE}`}>
              {copy.audience.title}
            </h2>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="mt-10 w-full md:mt-12">
              <div
                ref={audienceScrollerRef}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-8 pl-1 pr-6 [scrollbar-width:none] md:gap-5 md:pl-0 [&::-webkit-scrollbar]:hidden"
              >
              {audience.map((item, i) => {
                const active = i === 1;

                return (
                  <motion.article
                    key={item.title}
                    data-audience-card
                    className={`relative min-h-[248px] w-[66vw] max-w-[264px] shrink-0 snap-center overflow-hidden rounded-[22px] p-5 md:min-h-[304px] md:w-[288px] md:max-w-none md:p-6 lg:w-[312px] ${
                      active
                        ? "bg-[#CCFF00] text-black shadow-[0_28px_80px_rgba(204,255,0,0.22)]"
                        : "bg-[#0e0e20] text-white ring-1 ring-white/10 shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
                    } ${i === 2 ? "md:-rotate-[1.2deg]" : ""}`}
                    whileHover={{ y: -10, rotate: i === 2 ? -1.2 : 0 }}
                    transition={{ type: "spring", stiffness: 230, damping: 22 }}
                  >
                    {i === 0 && (
                      <>
                        <div className="absolute -right-20 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_42%_40%,rgba(236,72,153,0.62),rgba(249,115,22,0.58)_38%,rgba(245,158,11,0.45)_58%,rgba(245,158,11,0)_72%)]" />
                        <div className="absolute right-[-72px] top-[110px] h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.58),rgba(245,158,11,0)_68%)]" />
                      </>
                    )}
                    {active && (
                      <div className="absolute -right-24 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.38),rgba(204,255,0,0)_68%)]" />
                    )}
                    {i === 2 && (
                      <>
                        <div className="absolute -right-24 -top-24 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,232,24,0.92),rgba(255,232,24,0.72)_45%,rgba(255,232,24,0)_70%)]" />
                        <div className="absolute right-[-104px] top-[86px] h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.8),rgba(168,85,247,0.55)_52%,rgba(168,85,247,0)_76%)]" />
                      </>
                    )}
                    {i === 3 && (
                      <>
                        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(37,167,242,0.52),rgba(139,92,246,0.34)_48%,rgba(139,92,246,0)_72%)]" />
                        <div className="absolute right-[-74px] bottom-[-60px] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.35),rgba(204,255,0,0)_72%)]" />
                      </>
                    )}

                    <div className="relative z-10 flex items-start justify-between gap-6">
                      <span className="font-display text-[15px] font-black">#{i + 1}</span>
                      <span
                        className={`grid h-[58px] w-[58px] rotate-[8deg] place-items-center rounded-[15px] shadow-[0_15px_40px_rgba(0,0,0,0.22)] md:h-[70px] md:w-[70px] ${
                          active ? "bg-white text-black" : "bg-[#0b0b1d] text-[#CCFF00]"
                        }`}
                      >
                        {item.icon}
                      </span>
                    </div>

                    <div className="relative z-10 mt-8 md:mt-10">
                      <h3 className="max-w-[260px] font-display text-[20px] font-black leading-[1.03] tracking-tight md:text-[27px]">
                        {item.title}
                      </h3>
                      <p className={`mt-4 max-w-[280px] text-[13px] font-semibold leading-[1.45] md:text-[14px] ${active ? "text-black/76" : "text-white/74"}`}>
                        {item.desc}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.14}>
            <div className="mt-1 flex items-center gap-4 md:gap-6">
              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label={copy.audience.previous}
                  onClick={() => scrollAudience(-1)}
                  className="grid h-14 w-14 place-items-center rounded-[8px] border border-white/60 text-white/90 transition-colors hover:bg-white hover:text-black md:h-16 md:w-16"
                >
                  <ArrowRight size={24} className="rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label={copy.audience.next}
                  onClick={() => scrollAudience(1)}
                  className="grid h-14 w-14 place-items-center rounded-[8px] border border-white/60 text-white/90 transition-colors hover:bg-white hover:text-black md:h-16 md:w-16"
                >
                  <ArrowRight size={24} />
                </button>
              </div>
              <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/20 md:h-2">
                <div
                  className="absolute inset-y-0 rounded-full bg-white transition-[left,width] duration-150 ease-out"
                  style={{
                    left: `${audienceIndicator.left}%`,
                    width: `${audienceIndicator.width}%`,
                  }}
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Co daje landing page */}
      <section className="bg-[#07070d] pb-14 pt-[72px] text-white md:py-22">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <FadeUp>
            <p className={`mb-3 text-white/30 ${SECTION_EYEBROW}`}>{copy.benefits.eyebrow}</p>
            <h2 className={`mb-10 md:mb-12 ${SECTION_TITLE}`}>
              {copy.benefits.title}
            </h2>
          </FadeUp>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {benefits.map((item, i) => {
              const isLime = i === 0;
              const colors = [
                "bg-[#CCFF00] text-black",
                "bg-white/[0.06] text-white ring-1 ring-white/10",
                "bg-[#7c3aed]/20 text-white ring-1 ring-[#7c3aed]/30",
                "bg-white/[0.06] text-white ring-1 ring-white/10",
                "bg-[#d97706]/15 text-white ring-1 ring-[#d97706]/25",
                "bg-white/[0.06] text-white ring-1 ring-white/10",
              ];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className={`min-h-[142px] rounded-[14px] p-4 md:min-h-[190px] md:rounded-[16px] md:p-6 ${colors[i]}`}
                >
                  <div className="mb-auto flex items-start justify-between gap-3">
                    <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full md:h-10 md:w-10 ${isLime ? "bg-black/15" : "bg-white/10"}`}>
                      {item.icon}
                    </span>
                    <span className={`font-display text-[28px] font-black leading-none md:text-[40px] ${isLime ? "text-black/15" : "text-white/10"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-5 text-[15px] font-black leading-snug md:text-[17px]">{item.title}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dlaczego zwykła strona */}
      <section className="bg-white py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1480px] px-6 md:px-10">
          <div className="relative overflow-hidden rounded-[30px] bg-[#07070d] px-7 py-10 shadow-[0_34px_110px_rgba(7,7,13,0.24)] md:rounded-[52px] md:px-16 md:py-16">
            <div className="pointer-events-none absolute right-[18%] top-[15%] hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(37,167,242,0.45),rgba(37,167,242,0)_68%)] md:block" />
            <div className="pointer-events-none absolute bottom-[-18%] right-[-4%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(218,0,255,0.62),rgba(124,58,237,0.42)_54%,rgba(124,58,237,0)_76%)] md:h-[520px] md:w-[520px]" />

            <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <FadeUp>
                <p className={`mb-4 text-white/32 ${SECTION_EYEBROW}`}>{copy.difference.eyebrow}</p>
                <h2 className={`max-w-[620px] ${SECTION_TITLE}`}>
                  {copy.difference.title}
                </h2>
                <p className={`mt-6 max-w-[560px] text-white/62 ${BODY_TEXT}`}>
                  {copy.difference.description}
                </p>

                <div className="mt-7 grid gap-3">
                  {copy.difference.points.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#CCFF00] text-[12px] font-black text-black">✓</span>
                      <span className={`text-white/68 ${BODY_TEXT}`}>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-9">
                  <ArrowButton href={contactHref} dark>{copy.difference.cta}</ArrowButton>
                </div>
              </FadeUp>

              <FadeUp delay={0.12}>
                <div className="relative mx-auto min-h-[360px] max-w-[620px] md:min-h-[520px]">
                  <div className="pointer-events-none absolute left-[6%] top-[10%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(37,167,242,0.34),rgba(37,167,242,0)_70%)] md:h-96 md:w-96" />
                  <div className="pointer-events-none absolute bottom-[4%] right-[-8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.18),rgba(139,92,246,0.22)_46%,rgba(139,92,246,0)_72%)] md:h-[420px] md:w-[420px]" />

                  <div className="absolute left-1/2 top-10 w-[88%] -translate-x-1/2 rotate-[4deg] overflow-hidden rounded-[24px] border-[9px] border-black bg-black shadow-[0_34px_110px_rgba(0,0,0,0.62)] md:top-6 md:w-[84%] md:rounded-[36px] md:border-[13px]">
                    <div className="relative aspect-[1.28] overflow-hidden rounded-[16px] bg-[#10101e] md:rounded-[24px]">
                      <Image src="/image/industries/beauty.webp" alt={copy.difference.imageAlt} fill sizes="(max-width: 1023px) 86vw, 44vw" className="object-cover opacity-[0.86]" />
                      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(7,7,13,0.52),rgba(7,7,13,0.06)_42%,rgba(204,255,0,0.18))]" />
                      <div className="absolute bottom-5 left-5 right-5 rounded-[18px] bg-white/92 p-4 text-black shadow-[0_20px_70px_rgba(0,0,0,0.22)] md:bottom-8 md:left-8 md:right-8 md:rounded-[24px] md:p-6">
                        <p className={`${CARD_TITLE} max-w-[380px]`}>{copy.difference.visualTitle}</p>
                        <p className={`mt-2 text-black/58 ${CARD_TEXT}`}>{copy.difference.visualDescription}</p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-0 top-0 rotate-[-10deg] rounded-[18px] bg-[#8b5cf6] px-5 py-4 text-white shadow-[0_24px_70px_rgba(139,92,246,0.34)] md:left-2 md:top-2 md:px-6 md:py-5">
                    <p className="font-display text-[30px] font-black leading-none md:text-[42px]">-0</p>
                    <p className="mt-1 text-[11px] font-black uppercase tracking-[0.14em] text-white/72">{copy.difference.distractions}</p>
                  </div>

                  <div className="absolute bottom-7 left-2 w-[235px] rounded-[20px] bg-white p-4 text-black shadow-[0_28px_90px_rgba(0,0,0,0.38)] md:bottom-8 md:left-8 md:w-[320px]">
                    <div className="flex gap-4">
                      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-[#CCFF00] md:h-16 md:w-16">
                        <MousePointerClick size={28} />
                      </div>
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-[0.16em] text-black/35">{copy.difference.result}</p>
                        <p className="mt-1 text-[17px] font-black leading-tight md:text-[19px]">{copy.difference.shorterPath}</p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 right-2 rounded-[18px] bg-[#CCFF00] px-5 py-4 text-black shadow-[0_20px_70px_rgba(204,255,0,0.34)] md:bottom-16 md:right-2">
                    <p className="font-display text-[30px] font-black leading-none md:text-[38px]">{copy.difference.oneGoal}</p>
                    <p className="mt-1 text-[11px] font-black">{copy.difference.insteadOfChaos}</p>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>


      <section className="relative overflow-hidden bg-[#07070d] py-16 text-white md:py-24">
        <div className="pointer-events-none absolute -left-[10%] top-[20%] h-[300px] w-[300px] rounded-full bg-[#d97706] opacity-20 blur-[80px] lg:h-[500px] lg:w-[500px]" />
        <div className="pointer-events-none absolute right-[-8%] top-[10%] h-[280px] w-[280px] rounded-full bg-[#7c3aed] opacity-28 blur-[70px] lg:h-[480px] lg:w-[480px]" />

        <div className="relative z-10 mx-auto max-w-[1220px] px-6 md:px-10">
          <FadeUp>
            <h2 className={`mb-12 text-center md:mb-14 ${SECTION_TITLE}`}>
              {copy.process.title}
            </h2>
          </FadeUp>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-[#CCFF00]/50 md:left-1/2" />
            <div className="grid gap-8">
              {process.map((step, i) => (
                <FadeUp key={step.title} delay={i * 0.05}>
                  <div className={`relative grid gap-6 md:grid-cols-2 ${i % 2 ? "" : "md:[&>*:last-child]:col-start-2"}`}>
                    {/* Dot — outside card so it stays on hover */}
                    <motion.div
                      className="absolute left-[3px] top-6 h-[18px] w-[18px] rounded-full bg-[#CCFF00] shadow-[0_0_18px_rgba(204,255,0,0.7)] md:left-[calc(50%-9px)]"
                      animate={{ scale: [1, 1.25, 1], boxShadow: ["0 0 14px rgba(204,255,0,0.5)", "0 0 30px rgba(204,255,0,0.9)", "0 0 14px rgba(204,255,0,0.5)"] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
                    />
                    <motion.div
                      className="ml-10 rounded-[12px] bg-white/[0.04] p-6 ring-1 ring-white/8 md:ml-0"
                      whileHover={{ y: -7 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20 }}
                    >
                      <span className="mb-5 inline-flex rotate-[-8deg] rounded-[8px] bg-white p-2 text-black">
                        <span
                          className="rounded-[6px] px-3 py-1.5 font-display text-[18px] font-black"
                          style={{
                            background: ["#CCFF00","#8b5cf6","#fef08a","#f97316","#22d3ee"][i % 5],
                            color: [1,3].includes(i % 5) ? "#fff" : "#000",
                          }}
                        >#{i + 1}</span>
                      </span>
                      <h3 className="font-display text-[26px] font-black leading-none md:text-[32px]">{step.title}</h3>
                      <div className="my-4 h-px bg-white/10" />
                      <p className={`text-white/55 ${BODY_TEXT}`}>{step.desc}</p>
                      <div className="mt-5 flex items-center gap-2 text-[13px] font-bold text-white/30">
                        {copy.process.resultLabel}
                        <span className="rounded-full bg-[#CCFF00]/10 px-3 py-1.5 text-[#CCFF00]/80 ring-1 ring-[#CCFF00]/20">{step.result}</span>
                      </div>
                    </motion.div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 text-black md:py-22">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <FadeUp>
            <p className={`mb-3 text-black/30 ${SECTION_EYEBROW}`}>{copy.results.eyebrow}</p>
            <h2 className={`mb-3 ${SECTION_TITLE}`}>
              {copy.results.title}
            </h2>
            <p className={`mb-10 max-w-[520px] text-black/50 md:mb-12 ${BODY_TEXT}`}>
              {copy.results.description}
            </p>
          </FadeUp>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {effects.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, rotate: i % 2 ? 1.2 : -1.2 }}
                style={{ transition: undefined }}
                className={`rounded-[16px] p-6 md:p-7 ${i === 0 ? "bg-[#CCFF00]" : i === 2 ? "bg-[#07070d] text-white" : "bg-[#f4f5f8]"}`}
              >
                <CircleDot className="mb-10" size={24} />
                <p className="text-[20px] font-black leading-tight md:text-[22px]">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07070d] py-20 md:py-28">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(124,58,237,0.22),transparent_48%)]" />
        <div className="relative mx-auto max-w-[1180px] px-6 text-center md:px-10">
          <FadeUp>
            <p className={`mb-5 text-[#CCFF00] ${SECTION_EYEBROW}`}>{copy.packages.eyebrow}</p>
            <h2 className={SECTION_TITLE}>
              {copy.packages.title}
            </h2>
            <p className={`mx-auto mt-6 max-w-[720px] text-white/55 ${BODY_TEXT}`}>
              {copy.packages.description}
            </p>
            <div className="mt-10 flex justify-center">
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <ArrowButton href={pricingHref}>{copy.packages.cta}</ArrowButton>
              </motion.div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="bg-white py-20 text-black md:py-28">
        <div className="mx-auto max-w-[1080px] px-6 md:px-10">
          <FadeUp>
            <p className={`mb-4 text-black/35 ${SECTION_EYEBROW}`}>{copy.faq.eyebrow}</p>
            <h2 className={SECTION_TITLE}>
              {copy.faq.title}
            </h2>
          </FadeUp>
          <div className="mt-12 divide-y divide-black/10">
            {faqs.map((item, i) => (
              <div key={item.q}>
                <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-5 py-7 text-left">
                  <span className="text-[22px] font-black leading-tight md:text-[28px]">{item.q}</span>
                  <ChevronDown className="shrink-0 transition-transform duration-300" style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)" }} />
                </button>
                <div className="grid transition-all duration-300" style={{ gridTemplateRows: openFaq === i ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className={`max-w-[780px] pb-7 text-black/58 ${BODY_TEXT}`}>{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <FadeUp>
            <div className="mt-12 rounded-[8px] bg-black p-8 text-white md:flex md:items-center md:justify-between md:gap-8">
              <div>
                <p className={CARD_TITLE}>{copy.faq.ctaTitle}</p>
                <p className={`mt-3 text-white/48 ${BODY_TEXT}`}>{copy.faq.ctaDescription}</p>
              </div>
              <div className="mt-7 shrink-0 md:mt-0">
                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                  <ArrowButton href={contactHref}>{copy.faq.cta}</ArrowButton>
                </motion.div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
