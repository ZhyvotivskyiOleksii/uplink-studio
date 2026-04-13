"use client";

import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Navbar from "@/components/navbar";


/* ── Scroll fade-up ── */
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AgenciesPage() {
  const locale = useLocale();
  const t = useTranslations("agencies");

  return (
    <div className="min-h-screen bg-[#07070d] text-white">
      <Navbar />

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <div className="relative flex flex-col overflow-hidden lg:min-h-screen">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[#07070d]" />
          <div className="absolute -left-[10%] top-[20%] h-[320px] w-[320px] rounded-full bg-[#d97706] opacity-40 blur-[80px] lg:-left-[5%] lg:top-[25%] lg:h-[700px] lg:w-[700px] lg:blur-[100px]" />
          <div className="absolute right-[-20%] top-[5%] h-[300px] w-[300px] rounded-full bg-[#7c3aed] opacity-40 blur-[70px] lg:right-[-5%] lg:top-[15%] lg:h-[650px] lg:w-[650px] lg:blur-[100px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_15%_55%,rgba(217,119,6,0.12)_0%,transparent_55%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#07070d] to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-4 px-6 pb-6 pt-28 md:px-12 lg:grid-cols-[3fr_2fr] lg:gap-6 lg:pb-8 lg:pt-24">
          {/* LEFT */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="mb-5 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#CCFF00]" />
              <span className="text-[14px] font-bold uppercase tracking-[0.22em] text-white/55">{t("label")}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mb-6 text-[48px] font-black uppercase leading-[0.88] tracking-[-0.03em] sm:text-[64px] md:text-[78px] lg:text-[88px] xl:text-[96px]"
            >
              <div style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.22)", color: "transparent" }}>{t("titleTop")}</div>
              <div className="text-[#CCFF00]">{t("titleAccent")}</div>
              <div className="text-white">{t("titleBottom")}</div>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.3 }}
              className="mb-8 max-w-[480px] text-[16px] leading-relaxed text-white/45"
            >
              {t("desc")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.42 }}
              className="flex flex-col items-center gap-4 sm:flex-row lg:items-start"
            >
              <Link
                href={`/${locale}#contact`}
                className="inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-7 py-3.5 text-[14px] font-black uppercase tracking-[0.1em] text-black transition-all hover:bg-[#d4ff1a] hover:shadow-[0_0_36px_rgba(204,255,0,0.38)]"
              >
                <span className="whitespace-nowrap">{t("cta")}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["https://i.pravatar.cc/80?img=11","https://i.pravatar.cc/80?img=32","https://i.pravatar.cc/80?img=47"].map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={src} alt="agency partner" width={36} height={36} className="h-9 w-9 rounded-full border-2 border-[#07070d] object-cover" />
                  ))}
                </div>
                <div>
                  <p className="text-[14px] font-bold text-white">{t("trust")}</p>
                  <p className="text-[14px] text-white/38">{t("trustSub")}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — empty, waiting for new concept */}
          <div />
        </div>
      </div>

      {/* ══════════════════════════════════════
          STATS STRIP — dissolves into bg
      ══════════════════════════════════════ */}
      <div className="relative overflow-hidden py-16 md:py-20">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#07070d] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#07070d] to-transparent z-10" />
        {/* Subtle top line */}
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
        <div className="absolute bottom-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />

        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { val: t("exp1Val"), label: t("exp1Label"), accent: "#CCFF00" },
              { val: t("exp2Val"), label: t("exp2Label"), accent: "#6484f5" },
              { val: t("exp3Val"), label: t("exp3Label"), accent: "#34d399" },
              { val: t("exp4Val"), label: t("exp4Label"), accent: "#fb923c" },
            ].map((s, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display mb-1 text-[52px] font-black leading-none md:text-[64px]" style={{ color: s.accent }}>
                  {s.val}
                </div>
                <div className="text-[14px] text-white/38 uppercase tracking-[0.15em]">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          ABOUT / EXPERIENCE
      ══════════════════════════════════════ */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* BG glow dissolving into page */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[#6d28d9] opacity-[0.07] blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#07070d]" />

        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:items-center">

            {/* Left — headline + description */}
            <FadeUp>
              <p className="mb-4 flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <span className="h-px w-6 bg-white/20" />
                {t("expLabel")}
              </p>
              <h2 className="font-display mb-7 text-[32px] font-black uppercase leading-[1.0] tracking-tight sm:text-[44px] md:text-[56px]">
                <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.18)", color: "transparent" }}>{t("expTitle")}</span>
                <br />
                <span className="text-[#CCFF00]">{t("expAccent")}</span>
              </h2>
              <p className="mb-8 max-w-[500px] text-[17px] leading-[1.8] text-white/50">
                {t("expDesc")}
              </p>
              {/* Quote */}
              <div className="relative rounded-2xl p-6" style={{
                background: "linear-gradient(135deg, rgba(204,255,0,0.06) 0%, transparent 70%)",
                borderLeft: "3px solid rgba(204,255,0,0.35)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderLeftWidth: "3px",
              }}>
                <p className="text-[16px] font-medium italic leading-[1.75] text-white/70">
                  &ldquo;{t("expQuote")}&rdquo;
                </p>
              </div>
            </FadeUp>

            {/* Right — big visual number tiles dissolving */}
            <FadeUp delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: t("exp1Val"), label: t("exp1Label"), accent: "#CCFF00", bg: "rgba(204,255,0,0.06)" },
                  { val: t("exp2Val"), label: t("exp2Label"), accent: "#6484f5", bg: "rgba(100,132,245,0.06)" },
                  { val: t("exp3Val"), label: t("exp3Label"), accent: "#34d399", bg: "rgba(52,211,153,0.06)" },
                  { val: t("exp4Val"), label: t("exp4Label"), accent: "#fb923c", bg: "rgba(251,146,60,0.06)" },
                ].map((s, i) => (
                  <motion.div key={i}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                    className="relative overflow-hidden rounded-2xl p-6"
                    style={{
                      background: s.bg,
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    {/* Ghost watermark */}
                    <div className="pointer-events-none absolute -right-2 -bottom-3 font-display text-[72px] font-black leading-none opacity-[0.07]" style={{ color: s.accent }}>
                      {s.val}
                    </div>
                    <div className="font-display mb-1 text-[40px] font-black leading-none" style={{ color: s.accent }}>
                      {s.val}
                    </div>
                    <div className="text-[14px] text-white/45">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

    </div>
  );
}
