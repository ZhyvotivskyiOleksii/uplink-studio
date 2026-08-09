"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Braces,
  Check,
  Code2,
  Compass,
  Handshake,
  Layers3,
  MessageSquareMore,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import type { AboutContent } from "./about-content";

const EASE = [0.22, 1, 0.36, 1] as const;
const SECTION_TITLE = "font-display text-[30px] font-black uppercase leading-[0.96] tracking-tight sm:text-[36px] md:text-[46px] lg:text-[54px]";
const SECTION_EYEBROW = "text-[12px] font-black uppercase tracking-[0.28em]";
const BODY_TEXT = "text-[15px] font-semibold leading-relaxed md:text-[17px]";
const CARD_TITLE = "font-display text-[20px] font-black leading-[1.03] tracking-tight md:text-[27px]";
const CARD_TEXT = "text-[13px] font-semibold leading-[1.45] md:text-[14px]";

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.72, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 ${SECTION_EYEBROW} ${light ? "text-black/38" : "text-white/38"}`}>
      <span className="h-px w-8 bg-[#ccff00]" />
      {children}
    </p>
  );
}

const roleIcons = [Compass, Layers3, Code2, BarChart3];
const roleStyles = [
  { bg: "#0b0b16", color: "white", accent: "#ccff00", ring: "rgba(255,255,255,.1)" },
  { bg: "#ccff00", color: "#08080f", accent: "#08080f", ring: "rgba(8,8,15,.08)" },
  { bg: "#6d28d9", color: "white", accent: "#d8c3ff", ring: "rgba(255,255,255,.14)" },
  { bg: "#22d3ee", color: "#08080f", accent: "#08080f", ring: "rgba(8,8,15,.08)" },
];

const principleIcons = [Target, SearchCheck, ShieldCheck, MessageSquareMore];

export default function AboutPageClient({ locale, content }: { locale: AppLocale; content: AboutContent }) {
  const contactHref = `/${locale}#contact`;

  return (
    <main className="overflow-hidden bg-[#f7f7f9] text-[#08080f]">
      <section className="relative min-h-[760px] overflow-hidden bg-[#07070d] pb-24 pt-28 text-white md:min-h-[800px] md:pb-32 md:pt-36 lg:min-h-[760px] lg:pb-24 lg:pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_35%,rgba(112,40,220,0.5),transparent_38%),radial-gradient(ellipse_at_9%_20%,rgba(204,255,0,0.08),transparent_28%),linear-gradient(135deg,#05050b_0%,#09091a_52%,#17003d_100%)]" />
        <div className="pointer-events-none absolute -right-32 bottom-[-18rem] h-[640px] w-[640px] rounded-full bg-[#b414e8]/28 blur-[110px]" />
        <div className="pointer-events-none absolute left-[8%] top-[22%] h-24 w-24 rounded-full bg-[#ccff00]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:px-12">
          <div className="relative z-20 text-center lg:text-left">
            <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08, ease: EASE }} className="max-w-[720px] font-display text-[44px] font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-[54px] md:text-[64px] lg:text-[70px] xl:text-[78px]">
              <span className="block text-white">{content.heroTop}</span>
              <span className="block text-[#ccff00]">{content.heroAccent}</span>
              <span className="heading-stroke block">{content.heroBottom}</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.24 }} className="mx-auto mt-5 max-w-[620px] text-[15px] font-medium leading-7 text-white/53 sm:text-base lg:mx-0 lg:max-w-[560px]">
              {content.heroDescription}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.34 }} className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              {content.heroTags.map((tag, index) => (
                <span key={tag} className={`rounded-full px-3.5 py-2 text-[11px] font-black ${index === 0 ? "bg-[#ccff00] text-[#08080f]" : "border border-white/10 bg-white/[0.05] text-white/60"}`}>{tag}</span>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.42 }} className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link href={contactHref} className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-black text-[#08080f] transition-transform hover:scale-[1.02]">
                {content.primaryCta}<ArrowUpRight size={17} />
              </Link>
              <Link href="#process" className="inline-flex items-center gap-3 rounded-full border border-white/18 bg-white/[0.04] px-6 py-4 text-sm font-black text-white/72 transition-colors hover:bg-white/10 hover:text-white">
                {content.secondaryCta}<ArrowDownRight size={17} />
              </Link>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 42, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 1 }} transition={{ duration: 0.9, delay: 0.16, ease: EASE }} className="relative mx-auto w-full max-w-[680px] lg:-translate-y-2">
            <div className="absolute -inset-6 rounded-[3rem] bg-[#8b5cf6]/20 blur-3xl" />
            <div className="relative rotate-[1deg] overflow-hidden rounded-[1.8rem] border-[8px] border-black bg-black shadow-[0_45px_130px_rgba(0,0,0,.68)] sm:rounded-[2.4rem] sm:border-[11px]">
              <div className="relative aspect-[1.55] overflow-hidden rounded-[1.2rem] sm:rounded-[1.7rem]">
                <Image src="/image/about/studio-team.webp" alt={content.imageAlt} fill priority sizes="(max-width: 1024px) 92vw, 56vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" />
                <div className="absolute bottom-4 left-4 right-4 rounded-[1.1rem] border border-white/20 bg-white/92 p-4 text-[#08080f] shadow-xl backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
                  <p className="font-display text-[17px] font-black uppercase leading-tight sm:text-[22px]">{content.photoLabel}</p>
                  <p className="mt-1 text-[12px] font-semibold text-black/52 sm:text-[13px]">{content.photoNote}</p>
                </div>
              </div>
            </div>
            <motion.div whileHover={{ rotate: 0, y: -5 }} className="absolute -left-3 -top-6 -rotate-6 rounded-[1rem] bg-[#ccff00] px-5 py-4 text-[#08080f] shadow-[0_24px_60px_rgba(0,0,0,.35)] sm:-left-7 sm:top-8 sm:px-6 sm:py-5">
              <Sparkles size={23} />
              <p className="mt-5 font-display text-[28px] font-black leading-none">{content.stats[0].value}</p>
              <p className="mt-1 text-[10px] font-black uppercase tracking-[0.16em]">{content.projectsLabel}</p>
            </motion.div>
            <motion.div whileHover={{ rotate: 0, y: -5 }} className="absolute -bottom-7 right-3 rotate-3 rounded-[1rem] bg-[#7c3aed] px-5 py-4 text-white shadow-[0_24px_70px_rgba(0,0,0,.42)] sm:-right-6 sm:bottom-10 sm:px-6 sm:py-5">
              <Handshake size={24} />
              <p className="mt-4 text-[11px] font-black uppercase tracking-[0.14em]">{content.connectedTeamLabel}</p>
            </motion.div>
          </motion.div>
        </div>

        <svg className="pointer-events-none absolute bottom-[-1px] left-0 right-0 z-40 h-[110px] w-full md:h-[180px]" viewBox="0 0 1440 230" preserveAspectRatio="none" aria-hidden="true">
          <path className="md:hidden" d="M0 82 C330 188 1080 188 1440 82 L1440 230 L0 230 Z" fill="#f7f7f9" />
          <path className="hidden md:block" d="M0 70 C360 220 1040 220 1440 70 L1440 230 L0 230 Z" fill="#f7f7f9" />
        </svg>
      </section>

      <section className="relative bg-[#f7f7f9] px-5 pb-16 pt-4 sm:px-8 md:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 border-b border-black/10 pb-12 md:grid-cols-4 md:pb-16">
          {content.stats.map((stat, index) => (
            <FadeUp key={stat.label} delay={index * 0.06}>
              <div className={`text-center ${index > 0 ? "md:border-l md:border-black/10" : ""}`}>
                <p className="font-display text-[40px] font-black leading-none tracking-[-0.04em] md:text-[54px]">{stat.value}</p>
                <p className="mt-2 text-[10px] font-black uppercase tracking-[0.2em] text-black/38 sm:text-[11px]">{stat.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <section className="relative bg-[#f7f7f9] px-5 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-16">
        <div className="pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 font-display text-[clamp(5rem,16vw,12rem)] font-black uppercase leading-none text-black/[0.025]">{content.storyGhost}</div>
        <div className="relative mx-auto max-w-6xl text-center">
          <FadeUp>
            <SectionLabel light>{content.storyEyebrow}</SectionLabel>
            <h2 className={`mx-auto max-w-[1000px] ${SECTION_TITLE}`}>{content.storyTitle}</h2>
          </FadeUp>
          <div className="mx-auto mt-9 max-w-[1040px] space-y-6 md:mt-12 md:space-y-7">
            {content.storyLines.map((line, index) => (
              <FadeUp key={line.tag} delay={index * 0.06}>
                <p className="text-[16px] font-semibold leading-[1.75] tracking-[-0.015em] text-black/65 sm:text-[17px] md:text-[20px]">
                  {line.before}{" "}
                  <span className="mx-1 inline-flex -rotate-1 items-center rounded-full px-3.5 py-1.5 text-[0.68em] font-black text-[#08080f] shadow-[0_12px_30px_rgba(7,7,13,.12)] md:px-4" style={{ background: line.color }}>{line.tag}</span>{" "}
                  {line.after}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#08080f] px-5 pb-28 pt-28 text-white sm:px-8 md:pb-40 md:pt-40">
        <svg className="pointer-events-none absolute left-0 right-0 top-[-1px] z-10 h-[64px] w-full md:h-[128px]" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 H1440 V28 C1080 155 360 155 0 28 Z" fill="#f7f7f9" /></svg>
        <div className="pointer-events-none absolute -right-48 top-0 h-[600px] w-[600px] rounded-full bg-[#6d28d9]/35 blur-[120px]" />
        <div className="pointer-events-none absolute -left-48 bottom-0 h-[440px] w-[440px] rounded-full bg-[#ccff00]/8 blur-[110px]" />
        <div className="relative z-20 mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>{content.principlesEyebrow}</SectionLabel>
            <h2 className={`max-w-[1000px] ${SECTION_TITLE}`}>
              {content.principlesTitle} <span className="text-[#ccff00]">{content.principlesAccent}</span>
            </h2>
          </FadeUp>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
            {content.principles.map((item, index) => {
              const Icon = principleIcons[index];
              return (
                <FadeUp key={item.title} delay={index * 0.06}>
                  <motion.article whileHover={{ y: -7 }} className={`relative min-h-[230px] overflow-hidden rounded-[22px] border border-white/10 p-5 md:min-h-[240px] md:p-6 ${index === 1 ? "bg-[#ccff00] text-[#08080f]" : index === 3 ? "bg-[#251047]" : "bg-white/[0.045]"}`}>
                    <div className={`grid h-11 w-11 place-items-center rounded-[13px] ${index === 1 ? "bg-black/10" : "bg-white/8"}`}><Icon size={21} /></div>
                    <span className={`absolute right-5 top-5 font-display text-[32px] font-black ${index === 1 ? "text-black/12" : "text-white/10"}`}>0{index + 1}</span>
                    <h3 className={`mt-9 ${CARD_TITLE}`}>{item.title}</h3>
                    <p className={`mt-3 ${CARD_TEXT} ${index === 1 ? "text-black/62" : "text-white/48"}`}>{item.text}</p>
                  </motion.article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f9] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-[1120px]">
          <FadeUp>
            <SectionLabel light>{content.rolesEyebrow}</SectionLabel>
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <h2 className={SECTION_TITLE}>{content.rolesTitle}</h2>
              <p className={`max-w-xl text-black/48 lg:pb-1 ${BODY_TEXT}`}>{content.rolesDescription}</p>
            </div>
          </FadeUp>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12">
            {content.roles.map((role, index) => {
              const Icon = roleIcons[index];
              const style = roleStyles[index];
              return (
                <FadeUp key={role.title} delay={index * 0.05}>
                  <motion.article whileHover={{ y: -7, rotate: index % 2 ? 0.5 : -0.5 }} className="relative min-h-[240px] overflow-hidden rounded-[22px] p-5 md:min-h-[260px] md:p-6" style={{ background: style.bg, color: style.color, boxShadow: `inset 0 0 0 1px ${style.ring}` }}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-[14px]" style={{ background: index === 1 || index === 3 ? "rgba(8,8,15,.1)" : "rgba(255,255,255,.08)", color: style.accent }}><Icon size={24} /></div>
                      <span className="font-mono text-xs font-black tracking-[0.18em] opacity-35">0{index + 1}</span>
                    </div>
                    <div className="mt-8 max-w-[520px] md:mt-10">
                      <span className="rounded-full px-3 py-1.5 text-[10px] font-black" style={{ background: index === 1 || index === 3 ? "rgba(8,8,15,.1)" : "rgba(255,255,255,.08)", color: style.accent }}>{role.tag}</span>
                      <h3 className={`mt-4 ${CARD_TITLE}`}>{role.title}</h3>
                      <p className={`mt-3 max-w-md opacity-[0.62] ${CARD_TEXT}`}>{role.text}</p>
                    </div>
                  </motion.article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      <section id="process" className="relative overflow-hidden bg-[#08080f] px-5 pb-28 pt-28 text-white sm:px-8 md:pb-40 md:pt-40">
        <svg className="pointer-events-none absolute left-0 right-0 top-[-1px] z-10 h-[64px] w-full md:h-[128px]" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 H1440 V28 C1080 155 360 155 0 28 Z" fill="#f7f7f9" /></svg>
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6d28d9]/15 blur-[150px]" />
        <div className="relative z-20 mx-auto max-w-[1120px]">
          <FadeUp className="text-center">
            <div className="flex justify-center"><SectionLabel>{content.processEyebrow}</SectionLabel></div>
            <h2 className={`mx-auto max-w-[1000px] ${SECTION_TITLE}`}>{content.processTitle}</h2>
            <p className={`mx-auto mt-5 max-w-2xl text-white/48 ${BODY_TEXT}`}>{content.processDescription}</p>
          </FadeUp>
          <div className="relative mt-12 md:mt-16">
            <div className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-[#ccff00] via-[#8b5cf6] to-transparent md:left-1/2" />
            <div className="space-y-8 md:space-y-12">
              {content.process.map((step, index) => (
                <FadeUp key={step.title} delay={index * 0.04}>
                  <div className={`relative grid md:grid-cols-2 ${index % 2 === 0 ? "md:[&>*:last-child]:col-start-2" : ""}`}>
                    <span className="absolute left-[7px] top-8 h-4 w-4 rounded-full bg-[#ccff00] shadow-[0_0_24px_rgba(204,255,0,.65)] md:left-1/2 md:-translate-x-1/2" />
                    <motion.article whileHover={{ y: -5 }} className="ml-10 rounded-[20px] border border-white/10 bg-white/[0.045] p-5 md:ml-0 md:p-6">
                      <div className="flex items-start justify-between gap-4"><span className="inline-flex -rotate-3 rounded-[0.7rem] bg-[#ccff00] px-3 py-2 font-display text-lg font-black text-[#08080f]">#{index + 1}</span><Braces className="text-white/15" /></div>
                      <h3 className={`mt-5 ${CARD_TITLE}`}>{step.title}</h3>
                      <p className={`mt-3 text-white/48 ${CARD_TEXT}`}>{step.text}</p>
                      <p className="mt-5 text-[11px] font-black uppercase tracking-[0.13em] text-white/28"><span className="mr-2 text-[#ccff00]">→</span>{step.result}</p>
                    </motion.article>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
        <svg className="pointer-events-none absolute bottom-[-1px] left-0 right-0 z-10 h-[64px] w-full md:h-[128px]" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 132 C360 5 1080 5 1440 132 V160 H0 Z" fill="#f7f7f9" /></svg>
      </section>

      <section className="bg-[#f7f7f9] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <FadeUp>
            <SectionLabel light>{content.partnershipEyebrow}</SectionLabel>
            <h2 className={SECTION_TITLE}>{content.partnershipTitle}</h2>
            <p className={`mt-5 max-w-xl text-black/48 ${BODY_TEXT}`}>{content.partnershipText}</p>
            <div className="mt-7 space-y-3">
              {content.partnershipPoints.map((point) => (
                <div key={point} className="flex items-start gap-3 border-b border-black/8 pb-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#ccff00]"><Check size={14} strokeWidth={3} /></span>
                  <p className={`text-black/62 ${CARD_TEXT}`}>{point}</p>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.12}>
            <motion.article whileHover={{ rotate: 0, y: -6 }} className="relative rotate-[1.2deg] overflow-hidden rounded-[26px] bg-[#08080f] p-6 text-white shadow-[0_35px_100px_rgba(7,7,13,.25)] sm:p-8">
              <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#6d28d9]/55 blur-[70px]" />
              <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[#ccff00]/10 blur-[70px]" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#ccff00] text-[#08080f]"><Sparkles size={24} /></div>
                <p className="mt-8 text-[11px] font-black uppercase tracking-[0.24em] text-[#ccff00]">{content.promiseLabel}</p>
                <h3 className="mt-4 font-display text-[26px] font-black uppercase leading-[0.98] tracking-tight md:text-[36px]">{content.promiseTitle}</h3>
                <p className={`mt-5 text-white/50 ${BODY_TEXT}`}>{content.promiseText}</p>
              </div>
            </motion.article>
          </FadeUp>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 md:pb-24">
        <FadeUp>
          <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#6d28d9_0%,#391477_46%,#08080f_100%)] px-6 py-14 text-center text-white shadow-[0_35px_110px_rgba(60,20,120,.25)] sm:px-10 md:rounded-[36px] md:py-20">
            <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#ccff00]/22 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-24 left-[6%] h-72 w-72 rounded-full bg-[#ec4899]/20 blur-[80px]" />
            <div className="relative mx-auto max-w-4xl">
              <p className="text-[11px] font-black uppercase tracking-[0.26em] text-[#ccff00]">{content.ctaEyebrow}</p>
              <h2 className={`mt-5 ${SECTION_TITLE}`}>{content.ctaTitle}</h2>
              <p className={`mx-auto mt-5 max-w-2xl text-white/55 ${BODY_TEXT}`}>{content.ctaText}</p>
              <Link href={contactHref} className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#ccff00] px-7 py-4 text-sm font-black text-[#08080f] transition-transform hover:scale-[1.03]">
                {content.ctaButton}<ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </FadeUp>
      </section>
    </main>
  );
}
