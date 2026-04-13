"use client";

import React from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Rocket, Zap, Infinity as InfinityIcon } from "lucide-react";
import { SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiStripe, SiPrisma, SiChartdotjs, SiWebrtc, SiTypescript, SiTailwindcss, SiFramer, SiFigma, SiDocker, SiRedis, SiMongodb, SiGraphql, SiVercel, SiGithub, SiMysql, SiSupabase, SiFirebase, SiVuedotjs, SiHtml5, SiCss, SiJavascript } from "react-icons/si";
import { BsShopWindow } from "react-icons/bs";
import { FaTelegram } from "react-icons/fa";
import { HiOutlinePaintBrush, HiOutlineDevicePhoneMobile, HiOutlineUserGroup, HiOutlineMagnifyingGlass, HiOutlineShieldCheck, HiOutlineDocumentText, HiOutlineAcademicCap, HiOutlineClipboardDocumentCheck } from "react-icons/hi2";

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

const CookieBanner = dynamic(() => import("@/components/CookieBannerV2"), { ssr: false });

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
  textVariant = waveText, className = "", onClick,
}: {
  children: React.ReactNode; fillColor?: string; borderColor?: string;
  textVariant?: typeof waveText; className?: string; onClick?: () => void;
}) {
  return (
    <motion.button
      initial="rest" whileHover="hover" whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl px-7 py-4 text-sm font-bold uppercase tracking-[0.07em] ${className}`}
      style={{ border: `1px solid ${borderColor}` }}
    >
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

function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Base tilt: rotateX 14 (top tilts away), rotateY -18 (left side tilts away)
  const rotateX = useSpring(useTransform(y, [-1, 1], [14 + 8, 14 - 8]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-1, 1], [-18 - 8, -18 + 8]), { stiffness: 150, damping: 20 });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) / (rect.width / 2));
    y.set((e.clientY - rect.top - rect.height / 2) / (rect.height / 2));
  };
  return (
    <div style={{ perspective: 900 }} className="absolute inset-x-0 top-4 mx-auto max-w-[440px]">
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_32px_80px_rgba(0,0,0,0.6)] backdrop-blur-md"
      >
        {children}
      </motion.div>
    </div>
  );
}

function TiltSticker({ children, className, rotate = 0, delay = 0 }: {
  children: React.ReactNode; className?: string; rotate?: number; delay?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-1, 1], [18, -18]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-1, 1], [-18, 18]), { stiffness: 200, damping: 20 });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) / (rect.width / 2));
    y.set((e.clientY - rect.top - rect.height / 2) / (rect.height / 2));
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, rotate: rotate - 8 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`cursor-pointer ${className}`}
      style={{ perspective: 600 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0); y.set(0); }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function HeroVisual() {
  const t = useTranslations("hero");
  const [tab, setTab] = useState<"analytics" | "pricing">("analytics");

  const features = [
    t("pricingFeature1"),
    t("pricingFeature2"),
    t("pricingFeature3"),
    t("pricingFeature4"),
  ];

  return (
    <div className="relative h-full w-full">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <TiltCard>
          {/* Tab switcher */}
          <div className="mb-4 flex gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            <button
              onClick={() => setTab("analytics")}
              className={`flex-1 rounded-full py-1.5 text-[14px] font-bold uppercase tracking-[0.12em] transition-all ${
                tab === "analytics" ? "bg-white/10 text-white" : "text-white/30 hover:text-white/60"
              }`}
            >
              {t("analyticsTab")}
            </button>
            <button
              onClick={() => setTab("pricing")}
              className={`flex-1 rounded-full py-1.5 text-[14px] font-bold uppercase tracking-[0.12em] transition-all ${
                tab === "pricing" ? "bg-[#CCFF00]/15 text-[#CCFF00]" : "text-white/30 hover:text-white/60"
              }`}
            >
              {t("pricingTab")}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {tab === "analytics" ? (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-semibold uppercase tracking-[0.2em] text-white/35">{t("dashboardLabel")}</p>
                    <p className="text-base font-bold text-white">{t("dashboardTitle")}</p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full border border-[#CCFF00]/30 bg-[#CCFF00]/10 px-3 py-1 text-[14px] font-bold text-[#CCFF00]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#CCFF00]" />
                    {t("liveLabel")}
                  </span>
                </div>
                <div className="mb-4 flex h-16 items-end gap-1.5">
                  {[55, 40, 70, 45, 85, 60, 78, 50, 92, 65, 80, 100].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.04, ease: "easeOut" }}
                      style={{ height: `${h}%`, originY: 1 }}
                      className={`flex-1 rounded-sm ${i === 11 ? "bg-[#CCFF00]" : "bg-white/10"}`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: t("users"), value: "8.2K" },
                    { label: "Sales", value: "$42K" },
                    { label: t("conv"), value: "5.1%" },
                  ].map((m) => (
                    <div key={m.label} className="rounded-xl bg-white/[0.04] p-2.5 text-center">
                      <p className="text-sm font-black text-white">{m.value}</p>
                      <p className="text-[14px] uppercase tracking-[0.15em] text-white/30">{m.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="pricing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-3 text-center">
                  <span className="rounded-full border border-[#CCFF00]/30 bg-[#CCFF00]/10 px-3 py-1 text-[14px] font-bold text-[#CCFF00]">
                    {t("pricingPopular")}
                  </span>
                </div>
                <div className="mb-4 text-center">
                  <p className="text-[14px] font-semibold uppercase tracking-[0.2em] text-white/35">{t("pricingPlanName")}</p>
                  <p className="mt-1 text-4xl font-black text-white">{t("pricingPrice")}</p>
                  <p className="mt-0.5 text-[14px] text-white/30">{t("pricingSubtitle")}</p>
                </div>
                <div className="mb-4 space-y-2">
                  {features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#CCFF00]/15">
                        <svg className="h-2.5 w-2.5 text-[#CCFF00]" fill="none" viewBox="0 0 12 12">
                          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-sm text-white/60">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full rounded-full bg-gradient-to-r from-[#CCFF00] to-[#a8d900] py-2.5 text-[14px] font-black uppercase tracking-[0.1em] text-black transition-opacity hover:opacity-90">
                  {t("pricingCta")}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </TiltCard>
      </motion.div>

      <AnimatePresence>
        {tab === "analytics" && (
          <motion.div
            key="analytics-badges"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
              className="absolute -top-10 right-0 rounded-2xl border border-white/10 bg-[#07070d]/90 px-4 py-3 shadow-lg backdrop-blur-md"
            >
              <p className="text-[14px] uppercase tracking-widest text-white/30">{t("clientRating")}</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-black text-white">5.0</p>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-3.5 w-3.5 text-[#f0b819]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.0, ease: "easeOut" }}
              className="absolute right-0 top-1/2 -translate-y-4 rounded-2xl border border-white/10 bg-[#07070d]/90 px-4 py-3 shadow-lg backdrop-blur-md"
            >
              <p className="text-[14px] uppercase tracking-widest text-white/30">{t("pageSpeed")}</p>
              <p className="text-2xl font-black text-white">98 <span className="text-sm font-semibold text-[#CCFF00]">/ 100</span></p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.2, ease: "easeOut" }}
              className="absolute bottom-16 left-0 rounded-2xl border border-white/10 bg-[#07070d]/90 px-4 py-3 shadow-lg backdrop-blur-md"
            >
              <p className="text-[14px] uppercase tracking-widest text-white/30">{t("delivery")}</p>
              <p className="text-2xl font-black text-white">14 <span className="text-sm font-semibold text-white/50">{t("daysAvg")}</span></p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <TiltSticker rotate={-14} delay={1.3} className="absolute -left-10 bottom-44">
        <div className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#3b3fe8] shadow-[0_12px_40px_rgba(59,63,232,0.45)]">
          <span className="font-mono text-2xl font-black text-white">{`</>`}</span>
        </div>
      </TiltSticker>

      <TiltSticker rotate={12} delay={1.5} className="absolute -right-6 bottom-10">
        <div className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#f0a8e0] shadow-[0_12px_40px_rgba(240,100,255,0.45)]">
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none">
            {[0, 60, 120].map((deg) => (
              <line key={deg}
                x1={12 + 9 * Math.cos((deg * Math.PI) / 180)} y1={12 + 9 * Math.sin((deg * Math.PI) / 180)}
                x2={12 - 9 * Math.cos((deg * Math.PI) / 180)} y2={12 - 9 * Math.sin((deg * Math.PI) / 180)}
                stroke="black" strokeWidth="2.8" strokeLinecap="round"
              />
            ))}
          </svg>
        </div>
      </TiltSticker>

      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed]/15 blur-[80px]" />
    </div>
  );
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
    <div className="relative overflow-hidden border-y border-white/[0.06] py-7">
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
  const [active, setActive] = useState(0);
  const cRef  = useRef<HTMLDivElement>(null);
  const bRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
        { label: t("tiers.starter"), sub: t("tiers.starterSub"), price: "$1,500",  features: [t("website_features.s1"), t("website_features.s2"), t("website_features.s3"), t("website_features.s4"), t("website_features.s5")], popular: false, cta: t("cta") },
        { label: t("tiers.pro"),     sub: t("tiers.proSub"),     price: "$3,000",  features: [t("website_features.p1"), t("website_features.p2"), t("website_features.p3"), t("website_features.p4"), t("website_features.p5"), t("website_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"),  sub: t("tiers.customSub"),  price: null,      features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
    {
      key: "store",
      tiers: [
        { label: t("tiers.starter"), sub: t("tiers.starterSub"), price: "$2,500",  features: [t("store_features.s1"), t("store_features.s2"), t("store_features.s3"), t("store_features.s4"), t("store_features.s5")], popular: false, cta: t("cta") },
        { label: t("tiers.pro"),     sub: t("tiers.proSub"),     price: "$5,000",  features: [t("store_features.p1"), t("store_features.p2"), t("store_features.p3"), t("store_features.p4"), t("store_features.p5"), t("store_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"),  sub: t("tiers.customSub"),  price: null,      features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
    {
      key: "webapp",
      tiers: [
        { label: t("tiers.mvp"),     sub: t("tiers.mvpSub"),     price: "$6,000",  features: [t("webapp_features.s1"), t("webapp_features.s2"), t("webapp_features.s3"), t("webapp_features.s4"), t("webapp_features.s5")], popular: false, cta: t("cta") },
        { label: t("tiers.pro"),     sub: t("tiers.proSub"),     price: "$12,000", features: [t("webapp_features.p1"), t("webapp_features.p2"), t("webapp_features.p3"), t("webapp_features.p4"), t("webapp_features.p5"), t("webapp_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"),  sub: t("tiers.customSub"),  price: null,      features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
    {
      key: "support",
      tiers: [
        { label: "Basic",  sub: "Everything you need to keep your site healthy", price: "$149/mo", features: [t("support_features.s1"), t("support_features.s2"), t("support_features.s3"), t("support_features.s4"), t("support_features.s5")], popular: false, cta: t("cta") },
        { label: "Growth", sub: "Serious support for businesses that can't afford downtime", price: "$349/mo", features: [t("support_features.p1"), t("support_features.p2"), t("support_features.p3"), t("support_features.p4"), t("support_features.p5"), t("support_features.p6")], popular: true, cta: t("cta") },
        { label: t("tiers.custom"), sub: t("tiers.customSub"), price: null, features: [], popular: false, cta: t("ctaCustom") },
      ],
    },
  ] as const;

  const current = SERVICES[active];
  const isSupport = current.key === "support";
  const customFeatures = [t("customF1"), t("customF2"), t("customF3"), t("customF4"), t("customF5")];

  const ordered = [
    current.tiers.find((tier) => !tier.popular && tier.price),
    current.tiers.find((tier) => tier.popular),
    current.tiers.find((tier) => !tier.popular && !tier.price),
  ].filter((tier): tier is (typeof current.tiers)[number] => Boolean(tier));

  const tiersForRender = ordered.length === 3 ? ordered : [...current.tiers];

  const cardThemes = [
    { light: "#6484f5", dark: "#3b5bdb", darker: "#2a44c4", glow: "rgba(67,97,238,0.32)", icon: <Rocket size={18} strokeWidth={1.8} /> },
    { light: "#CCFF00", dark: "#a3cc00", darker: "#7fa000", glow: "rgba(204,255,0,0.28)", icon: <Zap size={18} strokeWidth={1.8} /> },
    { light: "#e879f9", dark: "#c026d3", darker: "#9d1aab", glow: "rgba(192,38,211,0.32)", icon: <InfinityIcon size={18} strokeWidth={1.8} /> },
  ];

  const TIMELINES: Record<string, [string, string]> = {
    landing: ["10–14 days", "14–21 days"],
    website: ["3–4 weeks",  "4–6 weeks"],
    store:   ["4–6 weeks",  "6–10 weeks"],
    webapp:  ["6–8 weeks",  "10–14 weeks"],
  };
  const timelines = TIMELINES[current.key] ?? ["–", "–"];

  return (
    <section className="relative pb-20 pt-6 md:pb-28 md:pt-10">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        {/* Header */}
        <FadeUp>
        <div className="mb-12 flex flex-col items-start gap-3">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
            <span className="h-px w-6 bg-white/20" />
            {t("label")}
          </p>
          <h2 className="font-display text-[40px] font-black uppercase leading-none tracking-tight sm:text-[52px] md:text-[60px]">
            <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.2)", color: "transparent" }}>{t("title")}</span>
            {" "}
            <span className="text-[#CCFF00]">{t("titleAccent")}</span>
          </h2>
        </div>
        </FadeUp>

        {/* Service tabs */}
        <FadeUp delay={0.1}>
        <div className="mb-10">
          {/* Desktop: SVG border-trace worms travel pill borders + connectors */}
          <LayoutGroup>
            <div ref={cRef} className="relative hidden md:inline-flex md:items-center md:gap-2">
              {/* SVG worm animation overlay */}
              <TabConnector cRef={cRef} bRefs={bRefs} />

              {SERVICES.map((s, i) => (
                <motion.button
                  key={s.key}
                  ref={el => { bRefs.current[i] = el; }}
                  onClick={() => setActive(i)}
                  whileTap={{ scale: 0.96 }}
                  className="relative rounded-full px-5 py-2 outline-none"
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

          {/* Mobile: wrap pills */}
          <div className="flex flex-wrap gap-2 md:hidden">
            {SERVICES.map((s, i) => (
              <button
                key={s.key}
                onClick={() => setActive(i)}
                className={`rounded-full border px-5 py-2 text-sm font-bold transition-colors duration-300 ${
                  active === i
                    ? "border-[#CCFF00]/30 bg-[#CCFF00]/10 text-[#CCFF00]"
                    : "border-white/10 bg-white/[0.03] text-white/40 hover:text-white/70"
                }`}
              >
                {t(`services.${s.key}` as Parameters<typeof t>[0])}
              </button>
            ))}
          </div>
        </div>
        </FadeUp>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pt-5 pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pt-0 md:pb-0 md:items-stretch [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tiersForRender.map((tier, idx) => {
              const theme = cardThemes[idx] ?? cardThemes[1];
              const allFeatures = tier.features.length ? tier.features : customFeatures;
              const isCenter = idx === 1;
              const isCustom = !tier.price;
              const tl = idx === 0 ? timelines[0] : timelines[1];
              const ribbonLabel = tier.price ?? t("custom");
              const ribbonFontSize = ribbonLabel.length <= 4 ? 20 : ribbonLabel.length <= 6 ? 16 : 13;

              return (
                <motion.article
                  key={`${tier.label}-${active}`}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex shrink-0 snap-center flex-col rounded-2xl w-[82vw] md:w-auto ${isCenter ? "md:-mt-4" : ""}`}
                  style={{
                    background: isCenter ? "#0e1422" : "#111120",
                    transform: isCenter ? "scale(1.03)" : "none",
                    transformOrigin: "center top",
                    boxShadow: isCenter
                      ? `0 36px 72px ${theme.glow}, 0 0 0 1px ${theme.light}55`
                      : "0 8px 24px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06)",
                  }}
                >
                  {/* ── price ribbon — stays inside card so overflow-x:auto doesn't clip it ── */}
                  <div className="absolute right-5 top-[-0.875rem] z-10 text-center"
                    style={{ width: 72, height: 88, background: `linear-gradient(157deg, ${theme.light} -12%, ${theme.dark} 109%)`, color: theme.light === "#CCFF00" ? "#000" : "#fff" }}>
                    <div className="absolute top-0 hidden md:block"
                      style={{ left: -14, width: 14, height: 16, background: theme.darker, clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
                    <div className="pt-4">
                      <div className="text-[14px] font-bold leading-none opacity-80">{isCustom ? "" : t("from")}</div>
                      <div className="font-display font-black leading-tight" style={{ fontSize: ribbonFontSize }}>{ribbonLabel}</div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full"
                      style={{ height: 13, background: isCenter ? "#0e1422" : "#111120", clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }} />
                  </div>

                  <div className="flex flex-col flex-1 p-6 pt-5">
                    {/* icon circle */}
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full"
                      style={{ background: `${theme.light}18`, color: theme.light }}>
                      {theme.icon}
                    </div>

                    {/* header — pr-20 keeps text clear of the ribbon */}
                    <div className="pr-20">
                      {isCenter && (
                        <span className="mb-1 block text-[14px] font-semibold uppercase tracking-[0.2em]"
                          style={{ color: `${theme.light}90` }}>
                          {t("popular")}
                        </span>
                      )}
                      <h3 className="mb-1 font-display text-[24px] font-black text-white">{tier.label}</h3>
                      <p className="mb-3 text-[14px] leading-snug text-white/45">{tier.sub}</p>
                      {isCustom && (
                        <p className="mb-1 text-[14px] font-medium" style={{ color: `${theme.light}70` }}>For serious projects with real scale</p>
                      )}
                    </div>

                    {/* timeline + price note */}
                    {!isCustom && (
                      <div className="mb-4 flex flex-col gap-1">
                        <div
                          className="inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-0.5 text-[14px] font-semibold"
                          style={{ background: `${theme.light}12`, color: `${theme.light}bb` }}
                        >
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                          </svg>
                          {tl}
                        </div>
                        <p className="text-[14px] text-white/25">{isSupport ? t("supportNote") : t("priceNote")}</p>
                        {isCenter && (
                          <p className="text-[14px] font-medium" style={{ color: `${theme.light}80` }}>
                            Costs less than hiring a dev for 1 month
                          </p>
                        )}
                      </div>
                    )}
                    {isCustom && <div className="mb-4" />}

                    {/* features */}
                    <ul className="mb-6 flex flex-col gap-2">
                      {allFeatures.map((f, fi) => (
                        <li key={fi} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[14px] font-black"
                            style={{ background: `${theme.light}22`, color: theme.light }}>✓</span>
                          <span className="text-[14px] leading-snug text-white/58">{f}</span>
                        </li>
                      ))}
                    </ul>

                    {/* cta */}
                    <div className="mt-auto">
                      <button
                        className="w-full rounded-xl py-3 text-[14px] font-black uppercase tracking-[0.14em] transition-all duration-300 hover:brightness-110"
                        style={{
                          background: isCenter
                            ? `linear-gradient(135deg, ${theme.light} 0%, ${theme.dark} 100%)`
                            : `${theme.light}20`,
                          color: isCenter
                            ? (theme.light === "#CCFF00" ? "#000" : "#fff")
                            : theme.light,
                          border: isCenter ? "none" : `1px solid ${theme.light}45`,
                          boxShadow: isCenter
                            ? `0 8px 24px ${theme.glow}`
                            : `0 4px 14px ${theme.glow}`,
                        }}
                      >
                        {tier.cta}
                      </button>
                      {!isCustom ? (
                        <p className="mt-2 text-center text-[14px] text-white/30">
                          {t("ctaTrust")} · <span style={{ color: `${theme.light}80` }}>Limited slots this month</span>
                        </p>
                      ) : (
                        <p className="mt-2 text-center text-[14px] text-white/25">{t("ctaTrust")}</p>
                      )}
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

function BentoCard({ color, img, idx, name, tag, className = "", style, textSize = "text-xl md:text-2xl", pos = "center center" }: {
  color: string; img: string; idx: number; name: string; tag: string;
  className?: string; style?: React.CSSProperties; textSize?: string; pos?: string;
}) {
  return (
    <motion.div
      whileHover="hovered"
      initial="idle"
      className={`group relative cursor-pointer overflow-hidden rounded-2xl ${className}`}
      style={style}
    >
      {/* Photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img}
        alt={name}
        width={800}
        height={600}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
        style={{ objectPosition: pos }}
      />

      {/* Color tint on hover */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-20"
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
          idle:    { boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.07)" },
          hovered: { boxShadow: `inset 0 0 0 1.5px ${color}90, 0 16px 56px ${color}28` },
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Top line */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        variants={{ idle: { scaleX: 0 }, hovered: { scaleX: 1 } }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <motion.span
          className="mb-1.5 block text-[14px] font-bold uppercase tracking-[0.22em]"
          style={{ color }}
          variants={{ idle: { opacity: 0, y: 6 }, hovered: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.3 }}
        >
          {tag}
        </motion.span>
        <p className={`font-black leading-tight text-white ${textSize}`}>{name}</p>
      </div>
    </motion.div>
  );
}





function Industries() {
  const t = useTranslations("industries");

  const CARDS = [
    { key: "ecommerce",    color: "#CCFF00", img: "/image/E-commerce.webp",  pos: "center 25%"  },
    { key: "food",         color: "#f59e0b", img: "/image/Food.webp",         pos: "center 55%"  },
    { key: "beauty",       color: "#f472b6", img: "/image/Beauty.webp",       pos: "center 20%"  },
    { key: "construction", color: "#fb923c", img: "/image/Construction.webp", pos: "center 15%"  },
    { key: "education",    color: "#60a5fa", img: "/image/Education.webp",    pos: "center 30%"  },
    { key: "healthcare",   color: "#34d399", img: "/image/Healthcare.webp",   pos: "center 18%"  },
    { key: "saas",         color: "#a78bfa", img: "/image/SaaS.webp",         pos: "center 22%"  },
    { key: "finance",      color: "#fbbf24", img: "/image/Finance.webp",      pos: "center 20%"  },
  ] as const;

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header */}
        <FadeUp>
        <div className="mb-12 flex flex-col items-start gap-3">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30">
            <span className="h-px w-6 bg-white/20" />
            {t("label")}
          </p>
          <h2 className="font-display text-[40px] font-black uppercase leading-none tracking-tight sm:text-[52px] md:text-[60px]">
            <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.2)", color: "transparent" }}>{t("title")}</span>
            {" "}
            <span className="text-[#CCFF00]">{t("titleAccent")}</span>
          </h2>
        </div>
        </FadeUp>

        {/* Bento grid */}
        <div className="flex flex-col gap-3">

          {/* ROW 1: big left + 2x2 right */}
          <div className="flex flex-col gap-3 lg:flex-row">
            {/* E-commerce — tall dominant card */}
            <SlideIn from="left" className="lg:w-[42%]">
              <BentoCard style={{ height: 260 }}
                color={CARDS[0].color} img={CARDS[0].img} idx={1} pos={CARDS[0].pos}
                name={t(CARDS[0].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[0].key}Tag` as Parameters<typeof t>[0])}
                textSize="text-2xl md:text-3xl"
              />
            </SlideIn>
            {/* Right: 2x2 grid */}
            <SlideIn from="right" delay={0.1} className="grid grid-cols-2 gap-3 lg:flex-1">
              <BentoCard style={{ height: 124 }}
                color={CARDS[1].color} img={CARDS[1].img} idx={2} pos={CARDS[1].pos}
                name={t(CARDS[1].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[1].key}Tag` as Parameters<typeof t>[0])}
              />
              <BentoCard style={{ height: 124 }}
                color={CARDS[2].color} img={CARDS[2].img} idx={3} pos={CARDS[2].pos}
                name={t(CARDS[2].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[2].key}Tag` as Parameters<typeof t>[0])}
              />
              <BentoCard style={{ height: 124 }}
                color={CARDS[3].color} img={CARDS[3].img} idx={4} pos={CARDS[3].pos}
                name={t(CARDS[3].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[3].key}Tag` as Parameters<typeof t>[0])}
              />
              <BentoCard style={{ height: 124 }}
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
                color={CARDS[5].color} img={CARDS[5].img} idx={6} pos={CARDS[5].pos}
                name={t(CARDS[5].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[5].key}Tag` as Parameters<typeof t>[0])}
              />
            </ScaleIn>
            <ScaleIn delay={0.1}>
              <BentoCard style={{ height: 180 }}
                color={CARDS[6].color} img={CARDS[6].img} idx={7} pos={CARDS[6].pos}
                name={t(CARDS[6].key as Parameters<typeof t>[0])}
                tag={t(`${CARDS[6].key}Tag` as Parameters<typeof t>[0])}
              />
            </ScaleIn>
            <ScaleIn delay={0.2}>
              <BentoCard style={{ height: 180 }}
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
            <span style={{ WebkitTextStroke: "1.2px rgba(255,255,255,0.18)", color: "transparent" }}>{t("title")}</span>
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

const CASES_META = [
  { img: "/image/portfolio/big-dream.webp", url: "bigdreamsbait.com/en/catalog/carp-reels", href: "https://bigdreamsbait.com/en", accent: "#f59e0b", gradient: "radial-gradient(ellipse 70% 90% at 85% 50%, rgba(245,158,11,0.52) 0%, rgba(217,119,6,0.28) 40%, transparent 72%)", fadeColor: "#0a0a10" },
  { img: "/image/Healthcare.webp",    url: "healthtrackpro.app/dashboard",            href: null, accent: "#10b981", gradient: "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(16,185,129,0.28) 0%, rgba(5,150,105,0.12) 40%, transparent 72%)", fadeColor: "#0a0a10" },
  { img: "/image/Finance.webp",       url: "finflow.io/analytics",                    href: null, accent: "#6366f1", gradient: "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(99,102,241,0.28) 0%, rgba(79,70,229,0.12) 40%, transparent 72%)", fadeColor: "#0a0a10" },
];

function BrowserMockup({ img, url }: { img: string; url: string }) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl" style={{ boxShadow: `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)` }}>
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 bg-[#1a1a24] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 overflow-hidden rounded-md bg-white/[0.06] px-3 py-1 text-[14px] text-white/30">
          <span className="block truncate">https://{url}</span>
        </div>
      </div>
      {/* Screenshot */}
      <div className="relative overflow-hidden" style={{ maxHeight: 560 }}>
        <img src={img} alt="" width={800} height={560} loading="lazy" decoding="async" className="w-full object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 h-32" style={{ background: "linear-gradient(to bottom, transparent, rgba(7,7,13,0.9))" }} />
      </div>
    </div>
  );
}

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
                <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.2)", color: "transparent" }}>{t("title")}</span>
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

            <div className="relative grid grid-cols-1 gap-6 p-5 md:gap-10 md:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-12 lg:p-12">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <BrowserMockup img={m.img} url={m.url} />
                {/* fade bottom */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10" style={{ height: "45%", background: `linear-gradient(to bottom, transparent, ${m.fadeColor})` }} />
                {/* fade right */}
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden lg:block" style={{ width: "35%", background: `linear-gradient(to right, transparent, ${m.fadeColor})` }} />
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col">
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
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-all hover:bg-white/90 md:h-14 md:w-14"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </motion.a>
                  ) : (
                    <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-all hover:bg-white/90 md:h-14 md:w-14">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </motion.button>
                  )}
                  <span className="text-[14px] font-semibold uppercase tracking-[0.18em] text-white/30">{t("viewCase")}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-3">
          {CASES_META.map((cs: { accent: string }, i: number) => (
            <button key={i} onClick={() => setActive(i)} className="flex items-center gap-2 transition-all">
              <span className="block h-1.5 rounded-full transition-all duration-300" style={{ width: active === i ? 32 : 8, background: active === i ? cs.accent : "rgba(255,255,255,0.2)" }} />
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
              <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.2)", color: "transparent" }}>{t("title")}</span>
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
                      style={{ color: isOpen ? "#CCFF00" : "rgba(255,255,255,0.18)" }}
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
              <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.18)", color: "transparent" }}>{t("title")}</span>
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
                  style={{ color: activeTab === i ? track.color : "rgba(255,255,255,0.35)" }}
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
                  <span className="text-[14px] font-semibold text-white/40 leading-tight sm:text-[14px]">{tool.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <p className="mt-10 text-[14px] text-white/20">{t("tagline")}</p>
      </div>
    </section>
  );
}

function Contact() {
  const t = useTranslations("contact");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const options = t.raw("typeOptions") as string[];

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    await new Promise(r => setTimeout(r, 900));
    setStatus("success");
  }

  const inputCls = "w-full rounded-2xl bg-white/[0.05] border border-white/[0.08] px-5 py-4 text-[14px] text-white placeholder-white/25 outline-none transition-all duration-200 focus:border-[#CCFF00]/40 focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(204,255,0,0.06)]";

  return (
    <section className="relative overflow-hidden bg-[#07070d] py-24 md:py-32">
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
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-[#CCFF00]/20 bg-[#CCFF00]/5 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#CCFF00]/10 text-[#CCFF00]">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <p className="text-[18px] font-bold text-white">{t("success")}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input required name="name" placeholder={t("name")} className={inputCls} />
                <input required name="messenger" placeholder={t("messenger")} className={inputCls} />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input required name="email" type="email" placeholder={t("email")} className={inputCls} />
                <div className="relative">
                  <label htmlFor="project-type" className="sr-only">{t("type")}</label>
                  <select id="project-type" name="type" className={`w-full ${inputCls} cursor-pointer appearance-none`}
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6' stroke='rgba(255,255,255,0.3)' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center" }}>
                  <option value="" className="bg-[#111120]">{t("type")}</option>
                  {options.map(o => <option key={o} value={o} className="bg-[#111120]">{o}</option>)}
                  </select>
                </div>
              </div>
              <textarea required name="message" placeholder={t("message")} rows={4}
                className={`${inputCls} resize-none`} />

              {/* Consent */}
              <label className="flex cursor-pointer items-start gap-3 pt-1">
                <div
                  onClick={() => setConsent(c => !c)}
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200"
                  style={{ borderColor: consent ? "#CCFF00" : "rgba(255,255,255,0.15)", background: consent ? "rgba(204,255,0,0.12)" : "transparent" }}
                >
                  {consent && <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#CCFF00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                <span className="text-[14px] leading-snug text-white/30">{t("consent")}</span>
              </label>

              <button
                type="submit"
                disabled={!consent || status === "sending"}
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
  return (
    <>
      <div className="relative flex flex-col overflow-hidden pb-10 lg:min-h-screen lg:pb-0">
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
        <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-12 px-6 pb-0 pt-24 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:pt-28">
          {/* LEFT */}
          <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
            <motion.p
              initial={{ y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/30 lg:mb-8"
            >
              <span className="h-px w-6 bg-white/20" />
              Web Development Studio
            </motion.p>

            <motion.h1
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mb-6 text-[42px] font-black uppercase leading-[0.88] tracking-[-0.02em] sm:text-[52px] md:text-[64px] lg:mb-8 lg:text-[82px] xl:text-[92px]"
            >
              <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.22)", color: "transparent", display: "block" }}>
                {t("titleTop")}
              </span>
              <span className="block text-[#CCFF00]">{t("titleAccentStatic")}</span>
              <span className="block text-white">{t("titleBottomSuffix")}</span>
            </motion.h1>

            <motion.p
              initial={{ y: 16 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mb-8 max-w-md text-sm leading-relaxed text-white/40 md:text-base lg:mb-10"
            >
              {t("description")}
            </motion.p>

            <motion.div
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="flex w-full gap-3 lg:w-auto"
            >
              <WaveButton
                fillColor="#ffffff"
                borderColor="rgba(255,255,255,0.22)"
                textVariant={waveTextPrimary}
                className="flex-1 lg:flex-none lg:px-9 lg:py-4"
              >
                <span className="whitespace-nowrap">{t("startProject")}</span>
              </WaveButton>
              {/* Telegram icon button */}
              <motion.button
                initial="rest" whileHover="hover" whileTap={{ scale: 0.96 }}
                className="relative h-[54px] w-[54px] shrink-0 overflow-hidden rounded-2xl lg:h-[56px] lg:w-[56px]"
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
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT */}
          <div className="relative h-[360px] min-w-0 sm:h-[420px] lg:h-[480px]">
            <HeroVisual />
          </div>

          {/* MOBILE stats preview — visible only on small screens */}
          <div className="flex items-center justify-center gap-4 lg:hidden">
            {[
              { value: "50+", label: t("stat1Label") },
              { value: "3+", label: t("stat2Label") },
              { value: "100%", label: t("stat3Label") },
            ].map((s, i) => (
              <div key={i} className={`flex flex-col ${i > 0 ? "border-l border-white/15 pl-4" : ""}`}>
                <span className="font-display text-3xl font-black text-white">{s.value}</span>
                <span className="text-[14px] font-semibold uppercase tracking-[0.18em] text-white/30">{s.label}</span>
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
              { to: 50, suffix: "+", label: t("stat1Label"), w: "w-28" },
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
      <Cases />
      <FAQ />
      <TechStack />
      <Contact />
      <CookieBanner />
    </>
  );
}
