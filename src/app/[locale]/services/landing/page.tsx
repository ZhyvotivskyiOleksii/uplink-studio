"use client";

import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { Check, Clock, Zap, TrendingUp, Shield, Star, ChevronDown, ArrowRight, MousePointer, Gauge } from "lucide-react";
import NavbarClient from "@/components/navbar-client";

const EASE = [0.22, 1, 0.36, 1] as const;

function FadeUp({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const WHAT_INCLUDED = [
  { icon: <Zap size={20} />, title: "Pixel-perfect custom design", desc: "Unique layout built around your brand — never a template, never a theme." },
  { icon: <MousePointer size={20} />, title: "Conversion-focused structure", desc: "Every section placed to guide visitors toward one clear action." },
  { icon: <Shield size={20} />, title: "Mobile-first development", desc: "Looks and performs flawlessly on phones, tablets and desktops." },
  { icon: <Gauge size={20} />, title: "Core Web Vitals 90+", desc: "Fast load, smooth scroll, zero layout shift — tested before delivery." },
  { icon: <TrendingUp size={20} />, title: "SEO foundation built in", desc: "Meta tags, OG image, sitemap, schema markup and canonical URLs." },
  { icon: <Star size={20} />, title: "Lead capture & integrations", desc: "Forms connected to your CRM, email platform or Telegram." },
];

const PROCESS = [
  {
    num: "01",
    title: "Discovery call",
    time: "Day 1",
    desc: "We learn your goals, target audience and brand voice. You get a clear brief and project timeline — before any money changes hands.",
  },
  {
    num: "02",
    title: "Design concept",
    time: "Days 2–5",
    desc: "We deliver one full-page Figma concept. You give feedback, we iterate until it's exactly right. No guesswork.",
  },
  {
    num: "03",
    title: "Development",
    time: "Days 6–11",
    desc: "We build in Next.js with pixel precision. Animations, contact forms, analytics and integrations — all included.",
  },
  {
    num: "04",
    title: "QA & launch",
    time: "Days 12–14",
    desc: "Tested on all devices and browsers. Final sign-off, then we deploy. You get the keys and a short handover walkthrough.",
  },
];

const WHY_US = [
  { val: "100%", label: "On-time delivery", sub: "Deadline is fixed before we start. We keep it." },
  { val: "90+", label: "Pagespeed score", sub: "Every page ships with Core Web Vitals in the green." },
  { val: "3×", label: "Avg. conversion lift", sub: "vs. template sites our clients switched from." },
  { val: "50+", label: "Landing pages built", sub: "Across e-commerce, SaaS, agencies and local business." },
];

const FAQS = [
  { q: "Do I need to provide copy and images?", a: "Ideally yes — your text, photos and logo. But if you're stuck, we can write copy and source royalty-free visuals. Just tell us during the discovery call." },
  { q: "What if I don't like the design?", a: "Starter includes 2 revision rounds, Pro includes 4. We present the full concept early so you're never surprised at the final delivery." },
  { q: "Can I edit the page myself after launch?", a: "Yes. We integrate a lightweight CMS so you can edit text and images without touching code. For structural changes, one message to us is enough." },
  { q: "Will it rank on Google?", a: "We build every page with full technical SEO — meta, schema, speed, and proper markup. Organic ranking depends on your niche and content strategy, which we discuss on our call." },
  { q: "How does payment work?", a: "50% upfront to start, 50% before the final delivery. We invoice via Stripe or bank transfer in EUR/USD." },
];

const TIERS = [
  {
    name: "Starter",
    price: "$699",
    sub: "Perfect for businesses getting started online",
    color: "#6484f5",
    glow: "rgba(100,132,245,0.18)",
    features: [
      "Custom pixel-perfect design",
      "Mobile-first & fully responsive",
      "Lead capture form included",
      "Fast launch in 10–14 days",
      "2 revision rounds",
      "Easy to edit without a developer",
    ],
    cta: "Start My Project",
  },
  {
    name: "Pro",
    price: "$1,200",
    sub: "Best choice for businesses that want to grow",
    color: "#CCFF00",
    glow: "rgba(204,255,0,0.22)",
    popular: true,
    features: [
      "High-converting design strategy",
      "Micro-animations that engage visitors",
      "Full SEO optimization (Google-ready)",
      "Analytics & tracking configured",
      "4 revision rounds",
      "Strategy consultation included",
      "Built to scale with your business",
    ],
    cta: "Start My Project",
  },
  {
    name: "Custom",
    price: null,
    sub: "For complex projects, SaaS or large scope",
    color: "#e879f9",
    glow: "rgba(232,121,249,0.18)",
    features: [
      "Fully custom scope & tech stack",
      "Flexible timeline & milestones",
      "Dedicated support throughout",
      "Scalable architecture",
      "Long-term partnership available",
    ],
    cta: "Get a Quote",
  },
];

export default function LandingServicePage() {
  const locale = useLocale();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    await new Promise(r => setTimeout(r, 900));
    setStatus("success");
  }

  const inputCls =
    "w-full rounded-2xl bg-white/[0.05] border border-white/[0.08] px-5 py-4 text-[14px] text-white placeholder-white/25 outline-none transition-all duration-200 focus:border-[#CCFF00]/40 focus:bg-white/[0.07]";

  return (
    <div className="min-h-screen bg-[#07070d] text-white">
      <NavbarClient />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-36 pb-20 md:pt-48 md:pb-28">
        {/* bg blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-[10%] top-[5%] h-[500px] w-[500px] rounded-full bg-[#6484f5] opacity-[0.1] blur-[120px]" />
          <div className="absolute right-[0%] top-[15%] h-[600px] w-[600px] rounded-full bg-[#CCFF00] opacity-[0.06] blur-[140px]" />
          <div className="absolute bottom-0 left-1/2 h-[300px] w-[800px] -translate-x-1/2 rounded-full bg-[#6484f5] opacity-[0.05] blur-[80px]" />
        </div>

        {/* Subtle grid overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative mx-auto max-w-[1100px] px-5 md:px-10">
          {/* Breadcrumb */}
          <FadeUp>
            <nav className="mb-8 flex items-center gap-2 text-[14px] text-white/25">
              <Link href={`/${locale}`} className="hover:text-white/50 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white/40">Services</span>
              <span>/</span>
              <span className="text-white/60">Landing Page</span>
            </nav>
          </FadeUp>

          <FadeUp delay={0.04}>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]" style={{ boxShadow: "0 0 6px #CCFF00" }} />
              <span className="text-[14px] font-semibold uppercase tracking-[0.24em] text-white/50">Available for new projects</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="font-display text-[44px] font-black uppercase leading-[0.88] tracking-tight sm:text-[62px] md:text-[84px] lg:text-[100px]">
              <span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.12)", color: "transparent" }}>LANDING</span>
              <br />
              <span className="text-white">PAGES THAT</span>
              <br />
              <span className="text-[#CCFF00]">CONVERT</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.18}>
            <p className="mt-8 max-w-[540px] text-[16px] leading-relaxed text-white/45 md:text-[18px]">
              We design and build landing pages that turn visitors into paying customers. Custom design, fast delivery, measurable results.
            </p>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-7 py-3.5 text-[14px] font-black uppercase tracking-[0.16em] text-black transition-all hover:brightness-110"
                style={{ boxShadow: "0 8px 32px rgba(204,255,0,0.25)" }}
              >
                Start My Project <ArrowRight size={15} />
              </a>
              <a href="#pricing" className="text-[14px] font-semibold text-white/35 hover:text-white/60 transition-colors">
                See pricing ↓
              </a>
            </div>
          </FadeUp>

          {/* Stats row */}
          <FadeUp delay={0.32}>
            <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/[0.07] pt-10 sm:grid-cols-4">
              {WHY_US.map((s, i) => (
                <div key={i}>
                  <p className="font-display text-[30px] font-black text-white md:text-[36px]">{s.val}</p>
                  <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-white/45">{s.label}</p>
                  <p className="mt-1 text-[14px] leading-snug text-white/25">{s.sub}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section className="py-20 md:py-28" style={{ background: "linear-gradient(180deg, #07070d 0%, #09090f 50%, #07070d 100%)" }}>
        <div className="mx-auto max-w-[1100px] px-5 md:px-10">
          <FadeUp>
            <div className="mb-14">
              <p className="mb-3 flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <span className="h-px w-6 bg-white/20" />What&apos;s included
              </p>
              <h2 className="font-display text-[32px] font-black uppercase leading-none tracking-tight sm:text-[44px] md:text-[56px]">
                <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.13)", color: "transparent" }}>EVERYTHING</span>
                {" "}<span className="text-white">YOU NEED</span>
              </h2>
              <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-white/35">
                No add-ons, no nickel-and-diming. Every landing page ships with the full stack needed to convert.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_INCLUDED.map((item, i) => (
              <FadeUp key={i} delay={i * 0.05}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.04]">
                  {/* hover accent line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-[#CCFF00] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#CCFF00]/[0.08] text-[#CCFF00]">
                    {item.icon}
                  </div>
                  <h3 className="mb-2 text-[15px] font-bold text-white">{item.title}</h3>
                  <p className="text-[14px] leading-relaxed text-white/38">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-[#07070d] py-20 md:py-28">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10">
          <FadeUp>
            <div className="mb-14">
              <p className="mb-3 flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <span className="h-px w-6 bg-white/20" />How it works
              </p>
              <h2 className="font-display text-[32px] font-black uppercase leading-none tracking-tight sm:text-[44px] md:text-[56px]">
                <span className="text-white">FROM BRIEF</span>
                <br />
                <span className="text-[#CCFF00]">TO LIVE</span>
                {" "}<span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.13)", color: "transparent" }}>IN 14 DAYS</span>
              </h2>
            </div>
          </FadeUp>

          {/* Process steps — desktop: horizontal timeline */}
          <div className="hidden md:block">
            {/* Connecting line */}
            <div className="relative mb-8 flex gap-0">
              {PROCESS.map((step, i) => (
                <div key={i} className="flex flex-1 flex-col items-center">
                  <div className="relative flex w-full items-center">
                    {/* Left half-line (hidden for first) */}
                    <div className={`h-px flex-1 ${i === 0 ? "opacity-0" : "bg-white/[0.08]"}`} />
                    {/* Dot */}
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#CCFF00]/40 bg-[#CCFF00]/10">
                      <span className="text-[14px] font-black text-[#CCFF00]">{step.num}</span>
                    </div>
                    {/* Right half-line (hidden for last) */}
                    <div className={`h-px flex-1 ${i === PROCESS.length - 1 ? "opacity-0" : "bg-white/[0.08]"}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-6">
              {PROCESS.map((step, i) => (
                <FadeUp key={i} delay={i * 0.08}>
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-5">
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 text-[14px] text-white/40">
                      <Clock size={9} />{step.time}
                    </span>
                    <h3 className="mb-2 text-[15px] font-bold text-white">{step.title}</h3>
                    <p className="text-[14px] leading-relaxed text-white/38">{step.desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Mobile: vertical list */}
          <div className="flex flex-col md:hidden">
            {PROCESS.map((step, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="flex gap-5 border-t border-white/[0.07] py-7">
                  {/* Left: dot + line */}
                  <div className="flex flex-col items-center gap-1 pt-1">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CCFF00]/40 bg-[#CCFF00]/10">
                      <span className="text-[14px] font-black text-[#CCFF00]">{step.num}</span>
                    </div>
                    {i < PROCESS.length - 1 && <div className="mt-1 w-px flex-1 bg-white/[0.07]" />}
                  </div>
                  {/* Right: content */}
                  <div className="pb-2">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[14px] text-white/40">
                      <Clock size={9} />{step.time}
                    </span>
                    <h3 className="mb-1.5 text-[16px] font-bold text-white">{step.title}</h3>
                    <p className="text-[14px] leading-relaxed text-white/40">{step.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
            <div className="border-t border-white/[0.07]" />
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 md:py-28" style={{ background: "linear-gradient(180deg, #07070d 0%, #09090f 60%, #07070d 100%)" }}>
        <div className="mx-auto max-w-[1100px] px-5 md:px-10">
          <FadeUp>
            <div className="mb-14">
              <p className="mb-3 flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <span className="h-px w-6 bg-white/20" />Pricing
              </p>
              <h2 className="font-display text-[32px] font-black uppercase leading-none tracking-tight sm:text-[44px] md:text-[56px]">
                <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.13)", color: "transparent" }}>CLEAR</span>
                {" "}<span className="text-white">PRICING</span>
                <br />
                <span className="text-[#CCFF00]">NO SURPRISES</span>
              </h2>
              <p className="mt-4 text-[14px] text-white/30">One-time payment • No hidden fees • No monthly lock-in</p>
            </div>
          </FadeUp>

          {/* Mobile: swipeable, Desktop: grid */}
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pt-5 pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pt-0 md:pb-0"
            style={{ scrollbarWidth: "none" }}>
            {TIERS.map((tier, i) => (
              <FadeUp key={i} delay={i * 0.08} className="w-[82vw] shrink-0 snap-center md:w-auto">
                <div
                  className="relative flex h-full flex-col rounded-2xl p-6 md:p-7"
                  style={{
                    background: tier.popular ? "#0e1422" : "#0b0b14",
                    border: `1px solid ${tier.popular ? `${tier.color}40` : "rgba(255,255,255,0.07)"}`,
                    boxShadow: tier.popular ? `0 40px 80px ${tier.glow}` : "none",
                    transform: tier.popular ? "translateY(-4px)" : "none",
                  }}
                >
                  {tier.popular && (
                    <div className="mb-4 inline-flex self-start rounded-full px-3 py-1 text-[14px] font-black uppercase tracking-[0.2em]"
                      style={{ background: `${tier.color}18`, color: tier.color }}>
                      Most Popular
                    </div>
                  )}

                  <h3 className="font-display text-[22px] font-black text-white">{tier.name}</h3>
                  <p className="mb-5 mt-1 text-[14px] leading-snug text-white/35">{tier.sub}</p>

                  <div className="mb-1 flex items-end gap-2">
                    {tier.price ? (
                      <span className="font-display text-[42px] font-black leading-none" style={{ color: tier.popular ? tier.color : "white" }}>
                        {tier.price}
                      </span>
                    ) : (
                      <span className="font-display text-[30px] font-black leading-none text-white">Let&apos;s talk</span>
                    )}
                  </div>
                  <p className="mb-6 text-[14px] text-white/25">
                    {tier.price ? "One-time payment • No hidden fees" : "Scope & timeline agreed upfront"}
                  </p>

                  <ul className="mb-8 flex flex-col gap-3">
                    {tier.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2.5">
                        <span className="mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[14px] font-black"
                          style={{ background: `${tier.color}1e`, color: tier.color }}>
                          <Check size={9} strokeWidth={3} />
                        </span>
                        <span className="text-[14px] leading-snug text-white/55">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-auto w-full rounded-xl py-3.5 text-center text-[14px] font-black uppercase tracking-[0.16em] transition-all hover:brightness-110"
                    style={{
                      background: tier.popular ? tier.color : `${tier.color}14`,
                      color: tier.popular ? "#000" : tier.color,
                      border: tier.popular ? "none" : `1px solid ${tier.color}28`,
                    }}
                  >
                    {tier.cta}
                  </a>
                  <p className="mt-2 text-center text-[14px] text-white/22">No commitment • Free consultation</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="relative overflow-hidden bg-[#07070d] py-20 md:py-28">
        {/* static bg blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-[5%] top-[10%] h-[500px] w-[700px] rounded-full bg-[#6b1fd0] opacity-[0.1] blur-[100px]" />
          <div className="absolute -right-[8%] bottom-[10%] h-[400px] w-[600px] rounded-full bg-[#2338d4] opacity-[0.09] blur-[100px]" />
          <div className="absolute inset-0 bg-[#07070d]/55" />
        </div>
        <div className="relative mx-auto max-w-[1100px] px-5 md:px-10">
          <FadeUp>
            <div className="mb-14">
              <p className="mb-3 flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <span className="h-px w-6 bg-white/20" />FAQ
              </p>
              <h2 className="font-display text-[32px] font-black uppercase leading-none tracking-tight sm:text-[44px] md:text-[56px]">
                <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.13)", color: "transparent" }}>GOT</span>
                {" "}<span className="text-[#CCFF00]">QUESTIONS?</span>
              </h2>
            </div>
          </FadeUp>

          <div className="flex flex-col">
            {FAQS.map((item, i) => (
              <div key={i}>
                <div className="h-px bg-white/[0.06]" />
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="relative w-full py-5 text-left"
                >
                  {/* Active indicator bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full bg-[#CCFF00] transition-all duration-300"
                    style={{ opacity: openFaq === i ? 1 : 0, transform: openFaq === i ? "scaleY(1)" : "scaleY(0)", transformOrigin: "top" }}
                  />
                  <div className="flex items-center justify-between gap-4 pl-5">
                    <span className="text-[14px] font-bold leading-snug text-white/80 md:text-[16px]">{item.q}</span>
                    <ChevronDown
                      size={17}
                      className="shrink-0 text-white/30 transition-transform duration-300"
                      style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)" }}
                    />
                  </div>
                  <div
                    className="grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ gridTemplateRows: openFaq === i ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3 max-w-2xl pb-1 pl-5 text-[14px] leading-relaxed text-white/38">{item.a}</p>
                    </div>
                  </div>
                </button>
              </div>
            ))}
            <div className="h-px bg-white/[0.06]" />
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="relative overflow-hidden bg-[#07070d] py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-[-15%] left-1/2 h-[700px] w-[1000px] -translate-x-1/2 rounded-full bg-[#d97706] opacity-[0.1] blur-[120px]" />
          <div className="absolute bottom-[-5%] left-1/2 h-[400px] w-[500px] -translate-x-1/2 rounded-full bg-[#f59e0b] opacity-[0.08] blur-[80px]" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#07070d] to-transparent" />
        </div>

        <div className="relative mx-auto max-w-[740px] px-5 md:px-10">
          <FadeUp>
            <div className="mb-12 text-center">
              <p className="mb-4 flex items-center justify-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <span className="h-px w-6 bg-white/20" />Start a project<span className="h-px w-6 bg-white/20" />
              </p>
              <h2 className="font-display text-[30px] font-black uppercase leading-[0.9] tracking-tight sm:text-[44px] md:text-[58px]">
                <span className="text-[#CCFF00]">LET&apos;S BUILD</span>
                <br />
                <span className="text-white">YOUR LANDING PAGE</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-white/35">
                Tell us about your project — we&apos;ll respond with a quote within 24 hours.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 rounded-3xl border border-[#CCFF00]/20 bg-[#CCFF00]/5 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#CCFF00]/10 text-[#CCFF00]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <p className="text-[18px] font-bold text-white">Thank you! We&apos;ll be in touch shortly.</p>
                <p className="text-[14px] text-white/35">Check your inbox — usually within a few hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required name="name" placeholder="Your name" className={inputCls} />
                  <input required name="messenger" placeholder="Phone, WhatsApp or Telegram" className={inputCls} />
                </div>
                <input required name="email" type="email" placeholder="Email" className={inputCls} />
                <textarea
                  required name="message"
                  placeholder="Tell us about your project — what's the goal, who's the audience, any reference pages?"
                  rows={4}
                  className={`${inputCls} resize-none`}
                />

                <label className="flex cursor-pointer items-start gap-3 pt-1">
                  <div
                    onClick={() => setConsent(c => !c)}
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200"
                    style={{
                      borderColor: consent ? "#CCFF00" : "rgba(255,255,255,0.15)",
                      background: consent ? "rgba(204,255,0,0.1)" : "transparent",
                    }}
                  >
                    {consent && (
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="#CCFF00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="text-[14px] leading-snug text-white/28">I agree to the processing of personal data</span>
                </label>

                <button
                  type="submit"
                  disabled={!consent || status === "sending"}
                  className="mt-2 w-full rounded-2xl py-4 text-[14px] font-black uppercase tracking-[0.18em] transition-all disabled:opacity-40 hover:brightness-105"
                  style={{
                    background: "linear-gradient(135deg, #CCFF00 0%, #a8d800 100%)",
                    color: "#000",
                    boxShadow: "0 8px 36px rgba(204,255,0,0.22)",
                  }}
                >
                  {status === "sending" ? "Sending…" : "Get Estimate in 24h"}
                </button>
                <p className="text-center text-[14px] text-white/22">No commitment • Free consultation • We respond fast</p>
              </form>
            )}
          </FadeUp>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.06] bg-[#07070d] py-8">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="font-display text-[14px] font-black uppercase tracking-[0.12em] text-white/60">Uplink Studio</span>
              <span className="text-white/20">·</span>
              <Link href={`/${locale}`} className="text-[14px] text-white/25 hover:text-white/50 transition-colors">Home</Link>
              <span className="text-white/20">·</span>
              <a href="#contact" className="text-[14px] text-white/25 hover:text-white/50 transition-colors">Contact</a>
            </div>
            <p className="text-[14px] text-white/20">© {new Date().getFullYear()} Uplink Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
